const { MetadataRepository } = require('../repositories/metadata-repository');
const { AppError } = require('../utils/errors');
class MetadataResolverService {
  constructor() { this.repo = new MetadataRepository(); }
  async resolve(templateCode) {
    const template = await this.repo.getTemplateGraph(templateCode);
    if (!template) throw new AppError('TEMPLATE_NOT_FOUND', `Template ${templateCode} not found`);
    return template;
  }
}
module.exports = { MetadataResolverService };
