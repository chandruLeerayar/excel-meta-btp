const cds = require('@sap/cds');
const { v4: uuidv4 } = require('uuid');
const { logger } = require('../logging/logger');
const { validateUpload } = require('../utils/security');
const { MetadataResolverService } = require('./metadata-resolver');
const { ExcelParserService } = require('../excel/excel-parser');
const { MappingEngine } = require('./mapping-engine');
const { ValidatorService } = require('./validator');
const { UploadRepository } = require('../repositories/upload-repository');

class UploadOrchestrator {
  constructor() { this.meta = new MetadataResolverService(); this.parser = new ExcelParserService(); this.mapper = new MappingEngine(); this.validator = new ValidatorService(); this.repo = new UploadRepository(); this.batchSize = Number(process.env.BATCH_SIZE || 500); }
  async preview(req) { const { templateCode, fileName, fileContent } = req.data; validateUpload(fileName, Buffer.from(fileContent, 'base64')); const template = await this.meta.resolve(templateCode); const parsed = this.parser.parse(Buffer.from(fileContent, 'base64'), template.sheetName, template.headerRow); const mapped = this.mapper.mapRows(parsed.headers, parsed.data.slice(0, 20), template.mappings); const rowErrors = this.validator.validate(parsed.headers, mapped, template); return { correlationId: uuidv4(), headers: parsed.headers, sampleRows: mapped.map(r => JSON.stringify(r)), rowErrors }; }
  async upload(req) { const tx = cds.transaction(req); const cid = req.headers['x-correlation-id'] || uuidv4(); const { templateCode, fileName, fileContent } = req.data; validateUpload(fileName, Buffer.from(fileContent, 'base64')); const template = await this.meta.resolve(templateCode); const parsed = this.parser.parse(Buffer.from(fileContent, 'base64'), template.sheetName, template.headerRow); const mapped = this.mapper.mapRows(parsed.headers, parsed.data, template.mappings); const errors = this.validator.validate(parsed.headers, mapped, template); const log = await this.repo.createLog({ template_ID: template.ID, fileName, correlationId: cid, uploadedBy: req.user.id, status: 'PROCESSING', totalRows: mapped.length }, tx); const valid = mapped.filter(r => !errors.some(e => e.rowNumber === r._rowNumber)); for (let i=0;i<valid.length;i+=this.batchSize) await this.repo.batchInsert(template.targetEntity, valid.slice(i, i+this.batchSize).map(r => ({ ...r, correlationId: cid, uploadLog_ID: log.ID })), tx); await this.repo.updateLog(log.ID, { status: errors.length ? 'PARTIAL_SUCCESS' : 'SUCCESS', successRows: valid.length, failedRows: errors.length, errorPayload: JSON.stringify(errors) }, tx); logger.info('Upload processed', { correlationId: cid, templateCode, totalRows: mapped.length }); return { correlationId: cid, uploadLogId: log.ID, status: errors.length ? 'PARTIAL_SUCCESS':'SUCCESS', successRows: valid.length, failedRows: errors.length, rowErrors: errors }; }
}
module.exports = { UploadOrchestrator };
