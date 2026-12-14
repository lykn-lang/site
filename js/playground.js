const EXAMPLES = {
  hello: `(bind greeting "Hello, World!")
(console:log greeting)`,
  types: `(type Shape
  (Circle :number radius)
  (Rect :number w :number h)
  (Point))

(func area
  :args (:Shape s)
  :returns :number
  :body
  (match s
    ((Circle r) (* Math:PI r r))
    ((Rect w h) (* w h))
    ((Point) 0)))

(console:log (area (Circle 5)))
(console:log (area (Rect 3 4)))`,
  cells: `(bind counter (cell 0))

(swap! counter (fn (:number n) (+ n 1)))
(swap! counter (fn (:number n) (+ n 1)))
(swap! counter (fn (:number n) (+ n 1)))

(console:log "Count:" (express counter))`,
  threading: `(bind result
  (->> #a(1 2 3 4 5 6 7 8 9 10)
    (:filter (fn (:number n) (= (% n 2) 0)))
    (:map (fn (:number n) (* n 10)))
    (:reduce (fn (:number a :number b) (+ a b)) 0)))

(console:log "Sum of evens×10:" result)`,
  "scoped-let": `(bind amount 10)
(bind result
  (let (amount 4 doubled (* amount 2))
    (+ amount doubled)))
(console:log result amount)`,
  "named-exports": `(exports answer)
(bind answer 42)`,
  "top-level-await": `(bind answer (await (Promise:resolve 42)))
(exports answer)
(console:log answer)`
};

const input = document.getElementById("lykn-input");
const jsOut = document.getElementById("js-output").querySelector("code");
const consoleOut = document.getElementById("console-output").querySelector("code");
const MAX_LINES = 100;
const MAX_LINE_LENGTH = 2000;
const RUN_TIMEOUT_MS = 5000;
let activeRun = null;
let runId = 0;
let compilerTextPromise = null;

function boundedText(value) {
  const text = String(value);
  return text.length > MAX_LINE_LENGTH ? `${text.slice(0, MAX_LINE_LENGTH)}…` : text;
}

function clearRun(message = "// Not run") {
  consoleOut.textContent = message;
}

function clearCompiled(message = "// Compiled output appears here") {
  jsOut.textContent = message;
}

function retireRun() {
  if (activeRun === null) return;
  clearTimeout(activeRun.timer);
  activeRun.port?.close();
  activeRun.frame?.remove();
  activeRun = null;
}

function showLines(lines) {
  consoleOut.textContent = lines.slice(-MAX_LINES).join("\n") || "// (no output)";
}

async function getCompilerText() {
  if (compilerTextPromise === null) {
    compilerTextPromise = fetch("/js/lykn-browser.js")
      .then((response) => {
        if (!response.ok) throw new Error(`Compiler request failed (${response.status}).`);
        return response.text();
      })
      .catch((error) => {
        compilerTextPromise = null;
        throw error;
      });
  }
  return await compilerTextPromise;
}

async function runSource(source, shouldRun) {
  retireRun();
  const currentId = ++runId;
  clearRun(shouldRun ? "// Compiling and running…" : "// Compiling…");
  const state = { id: currentId, frame: null, port: null, timer: 0, phase: "compiling" };
  activeRun = state;
  clearCompiled(shouldRun ? "// Compiling before run…" : "// Compiling…");
  state.timer = setTimeout(() => {
    if (activeRun !== state || runId !== currentId) return;
    const label = state.phase === "compiling" ? "Compile error" : "Runtime error";
    const action = state.phase === "compiling" ? "compilation" : "execution";
    const message = `// ${label}: ${action} timed out after ${RUN_TIMEOUT_MS / 1000} seconds`;
    clearCompiled(message);
    consoleOut.textContent = message;
    retireRun();
  }, RUN_TIMEOUT_MS);

  try {
    const compilerText = await getCompilerText();
    if (activeRun !== state || runId !== currentId) return;
    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.setAttribute("sandbox", "allow-scripts");
    frame.src = "/js/playground-sandbox.html";
    const channel = new MessageChannel();
    const lines = [];
    state.frame = frame;
    state.port = channel.port1;

    channel.port1.onmessage = (event) => {
      if (activeRun !== state || runId !== currentId) return;
      const message = event.data;
      if (message?.type === "compiled") {
        jsOut.textContent = message.code;
        if (shouldRun) {
          state.phase = "running";
          consoleOut.textContent = "// Running…";
        }
      } else if (message?.type === "compile-error") {
        jsOut.textContent = `// Compile error: ${boundedText(message.message)}`;
        consoleOut.textContent = "// Run skipped because compilation failed";
        retireRun();
      } else if (message?.type === "log") {
        lines.push(boundedText(message.line));
        if (lines.length > MAX_LINES) lines.shift();
        showLines(lines);
      } else if (message?.type === "namespace") {
        for (const entry of message.entries) lines.push(boundedText(entry));
        while (lines.length > MAX_LINES) lines.shift();
        showLines(lines);
      } else if (message?.type === "error") {
        if (state.phase === "compiling") {
          jsOut.textContent = `// Compile error: ${boundedText(message.message)}`;
          consoleOut.textContent = "// Run skipped because compilation failed";
          retireRun();
          return;
        }
        consoleOut.textContent = `// Runtime error: ${boundedText(message.message)}`;
        retireRun();
      } else if (message?.type === "done") {
        if (!shouldRun) {
          consoleOut.textContent = "// Compile only · program not run";
          retireRun();
          return;
        }
        if (lines.length === 0) lines.push("// (no output)");
        showLines(lines);
        retireRun();
      }
    };

    channel.port1.start();
    frame.addEventListener("load", () => {
      if (activeRun !== state || runId !== currentId) return;
      frame.contentWindow.postMessage({ type: "compile", compilerText, source, shouldRun }, "*", [channel.port2]);
    }, { once: true });
    frame.addEventListener("error", () => {
      if (activeRun !== state || runId !== currentId) return;
      consoleOut.textContent = "// Runtime error: sandbox frame failed to load";
      retireRun();
    }, { once: true });
    document.body.append(frame);
  } catch (error) {
    if (activeRun === state) {
      retireRun();
      jsOut.textContent = `// Compiler error: ${boundedText(error?.message ?? error)}`;
      consoleOut.textContent = "// Run skipped because compilation did not start";
    }
  }
}

document.querySelectorAll("[data-example]").forEach((button) => {
  button.addEventListener("click", () => {
    retireRun();
    input.value = EXAMPLES[button.dataset.example] ?? "";
    clearCompiled();
    clearRun();
  });
});

document.querySelector('[data-action="compile-only"]').addEventListener("click", () => {
  retireRun();
  clearCompiled("// Compiling…");
  clearRun();
  runSource(input.value, false);
});

document.querySelector('[data-action="compile-and-run"]').addEventListener("click", () => {
  retireRun();
  clearCompiled("// Compiling before run…");
  clearRun();
  runSource(input.value, true);
});
