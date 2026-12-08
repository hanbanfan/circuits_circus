(() => {
"use strict";

const problems = [
{
title:"Part 1 • Problem 1 — Superposition",
given:"E1 = 10∠0° V, E2 = 5∠0° V, Z1 = j4 Ω, Z2 = j4 Ω, Z3 = -j3 Ω.",
plan:"Analyze one voltage source at a time. Short the inactive voltage source. Add the two current contributions as phasors.",
steps:[
"1. E1 only: Z23 = (j4)(-j3)/(j4-j3) = -j12 Ω.",
"2. I1 = 10/(j4-j12) = j1.25 A.",
"3. Current division: I' = I1(-j3)/(j4-j3) = -j3.75 A.",
"4. E2 only: Z12 = j4 || j4 = j2 Ω.",
"5. I2 = 5/(j2-j3) = j5 A.",
"6. Middle-branch contribution from E2 = -j2.50 A (downward reference).",
"7. I = -j3.75 - j2.50 = -j6.25 A."
],
answer:"I = 6.25∠-90° A, downward",
check:"Both source contributions have been combined with their signs and phases."
},
{
title:"Part 1 • Problem 2 — Thevenin",
given:"E1 = 10∠0° V; Z1 = 6+j8 Ω; Z2 = 3-j4 Ω; Z3 = j5 Ω. Find the equivalent looking into a–a'.",
plan:"Remove the external branch. Short E1 to calculate Zth. Restore E1 and use an open-circuit voltage divider for Vth.",
steps:[
"1. Z1 = 6+j8 Ω; Z2 = 3-j4 Ω; Z3 = j5 Ω.",
"2. Zth = Z3 + (Z1×Z2)/(Z1+Z2).",
"3. Z1×Z2 = 50 Ω²; Z1+Z2 = 9+j4 Ω.",
"4. Zth = j5 + 50/(9+j4).",
"5. Zth = 4.639+j2.938 Ω.",
"6. Vth = E1×Z2/(Z1+Z2).",
"7. Vth = 10(3-j4)/(9+j4) = 1.134-j4.948 V."
],
answer:"Zth = 5.49∠32.35° Ω; Vth = 5.08∠-77.09° V",
check:"The open output carries zero current, so there is no voltage drop across Z3."
},
{
title:"Part 1 • Problem 3 — Norton",
given:"Is = 3∠0° A; Z1 = 2-j4 Ω; Z2 = 1 Ω; Z3 = j5 Ω. Remove the -j7 Ω capacitor load.",
plan:"Remove the capacitor load. Open the independent current source for Zn. Short the load terminals for In.",
steps:[
"1. Z1 = 2-j4 Ω, Z2 = 1 Ω, Z3 = j5 Ω.",
"2. Zn = Z3(Z1+Z2)/(Z3+Z1+Z2).",
"3. Zn = j5(3-j4)/(3+j1).",
"4. Zn = 7.50+j2.50 Ω.",
"5. In = Is×Z1/(Z1+Z2).",
"6. In = 3(2-j4)/(3-j4).",
"7. In = 2.64-j0.48 A."
],
answer:"Zn = 7.91∠18.43° Ω; In = 2.68∠-10.30° A",
check:"Use the Norton current source in parallel with Zn; connect the capacitor as the load."
},
{
title:"Part 2 • Question 1 — AC Series/Parallel",
given:"I = 30∠0° mA; R1 = 1.2 kΩ; R2 = 1.2 kΩ; Xc = 1.8 kΩ; XL1 = XL2 = 3.6 kΩ.",
plan:"Combine the parallel capacitor and R2, then the two parallel inductors. Add the resulting impedances in series with R1.",
steps:[
"1. ZRC = 1.2k || (-j1.8k) = 830.77-j553.85 Ω.",
"2. ZLL = j3.6k || j3.6k = j1800 Ω.",
"3. ZT = 1200 + ZRC + ZLL.",
"4. ZT = 2030.77+j1246.15 Ω = 2382.63∠31.53° Ω.",
"5. V1 = (0.030)(1200) = 36∠0° V.",
"6. I1 (capacitor) = 0.030×ZRC/(-j1800).",
"7. I1 = 16.64∠56.31° mA.",
"8. V2 = 0.030(j1800) = 54∠90° V.",
"9. Vs = 0.030 ZT = 71.48∠31.53° V."
],
answer:"ZT = 2.383∠31.53° kΩ; V1 = 36∠0° V; I1 = 16.64∠56.31° mA; V2 = 54∠90° V; Vs = 71.48∠31.53° V",
check:"Based on the diagram's 30 mA source and 3.6 kΩ inductors, not the mismatched values in the supplied answer sheet."
},
{
title:"Part 2 • Question 2 — Parallel AC Branches",
given:"Is = 2∠30° A; left branch = 5+j4 Ω; right branch = -j16+j7 = -j9 Ω.",
plan:"Use current division to find I1 in the left branch. Find the capacitor voltage and node-to-node voltage with signed phasor differences.",
steps:[
"1. Zleft = 5+j4 Ω; Zright = -j9 Ω.",
"2. I1 = Is×Zright/(Zleft+Zright).",
"3. I1 = 2∠30°(-j9)/(5-j5).",
"4. I1 = 2.546∠-15° A.",
"5. Iright = Is-I1 = -0.7268+j1.6588 A.",
"6. Vc = Iright(-j16) = 26.542+j11.629 V.",
"7. Va = I1(j4) = 2.635+j9.835 V.",
"8. Vb = Iright(j7) = -11.612-j5.088 V.",
"9. Vab = Va-Vb = 14.247+j14.923 V."
],
answer:"I1 = 2.546∠-15° A; Vc = 28.98∠23.66° V; Vab = 20.63∠46.33° V",
check:"KCL: Ileft + Iright = 2∠30° A. Values follow the actual diagram (5 Ω and 16 Ω)."
},
{
title:"Part 2 • Question 3 — Parallel Resonance",
given:"R = 100 Ω; L = 15 mH; C = 0.022 μF. Find frequency where the reactive characteristic changes.",
plan:"At parallel resonance, inductive and capacitive susceptances cancel. The parallel resistor does not change the ideal LC resonant frequency.",
steps:[
"1. Convert L = 15×10^-3 H.",
"2. Convert C = 0.022×10^-6 F.",
"3. fr = 1/(2π√(LC)).",
"4. fr = 1/(2π√((0.015)(0.022×10^-6))).",
"5. fr = 8761.19 Hz."
],
answer:"fr = 8.76 kHz",
check:"Below resonance the network is inductive; above resonance it is capacitive."
}
];


const detailedGuides = [
  {
    concept: "Superposition works because a linear circuit responds to each independent source separately. The final current must be added algebraically as a complex phasor.",
    mistakes: "Do not add AC current magnitudes directly. Short inactive ideal voltage sources, open inactive ideal current sources, and use one consistent current direction.",
    notes: [
      "Begin by finding the equivalent impedance of the branches that remain active. Parallel impedances use Z1×Z2/(Z1+Z2).",
      "Apply complex Ohm's law, I=V/Z. Remember that dividing by j rotates the phasor by -90 degrees.",
      "Use current division to isolate the requested branch current. Confirm which direction is positive.",
      "Deactivate the first voltage source, restore the second, and combine the appropriate impedances.",
      "Calculate the current produced by the second source using complex Ohm's law.",
      "Determine the second contribution through the requested reactance, including its direction.",
      "Add the two complex currents in rectangular form before converting to polar form."
    ]
  },
  {
    concept: "A Thevenin equivalent replaces the original linear network with one voltage source Vth in series with one impedance Zth.",
    mistakes: "Find Vth with the output open. Find Zth with independent sources deactivated. Do not remove a component that remains part of the network.",
    notes: [
      "Rewrite each element as complex impedance: R is real, XL is +jX, and XC is -jX.",
      "Look into the load terminals after deactivating the independent voltage source.",
      "For complex multiplication use (a+jb)(c+jd)=(ac-bd)+j(ad+bc).",
      "Divide complex numbers using the conjugate of the denominator.",
      "Simplify the result into resistance plus reactance.",
      "Restore the source and leave the output open. Use a voltage divider where the topology permits.",
      "Calculate the complex output voltage, then convert using magnitude=sqrt(real²+imag²) and angle=atan2(imag,real)."
    ]
  },
  {
    concept: "Norton's theorem replaces a linear network with a current source In in parallel with an equivalent impedance Zn.",
    mistakes: "The Norton current is the short-circuit terminal current, not automatically the original source current. The load must be disconnected when determining the equivalent.",
    notes: [
      "Identify the source, branches, and output terminals before reducing the network.",
      "With an independent current source deactivated, replace it with an open circuit.",
      "Combine the remaining impedances according to their actual connections.",
      "Use complex arithmetic to simplify the Norton impedance.",
      "Reconnect the independent source and short the output terminals to find In.",
      "Use current division only after confirming which branches are parallel.",
      "Convert the resulting current to polar form, preserving sign and reference direction."
    ]
  },
  {
    concept: "In a mixed AC network, reduce parallel branches first, then add series impedances. Every impedance has a magnitude and phase.",
    mistakes: "Use the component values printed on the circuit diagram. A capacitor has negative imaginary impedance; an inductor has positive imaginary impedance.",
    notes: [
      "A resistor and capacitor in parallel must be combined with the parallel impedance formula.",
      "Two identical inductive reactances in parallel have half the impedance of one branch.",
      "Series impedances add in rectangular form: add real components and imaginary components separately.",
      "Convert the total impedance to polar form only after combining all terms.",
      "A resistor voltage is in phase with its branch current: V=IR.",
      "Apply current division using impedance, keeping track of which branch current is requested.",
      "Express branch current as a magnitude and phase angle with appropriate units.",
      "Across an inductor, the voltage leads the current by 90 degrees.",
      "Multiply total impedance by source current to obtain source voltage, then check the phasor sum of voltage drops."
    ]
  },
  {
    concept: "Parallel AC branches share the same voltage. Use current division and complex-number subtraction to calculate branch quantities.",
    mistakes: "A current labeled 2∠30° A is not 2+j30 A. Convert it to rectangular form before subtracting currents.",
    notes: [
      "Combine series impedances within each branch. Include the sign of every reactance.",
      "Apply current division: current in one branch equals total current times the opposite branch impedance over the impedance sum.",
      "For division in polar form, divide magnitudes and subtract phase angles.",
      "Report the branch current with its magnitude, phase, and reference direction.",
      "Use KCL: the second branch current equals source current minus the first branch current.",
      "Capacitor voltage follows V=IZC. Multiplication by -j rotates a phasor by -90 degrees.",
      "Inductor voltage follows V=IZL. Multiplication by +j rotates a phasor by +90 degrees.",
      "Calculate both node voltages using the same reference node.",
      "Subtract node voltages in rectangular form: Vab=Va-Vb. Then convert to polar form."
    ]
  },
  {
    concept: "At ideal parallel LC resonance, inductive and capacitive susceptances cancel, giving zero net reactive current.",
    mistakes: "Convert mH to H and microfarads to farads. Keep the factor of 2π in the frequency formula.",
    notes: [
      "The milli prefix means 10^-3. Convert inductance into henries.",
      "The micro prefix means 10^-6. Convert capacitance into farads.",
      "Use fr=1/(2πsqrt(LC)) for ideal parallel LC resonance.",
      "Substitute the values in SI units and evaluate the square root first.",
      "Convert the final result from Hz to kHz by dividing by 1000."
    ]
  }
];


const circuitCoachTips = [
  {
    start: "SUPERPOSITION: Identify the branch carrying the requested current. Choose one direction as positive. Analyze each voltage source separately.",
    steps: [
      "First, short the inactive voltage source. The remaining branches must be reduced using the parallel impedance formula.",
      "Apply AC Ohm's law: divide the active source voltage by the equivalent impedance. Keep j in the calculation.",
      "Use current division. The numerator uses the impedance of the OTHER parallel branch.",
      "Now activate the second voltage source and short the first. Recalculate the new parallel network.",
      "Find the current produced by this second source.",
      "Calculate its contribution through the requested branch. A negative sign means the current opposes your reference direction.",
      "Add the current contributions as COMPLEX numbers, not magnitudes. Convert to polar only at the end."
    ]
  },
  {
    start: "THEVENIN: Find the equivalent circuit seen from terminals a and a'. First remove the external load branch.",
    steps: [
      "Identify every resistance and reactance. Inductors have +j reactance; capacitors have -j reactance.",
      "Deactivate independent voltage sources by replacing them with wires.",
      "Multiply the complex impedances in the parallel formula. Keep real and imaginary terms separate.",
      "Divide complex numbers by multiplying numerator and denominator by the denominator's conjugate.",
      "Add the remaining series impedance to obtain Zth.",
      "Restore the source. With the output open, determine which components carry zero current.",
      "Calculate open-circuit voltage Vth. Convert rectangular to polar using magnitude and atan2."
    ]
  },
  {
    start: "NORTON: Remove the capacitor load. Find the equivalent impedance first, then find the current through a short across the output.",
    steps: [
      "Mark the output terminals and identify all branch impedances.",
      "Turn off the independent current source by replacing it with an open circuit.",
      "Reduce the network from the output terminals, following actual series and parallel connections.",
      "Simplify the complex Norton impedance into a+j b form.",
      "Restore the source and short the output terminals. This is the Norton current test condition.",
      "Use current division after identifying the parallel paths.",
      "Calculate In with its correct polarity and direction. Convert to polar form if requested."
    ]
  },
  {
    start: "AC SERIES/PARALLEL: Start with the innermost parallel branches. Reduce them before adding series elements.",
    steps: [
      "The resistor and capacitor share two nodes, so combine them using the parallel impedance formula.",
      "Two identical inductors in parallel produce half the impedance of one inductor.",
      "Add series impedances by combining real terms and imaginary terms.",
      "Convert the final impedance to magnitude and phase angle.",
      "Across a resistor, voltage and current are in phase. Use V=IR.",
      "Use current division to calculate the capacitor's share of the source current.",
      "Convert the resulting complex current to polar form. Do not ignore phase.",
      "Across an inductor, voltage leads current by 90 degrees.",
      "Calculate source voltage using Vs=Is Ztotal. Check by adding the individual voltage drops as phasors."
    ]
  },
  {
    start: "AC BRANCH CURRENTS: Draw a current arrow through each branch. Both parallel branches share the same terminal voltage.",
    steps: [
      "Combine components that are genuinely in series within each branch.",
      "Apply current division using the impedance of the opposite branch.",
      "For polar division, divide magnitudes and subtract the angles.",
      "Write the current with units and phase. Make sure its reference direction matches the arrow.",
      "Use KCL to calculate the other branch current: Is=Ileft+Iright.",
      "Multiply capacitor current by negative imaginary reactance to obtain its voltage.",
      "Inductor voltage leads its branch current by 90 degrees.",
      "Calculate node voltages using the same reference node.",
      "Calculate Vab=Va-Vb in rectangular form before converting to polar."
    ]
  },
  {
    start: "RESONANCE: Look for an inductor and capacitor in parallel. At ideal LC resonance, their reactive effects cancel.",
    steps: [
      "Convert millihenries to henries using 10^-3.",
      "Convert microfarads to farads using 10^-6.",
      "Use the ideal resonant frequency equation fr=1/(2π√LC).",
      "Substitute SI values carefully. Calculate LC and its square root before dividing.",
      "Report the final frequency in Hz or kHz, with sensible rounding."
    ]
  }
];

const style=document.createElement("style");
style.textContent=`
#final-walkthroughs{max-width:1100px;margin:30px auto;padding:24px;background:#29203b;color:#fff9e9;border:1px solid #604e75;border-radius:20px;font-family:system-ui,sans-serif}
#final-walkthroughs *{box-sizing:border-box}
#final-walkthroughs .fw-sub{color:#c7b8d7;line-height:1.5}
#final-walkthroughs select{width:100%;padding:12px;background:#171329;color:#fff;border:1px solid #78638e;border-radius:10px;font:inherit}
#final-walkthroughs .fw-box{background:#1c1830;border-radius:12px;padding:15px;margin:12px 0;line-height:1.6}
#final-walkthroughs .fw-tag{color:#70e2d1;font-weight:900}
#final-walkthroughs button{padding:11px 15px;margin:5px 7px 5px 0;border:0;border-radius:10px;background:#ffcf57;color:#251a2c;font:inherit;font-weight:800;cursor:pointer}
#final-walkthroughs button:disabled{opacity:.5;cursor:default}
#final-walkthroughs .fw-answer{font-weight:850;color:#ffcf57}
#final-walkthroughs .fw-step{border-left:3px solid #70e2d1;padding:9px 12px;margin:9px 0;background:#29203b}
`;
document.head.appendChild(style);

const root=document.createElement("section");
root.id="final-walkthroughs";
root.innerHTML=`
<h2>⚡ Final Exam — Step-by-Step Walkthroughs</h2>
<p class="fw-sub">Pick a problem. Read the givens, learn the fastest method, then reveal the math one step at a time. Study-only: your score and streak do not change.</p>
<label for="fw-select">Choose your problem</label>
<select id="fw-select"></select>
<div id="fw-given" class="fw-box"></div>
<div id="fw-plan" class="fw-box"></div>
<div id="fw-math" class="fw-box"></div>
<button type="button" id="fw-next">Reveal next math step</button>
<button type="button" id="fw-all">Show all steps</button>
<button type="button" id="fw-reset">Try again</button>
<div id="fw-answer" class="fw-box" hidden></div>
<div id="fw-check" class="fw-box" hidden></div>
`;
document.body.appendChild(root);

const el=id=>root.querySelector("#"+id);
const select=el("fw-select");
problems.forEach((p,i)=>{
  const option=document.createElement("option");
  option.value=i;option.textContent=p.title;select.appendChild(option);
});
let position=0;

function render(){
  const p=problems[Number(select.value)];
  position=0;
  el("fw-given").textContent="GIVEN → "+p.given;
  el("fw-plan").textContent =
    "OPTIMIZED THINKING → " + p.plan +
    "\n\nWHY THIS METHOD? → " + detailedGuides[Number(select.value)].concept +
    "\n\nEXAM MISTAKE TO AVOID → " + detailedGuides[Number(select.value)].mistakes;
  el("fw-plan").style.whiteSpace = "pre-line";
  el("fw-math").replaceChildren();
  el("fw-math").appendChild(document.createTextNode("MATH → Reveal one step at a time."));
  el("fw-answer").hidden=true;
  el("fw-check").hidden=true;
  el("fw-next").disabled=false;
}

function reveal(all=false){
  const p=problems[Number(select.value)];
  if(position===0)el("fw-math").replaceChildren();
  const limit=all?p.steps.length:Math.min(position+1,p.steps.length);
  while(position<limit){
    const step=document.createElement("div");
    step.className="fw-step";
    step.textContent = p.steps[position];

    const coach = document.createElement("div");
    coach.style.marginTop = "12px";
    coach.style.padding = "12px";
    coach.style.background = "#1c1830";
    coach.style.borderLeft = "3px solid #ffcf57";
    coach.style.borderRadius = "8px";

    const tip =
      circuitCoachTips[Number(select.value)]
        .steps[position] ||
      "Follow the circuit law, track units, and check signs.";

    const heading = document.createElement("strong");
    heading.textContent = "WHAT TO DO & WHY";

    const coachExplanation = document.createElement("p");
    coachExplanation.textContent = tip;
    coachExplanation.style.marginBottom = "0";
    coachExplanation.style.lineHeight = "1.6";

    coach.append(heading, coachExplanation);
    step.appendChild(coach);

    const explanation=document.createElement("p");
    explanation.style.color="#c7b8d7";
    explanation.style.fontSize="0.92rem";
    explanation.style.margin="8px 0 0";

    explanation.textContent =
      "WHY → " +
      (detailedGuides[Number(select.value)].notes[position]
       || "Apply the stated circuit law and verify the units.");

    step.appendChild(explanation);
    el("fw-math").appendChild(step);
    position++;
  }
  if(position===p.steps.length){
    el("fw-next").disabled=true;
    el("fw-answer").hidden=false;
    el("fw-answer").textContent="FINAL ANSWER → "+p.answer;
    el("fw-check").hidden=false;
    el("fw-check").textContent="CHECK → "+p.check;
  }
}
select.onchange=render;
el("fw-next").onclick=()=>reveal(false);
el("fw-all").onclick=()=>reveal(true);
el("fw-reset").onclick=render;
render();
})();
