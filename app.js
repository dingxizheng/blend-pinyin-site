const copy = {
  en: {
    try:"Try it",features:"Features",install:"Install",trial:"Windows x64 trial",
    headline:"Chinese and English,<br>naturally together.",
    lead:"Type Pinyin, English and numbers in the same sentence. Blend ranks candidates so you can choose and correct as you go.",
    download:"Windows installation ↓",tryLink:"Try the demo →",version:"Version 0.2.10 · Windows 10/11 x64 · Unsigned trial",
    preview:"Input preview",why:"Built for everyday typing",f1:"Mixed input",f1p:"Use Pinyin and English in one sentence, including names, abbreviations and numbers.",
    f2:"Quick corrections",f2p:"Choose with the arrow keys. Reopen your last choice with Shift + Space.",
    f3:"Works offline",f3p:"The Windows trial uses a local dictionary and input engine.",
    play:"Interactive demo",demoTitle:"Try mixed input",demoDesc:"Choose an example and press Space. This interactive preview uses predefined candidates.",
    example:"Example",reset:"Reset",keys:"Typed keys",accept:"Accept first",recover:"Reopen choices",
    hint:"Space to accept · ↓ to choose · Shift + Space to reopen",draft:"Confirmed",
    get:"Get started",installTitle:"Install Blend",installDesc:"The Windows x64 trial installer is available from the project maintainer.",
    step1:"Download and run the installer. Grant administrator permission when prompted.",
    step2:"Press Win + Space and select Blend.",step3:"Type Pinyin or English in a text field and press Space to confirm.",
    source:"Source and feedback ↗"
  }
};
const original = {};
document.querySelectorAll("[data-i]").forEach(el => original[el.dataset.i] = el.innerHTML);
let language = "zh";
document.querySelector("#language").addEventListener("click", () => {
  language = language === "zh" ? "en" : "zh";
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i]").forEach(el => {
    el.innerHTML = language === "zh" ? original[el.dataset.i] : copy.en[el.dataset.i] || original[el.dataset.i];
  });
  document.querySelector("#language").textContent = language === "zh" ? "EN" : "中文";
});
const examples = [
  ["women", ["我们", "women", "我问"]],
  ["woxianquticketoffice", ["我先去 ticket office", "我先取 ticket office"]],
  ["xiawuyougeappointment", ["下午有个 appointment", "下午有个 appointment"]],
  ["wanshangyouchristmasparty", ["晚上有 Christmas party", "晚上有 Christmas party"]],
  ["GPT 6.3 Astra tailihai le", ["GPT 6.3 Astra 太厉害了"]]
];
const select = document.querySelector("#example"), input = document.querySelector("#keys");
const choices = document.querySelector("#choices"), output = document.querySelector("#output");
let active = 0, confirmed = "", selected = false, lastKeys = "";
examples.forEach(([keys], i) => select.add(new Option(keys, i)));
function options() {
  const entry = examples.find(([keys]) => keys.toLowerCase() === input.value.toLowerCase());
  return entry ? [...new Set([...entry[1], input.value])] : input.value ? [input.value] : [];
}
function render() {
  choices.replaceChildren();
  if (selected) return;
  options().forEach((word, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = (i + 1) + "  " + word;
    b.className = i === active ? "active" : "";
    b.addEventListener("click", () => { active = i; accept(); });
    choices.append(b);
  });
}
function accept() {
  const word = options()[active];
  if (!word || selected) return;
  confirmed = word; lastKeys = input.value; selected = true;
  output.textContent = word; render();
}
function recover() {
  if (!selected) return;
  input.value = lastKeys; selected = false; active = 0; render(); input.focus();
}
function reset() {
  input.value = examples[Number(select.value)][0];
  active = 0; selected = false; confirmed = ""; lastKeys = "";
  output.textContent = ""; render();
}
select.addEventListener("change", reset);
document.querySelector("#reset").addEventListener("click", reset);
document.querySelector("#accept").addEventListener("click", accept);
document.querySelector("#recover").addEventListener("click", recover);
input.addEventListener("input", () => { selected = false; active = 0; render(); });
document.addEventListener("keydown", e => {
  if (e.shiftKey && e.code === "Space" && selected && (e.target === input || e.target.closest(".demo-card"))) {
    e.preventDefault(); recover(); return;
  }
  if (e.target !== input || selected) return;
  if (e.code === "Space" || e.key === "Enter") { e.preventDefault(); accept(); }
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault(); const n = options().length;
    if (n) active = (active + (e.key === "ArrowDown" ? 1 : n - 1)) % n;
    render();
  }
});
reset();
