const cds = require('@sap/cds');
class UploadRepository {
  async createLog(data, tx) { const { UploadLog } = cds.entities('etl.onboarding'); return tx.run(INSERT.into(UploadLog).entries(data)); }
  async updateLog(id, data, tx) { const { UploadLog } = cds.entities('etl.onboarding'); return tx.run(UPDATE(UploadLog).set(data).where({ ID: id })); }
  async batchInsert(entityName, entries, tx) { return tx.run(INSERT.into(entityName).entries(entries)); }
}
module.exports = { UploadRepository };
