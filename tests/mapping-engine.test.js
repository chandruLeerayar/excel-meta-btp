const { MappingEngine } = require('../lib/services/mapping-engine');
test('maps headers dynamically', ()=>{
  const e = new MappingEngine();
  const out = e.mapRows(['A'], [['X']], [{sourceColumn:'A',targetField:'id'}]);
  expect(out[0].id).toBe('X');
});
