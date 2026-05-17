const { MandatoryValidationStrategy, DataTypeValidationStrategy } = require('../validation/strategies');
class ValidatorService {
  constructor() { this.strategies = { MANDATORY: new MandatoryValidationStrategy(), DATATYPE: new DataTypeValidationStrategy() }; }
  validate(headers, mappedRows, template) {
    const errs = [];
    const missingHeaders = template.mappings.filter(m => !headers.includes(m.sourceColumn)).map(m => m.sourceColumn);
    missingHeaders.forEach(h => errs.push({ rowNumber: 1, field: h, message: 'Missing required header', category: 'HEADER' }));
    mappedRows.forEach(row => template.validationRules.forEach(rule => {
      const msg = this.strategies[rule.ruleType]?.validate(rule.targetField, row[rule.targetField], rule.ruleConfig);
      if (msg) errs.push({ rowNumber: row._rowNumber, field: rule.targetField, message: msg, category: 'ROW' });
    }));
    return errs;
  }
}
module.exports = { ValidatorService };
