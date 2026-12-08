(() => {
  "use strict";

  function init() {
    if (document.getElementById("cc-simple-nav")) return;

    const groups = {
      play: [],
      study: [
        ["final-walkthroughs", "Final Exam Walkthroughs"],
        ["adaptive-lab", "Adaptive Practice"]
      ],
      solve: [
        ["challenge-breakdown", "Optimized Thinking + Solution"],
        ["independent-solver", "Independent Solver"],
        [".course-upgrade", "Formula Sheet + Quick Solver"]
      ],
      progress: [
        ["mastery-engine", "Mastery Dashboard"],
        ["mastery-accelerator", "Mastery Accelerator"],
        ["professor-mode", "Professor Exam"]
      ]
    };

    const panels = [];
    const available = {};

    Object.entries(groups).forEach(([mode, items]) => {
      available[mode] = items
        .map(([selector, name]) => {
          const element = selector.startsWith(".")
            ? document.querySelector(selector)
            : document.getElementById(selector);

          if (!element) return null;

          if (!panels.includes(element)) panels.push(element);

          return { element, name };
        })
        .filter(Boolean);
    });

    const style = document.createElement("style");
    style.textContent = `
      #cc-simple-nav {
        max-width: 1100px;
        margin: 24px auto;
        padding: 20px;
        border-radius: 18px;
        background: #29203b;
        border: 1px solid #604e75;
        color: #fff9e9;
        font-family: system-ui, sans-serif;
      }

      #cc-simple-nav h2 {
        margin: 0 0 8px;
      }

      #cc-simple-nav p {
        color: #c7b8d7;
        line-height: 1.5;
      }

      #cc-simple-nav .cc-nav-buttons {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
        margin: 16px 0;
      }

      #cc-simple-nav button {
        padding: 14px 10px;
        border-radius: 12px;
        border: 1px solid #78638e;
        background: #382b4d;
        color: white;
        font: inherit;
        font-weight: 800;
        cursor: pointer;
      }

      #cc-simple-nav button.active {
        background: #ffcf57;
        color: #251a2c;
        border-color: #ffcf57;
      }

      #cc-simple-nav select {
        width: 100%;
        padding: 12px;
        background: #171329;
        color: white;
        border: 1px solid #78638e;
        border-radius: 10px;
        font: inherit;
      }

      #cc-simple-nav [hidden],
      body > .cc-focus-panel[hidden] {
        display: none !important;
      }

      @media (max-width: 650px) {
        #cc-simple-nav .cc-nav-buttons {
          grid-template-columns: repeat(2, 1fr);
        }
      }
    `;
    document.head.appendChild(style);

    const nav = document.createElement("section");
    nav.id = "cc-simple-nav";

    nav.innerHTML = `
      <h2>⚡ Choose Your Mode</h2>
      <p>One task at a time. Play, study, solve, or track progress.</p>

      <div class="cc-nav-buttons">
        <button type="button" data-mode="play">🎮 Play</button>
        <button type="button" data-mode="study">📚 Study</button>
        <button type="button" data-mode="solve">🧮 Solve</button>
        <button type="button" data-mode="progress">📈 Progress</button>
      </div>

      <label for="cc-tool-select">Choose a tool</label>
      <select id="cc-tool-select"></select>
      <p id="cc-mode-description"></p>
    `;

    const firstPanel = panels[0];

    if (firstPanel) {
      firstPanel.before(nav);
    } else {
      document.body.appendChild(nav);
    }

    const selector = nav.querySelector("#cc-tool-select");
    const description = nav.querySelector("#cc-mode-description");

    panels.forEach(panel => {
      panel.classList.add("cc-focus-panel");
    });

    function activate(mode) {
      panels.forEach(panel => {
        panel.hidden = true;
      });

      nav.querySelectorAll("[data-mode]").forEach(button => {
        const active = button.dataset.mode === mode;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      selector.replaceChildren();

      if (mode === "play") {
        selector.hidden = true;
        description.textContent =
          "Play the original Circuits Circus game above.";
        document.querySelector(".app")?.scrollIntoView({
          behavior: "smooth"
        });
        return;
      }

      const tools = available[mode];

      if (!tools.length) {
        selector.hidden = true;
        description.textContent =
          "This mode has no installed tools yet.";
        return;
      }

      selector.hidden = false;

      tools.forEach((tool, index) => {
        const option = document.createElement("option");
        option.value = String(index);
        option.textContent = tool.name;
        selector.appendChild(option);
      });

      function showSelected() {
        panels.forEach(panel => {
          panel.hidden = true;
        });

        const selected = tools[Number(selector.value)];
        if (!selected) return;

        selected.element.hidden = false;

        description.textContent =
          "Showing: " + selected.name;

        selected.element.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

      selector.onchange = showSelected;
      showSelected();
    }

    nav.querySelectorAll("[data-mode]").forEach(button => {
      button.addEventListener("click", () => {
        activate(button.dataset.mode);
      });
    });

    activate("play");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
