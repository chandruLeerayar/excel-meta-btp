const { ValidatorService } = require('../lib/services/validator');

describe('ValidatorService', () => {
  test('returns header and datatype errors', () => {
    const service = new ValidatorService();
    const template = { mappings:[{sourceColumn:'Email'}], validationRules:[{ruleType:'DATATYPE',targetField:'email',ruleConfig:'EMAIL'}] };
    const errors = service.validate(['WrongHeader'], [{_rowNumber:2,email:'bad-email'}], template);
    expect(errors.length).toBe(2);
  });
});
