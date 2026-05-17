class MappingEngine {
  mapRows(headers, data, mappings) {
    const mapByHeader = new Map(mappings.map(m => [m.sourceColumn, m]));
    return data.map((row, index) => {
      const out = { _rowNumber: index + 2 };
      headers.forEach((h, i) => {
        const map = mapByHeader.get(String(h).trim());
        if (map) out[map.targetField] = row[i] || map.defaultValue || null;
      });
      return out;
    });
  }
}
module.exports = { MappingEngine };
