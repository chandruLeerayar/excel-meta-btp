const cds = require('@sap/cds');
const { UploadOrchestrator } = require('../lib/services/upload-orchestrator');

module.exports = cds.service.impl(async function () {
  const orchestrator = new UploadOrchestrator();

  this.on('previewExcel', async req => orchestrator.preview(req));
  this.on('uploadExcel', async req => orchestrator.upload(req));
});
