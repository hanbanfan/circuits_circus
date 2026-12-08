/* Dependency-free circuit challenge analysis. Deterministic results only. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.CircuitBreakdown = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const prefix = {'':1,p:1e-12,n:1e-9,u:1e-6,m:1e-3,k:1e3,M:1e6};
  const display = value => Number(value.toPrecision(6)).toString();
  function parse(input) {
    const data={};
    // Keep metric prefixes case sensitive (m milli vs M mega).
    const re=/\b(vs|vth|rth|r1|r2|rl|resistance|voltage|source|current|frequency|r|v|i|f|l|c)\s*(?:=|:)\s*([-+]?\d+(?:\.\d+)?(?:e[-+]?\d+)?)\s*([pnumkMµμ]?)\s*(ohms?|Ω|volts?|amps?|farads?|henrys?|hertz|hz|v|a|f|h)?/gi;
    const aliases={voltage:'vs',source:'vs',v:'vs',resistance:'r',current:'i',frequency:'f'};
    let match;
    while ((match=re.exec(input))) {
      const key=aliases[match[1].toLowerCase()]||match[1].toLowerCase();
      const p=(match[3]==='µ'||match[3]==='μ')?'u':match[3];
      const number=Number(match[2])*prefix[p];
      if (Number.isFinite(number)) data[key]=number;
    }
    return data;
  }
  function response(input, type, law, plan, math, answer, check, diagram, assumptions=[],missing=[]) {
    return {type,law,plan,math,answer,check,diagram,assumptions,missing,
      given:Object.entries(parse(input)).map(([key,v])=>key+' = '+display(v)+' (SI)')};
  }
  function analyze(raw) {
    if (typeof raw!=='string'||!raw.trim()) throw Error('Enter a circuit question or component values.');
    if (raw.length>6000) throw Error('Limit the challenge to 6,000 characters.');
    const input=raw.trim(), d=parse(input), lower=input.toLowerCase();
    const has=k=>Object.hasOwn(d,k), positive=(...v)=>v.every(x=>Number.isFinite(x)&&x>0);
    const quantity=(v,u)=>display(v)+' '+u;
    if (/thevenin|th[eé]venin|load current|\bil\b/i.test(input)&&(has('vth')||has('rth')||has('rl'))) {
      const missing=['vth','rth','rl'].filter(k=>!has(k));
      const plan=['Use the stated Thevenin equivalent at the load terminals.', 'Connect Rth and RL in series.', 'Apply Ohm’s law and verify that the two drops add to Vth.'];
      if (missing.length) return response(input,'Thevenin equivalent / load', 'IL = Vth/(Rth+RL)',plan,[],null,'Cannot calculate until missing inputs are supplied.','thevenin',[],missing);
      if (!positive(d.rth,d.rl)) throw Error('Rth and RL must be positive.');
      const rt=d.rth+d.rl, i=d.vth/rt, vl=i*d.rl;
      return response(input,'Thevenin equivalent / load', 'Ohm’s law',plan,
        ['RT = '+display(d.rth)+' + '+display(d.rl)+' = '+quantity(rt,'Ω'),
         'IL = '+display(d.vth)+' / '+display(rt)+' = '+quantity(i,'A'),
         'VL = IL × RL = '+quantity(vl,'V')],
        'IL = '+quantity(i,'A')+'; VL = '+quantity(vl,'V'),
        'IL × Rth + VL = '+quantity(i*d.rth+vl,'V')+' (matches Vth).','thevenin');
    }
    if ((/divider|vout/i.test(lower)||(has('r1')&&has('r2')))&&(has('r1')||has('r2'))) {
      const missing=['vs','r1','r2'].filter(k=>!has(k));
      const plan=['Use ground below R2, with Vout measured across R2.', 'Combine R1 and R2 in series and calculate I.', 'Find Vout = I × R2; verify KVL.'];
      if (missing.length) return response(input,'DC voltage divider','Vout = Vs × R2/(R1+R2)',plan,[],null,'Missing inputs prevent a numeric answer.','divider',['Assume an unloaded DC divider with Vout across R2.'],missing);
      if (!positive(d.r1,d.r2)) throw Error('R1 and R2 must be positive.');
      const rt=d.r1+d.r2, current=d.vs/rt, out=current*d.r2;
      return response(input,'DC voltage divider','Ohm’s law / voltage division',plan,
        ['RT = '+display(d.r1)+' + '+display(d.r2)+' = '+quantity(rt,'Ω'),
         'I = Vs/RT = '+display(d.vs)+'/'+display(rt)+' = '+quantity(current,'A'),
         'Vout = I × R2 = '+quantity(out,'V')],
        'Vout = '+quantity(out,'V'),
        'I × R1 + Vout = '+quantity(current*d.r1+out,'V')+' (matches Vs).','divider',['Assume an unloaded DC divider.']);
    }
    if (has('vs')&&has('r')&&(/ohm|current|resistor/i.test(lower))) {
      if (!positive(d.r)) throw Error('Resistance must be positive.');
      const i=d.vs/d.r;
      return response(input,'DC resistive','I = V/R',
        ['Take the negative source terminal as ground.', 'Use the resistance in ohms.', 'Calculate current and check I × R.'],
        ['I = '+display(d.vs)+'/'+display(d.r)+' = '+quantity(i,'A')],
        'I = '+quantity(i,'A'),'I × R = '+quantity(i*d.r,'V')+'.','resistor',
        ['Assume one ideal DC source across one resistor.']);
    }
    const transient=/transient|time constant|0\+|0-|switch|initial/i.test(lower);
    const ac=/\bac\b|phasor|impedance|reactance|\brlc\b|\brc\b|\brl\b|resonan/i.test(lower);
    const semiconductor=/op.?amp|diode|bjt|mosfet|transistor/i.test(lower);
    const digital=/logic|digital|flip.?flop|gate/i.test(lower);
    const type=transient?'Transient RC/RL/RLC':semiconductor?'Active / semiconductor':digital?'Digital logic':ac?'AC phasor / impedance':'General circuit';
    const law=transient?'Continuity at 0−/0+ plus KCL/KVL':digital?'Boolean algebra / truth table':ac?'Complex impedance and KCL/KVL':'KCL / KVL / device models';
    const plan=transient?['Analyze the circuit at 0−.','Preserve capacitor voltage or inductor current at 0+.','Find steady state and the time constant.']:
      ac?['Convert inductors and capacitors to complex impedances at f.','Label polarities, choose ground, and write KCL/KVL.','Solve complex equations; check magnitude, angle and units.']:
      ['Label connections, ground, reference arrows and polarities.','Apply an appropriate circuit law or device model.','Solve for the unknown and check signs/units.'];
    const missing=[];
    if (!Object.keys(d).length) missing.push('component/source values and units');
    if (!/find|calculate|determine|solve|what|current|voltage|impedance|vout/i.test(lower)) missing.push('requested unknown');
    return response(input,type,law,plan,[],null,
      'No verified numeric answer; topology/connectivity or model is insufficient.','none',
      ['Do not infer circuit wiring from a bare list of component values.','Provide connected branches and reference directions to solve a general network.'],missing);
  }
  return {parse,analyze};
});
