class MandatoryValidationStrategy { validate(field, value) { return (value === null || value === undefined || value === '') ? `${field} is mandatory` : null; } }
class DataTypeValidationStrategy { validate(field, value, config) { if (config === 'EMAIL' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return `${field} must be a valid email`; return null; } }
module.exports = { MandatoryValidationStrategy, DataTypeValidationStrategy };
