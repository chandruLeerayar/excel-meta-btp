const ALLOWED = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
const MAX_SIZE = 10 * 1024 * 1024;
function validateUpload(fileName, fileBuffer, mimeType = ALLOWED[0]) {
  if (!fileName?.toLowerCase().endsWith('.xlsx')) throw new Error('Invalid extension');
  if (!ALLOWED.includes(mimeType)) throw new Error('Invalid MIME type');
  if (!fileBuffer || fileBuffer.length > MAX_SIZE) throw new Error('Invalid file size');
}
module.exports = { validateUpload };
