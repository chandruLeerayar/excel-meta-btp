const XLSX = require('xlsx');
class ExcelParserService {
  parse(buffer, sheetName, headerRow = 1) {
    const wb = XLSX.read(buffer, { type: 'buffer', cellDates: false, raw: false });
    const ws = wb.Sheets[sheetName || wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
    const headers = rows[headerRow - 1] || [];
    const data = rows.slice(headerRow);
    return { headers, data };
  }
}
module.exports = { ExcelParserService };
