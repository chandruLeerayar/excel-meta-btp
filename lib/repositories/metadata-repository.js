const cds = require('@sap/cds');
class MetadataRepository {
  async getTemplateGraph(templateCode) {
    const db = await cds.connect.to('db');
    const { TemplateRegistry } = cds.entities('etl.onboarding');
    const rows = await db.run(SELECT.one.from(TemplateRegistry).where({ templateCode, isActive: true }).columns(t => {
      t('*'); t.mappings('*'); t.validationRules('*');
    }));
    return rows;
  }
}
module.exports = { MetadataRepository };
