/* Progressive study panel. No impact on timed game state or storage. */
(function () {
  'use strict';
  const engine=window.CircuitBreakdown;
  if (!engine) return;
  const style=document.createElement('style');
  style.textContent=`
  #challenge-breakdown{max-width:1100px;margin:30px auto;padding:22px;background:#29203b;color:#fff9e9;border:1px solid #604e75;border-radius:21px;font-family:system-ui,sans-serif}
  #challenge-breakdown textarea{width:100%;min-height:108px;background:#171329;border:1px solid #78638e;color:#fff9e9;border-radius:10px;padding:13px;font:inherit;resize:vertical}
  #challenge-breakdown button{margin:9px 8px 9px 0;background:#ffcf57;color:#251a2c;border:0;border-radius:10px;padding:11px 15px;font-weight:800;cursor:pointer}
  #challenge-breakdown button.secondary{background:#463558;color:#fff9e9;border:1px solid #78638e}
  #challenge-breakdown .panel{background:#1c1830;padding:16px;border-radius:13px;margin-top:14px}
  #challenge-breakdown .muted{color:#c7b8d7}
  #challenge-breakdown li{margin:8px 0;line-height:1.45}
  #challenge-breakdown .final{color:#ffcf57;font-weight:900;font-size:1.15rem}
  #challenge-breakdown svg{width:100%;max-width:420px;height:auto}
  `;
  document.head.appendChild(style);
  const root=document.createElement('section');root.id='challenge-breakdown';
  root.innerHTML=`<h2>⚡ Challenge Breakdown Lab</h2>
  <p class="muted">Study mode: try your circuit question, view Optimized Thinking, then reveal the Solution. The timed game score and streak stay unchanged.</p>
  <label for="cb-input">Your circuit challenge</label><textarea id="cb-input" maxlength="6000" placeholder="Unloaded divider: Vs=12 V, R1=2 kΩ, R2=3 kΩ. Find Vout across R2."></textarea>
  <div><button type="button" id="cb-analyze">Analyze challenge</button><button type="button" id="cb-example" class="secondary">Load example</button></div>
  <p id="cb-error" role="alert" hidden></p>
  <div id="cb-thinking" class="panel" hidden><h3>1. Optimized Thinking</h3><div id="cb-think-content"></div><button type="button" id="cb-reveal" class="secondary">Reveal Solution</button></div>
  <div id="cb-solution" class="panel" hidden><h3>2. Solution</h3><div id="cb-solve-content"></div></div>`;
  document.body.appendChild(root);
  const $=id=>root.querySelector('#'+id);
  const el=(tag,value)=>{const node=document.createElement(tag);node.textContent=value;return node;};
  function list(items,parent){const ul=document.createElement('ol');items.forEach(v=>ul.appendChild(el('li',v)));parent.appendChild(ul);}
  function diagram(kind){
    const shapes={
      divider:'<path d="M25 55 H80 M135 55 H205 V120 H25 V55"/><rect x="80" y="44" width="55" height="22"/><rect x="194" y="78" width="22" height="32"/>',
      thevenin:'<path d="M25 55 H80 M135 55 H205 V120 H25 V55"/><rect x="80" y="44" width="55" height="22"/><rect x="194" y="78" width="22" height="32"/>',
      resistor:'<path d="M25 55 H80 M135 55 H205 V120 H25 V55"/><rect x="80" y="44" width="55" height="22"/>'
    };
    if (!shapes[kind]) return null;
    const block=document.createElement('div');
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 250 140');svg.setAttribute('role','img');svg.setAttribute('aria-label','Illustrative equivalent circuit topology');
    const group=document.createElementNS('http://www.w3.org/2000/svg','g');
    group.setAttribute('stroke','#70e2d1');group.setAttribute('stroke-width','3');group.setAttribute('fill','none');
    group.innerHTML=shapes[kind];svg.appendChild(group);block.appendChild(svg);
    const label=kind==='divider'?'Vs → R1 → R2 → ground (Vout across R2)':kind==='thevenin'?'Vth → Rth → RL → ground':'Vs → R → ground';
    block.appendChild(el('p',label+' (simplified topology)'));
    return block;
  }
  $('cb-example').onclick=()=>{$('cb-input').value='Unloaded divider: Vs=12 V, R1=2 kΩ, R2=3 kΩ. Find Vout across R2.';};
  $('cb-analyze').onclick=()=>{
    $('cb-error').hidden=true;$('cb-thinking').hidden=true;$('cb-solution').hidden=true;$('cb-reveal').hidden=false;
    try {
      const r=engine.analyze($('cb-input').value),t=$('cb-think-content'),s=$('cb-solve-content');
      t.replaceChildren(el('p','Circuit type: '+r.type),el('p','Governing law: '+r.law),el('h4','Given'));
      list(r.given.length?r.given:['No numeric values recognized.'],t);
      if(r.assumptions.length){t.appendChild(el('h4','Assumptions'));list(r.assumptions,t);}
      if(r.missing.length)t.appendChild(el('p','Missing: '+r.missing.join(', ')));
      t.appendChild(el('h4','Game plan'));list(r.plan,t);
      s.replaceChildren();const graphic=diagram(r.diagram);if(graphic)s.appendChild(graphic);
      s.appendChild(el('h4','Math'));
      list(r.math.length?r.math:['No numeric result is justified without sufficient topology and values.'],s);
      if(r.answer){const final=el('p','Final Answer: '+r.answer);final.className='final';s.appendChild(final);}
      s.appendChild(el('p','Check: '+r.check));$('cb-thinking').hidden=false;
    }catch(error){$('cb-error').textContent=error.message||'Unable to analyze challenge.';$('cb-error').hidden=false;}
  };
  $('cb-reveal').onclick=()=>{$('cb-solution').hidden=false;$('cb-reveal').hidden=true;};
})();
