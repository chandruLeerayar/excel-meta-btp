class AppError extends Error {
  constructor(code, message, category = 'BUSINESS', details = []) {
    super(message); this.code = code; this.category = category; this.details = details;
  }
}
module.exports = { AppError };
