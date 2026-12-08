const test=require('node:test');
const assert=require('node:assert/strict');
const {analyze,parse}=require('../circuit-breakdown-core.js');
test('prefix parsing preserves milli vs mega and micro',()=>{
  const d=parse('R1=2 kΩ, R2=3 MΩ, C=4 µF');
  assert.equal(d.r1,2000);assert.equal(d.r2,3000000);assert.equal(d.c,4e-6);
});
test('voltage divider solves and verifies KVL',()=>{
  const r=analyze('Unloaded divider: Vs=12 V, R1=2 kΩ, R2=3 kΩ, find Vout');
  assert.equal(r.answer,'Vout = 7.2 V');assert.match(r.check,/12 V/);
});
test('Thevenin load solves correctly',()=>{
  const r=analyze('Thevenin Vth=12 V Rth=2 kΩ RL=4 kΩ find load current');
  assert.match(r.answer,/0.002 A/);assert.match(r.answer,/8 V/);
});
test('missing values never produce invented numeric answers',()=>{
  const r=analyze('divider: Vs=12 V R1=2 kΩ find Vout');
  assert.deepEqual(r.missing,['r2']);assert.equal(r.answer,null);
});
test('unsupported AC topology is strategy-only',()=>{
  const r=analyze('AC RLC find current L=2 mH C=10 uF f=1 kHz');
  assert.equal(r.answer,null);assert.match(r.type,/AC/);
});
test('empty or nonphysical values are errors',()=>{
  assert.throws(()=>analyze(' '),/Enter/);
  assert.throws(()=>analyze('Vs=12 V R=0 Ω find current'),/positive/);
});
