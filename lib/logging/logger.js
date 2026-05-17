class Logger {
  info(message, context = {}) { console.log(JSON.stringify({ level: 'INFO', message, ...context })); }
  warn(message, context = {}) { console.warn(JSON.stringify({ level: 'WARN', message, ...context })); }
  error(message, context = {}) { console.error(JSON.stringify({ level: 'ERROR', message, ...context })); }
}
module.exports = { logger: new Logger() };
