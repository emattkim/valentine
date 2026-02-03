// ✅ Customize here (or use URL params: ?to=HerName&from=YourName)
const CONFIG = {
  toName: "my love",
  fromName: "me",
  askLine: "I have something sweet to ask you 💜",
  yesTitle: "Yay! You said yes!",
  yesText: "I can’t wait to celebrate with you ✨",
  subtitle: "made with love",
  noMessages: [
    "No 🙈",
    "Are you sure? 😳",
    "Really really sure? 🥺",
    "Think again… 😅",
    "Don’t do me like that 😭",
    "Okay… last chance 😤",
    "You can’t escape 😈"
  ],
  yesBoostPerNo: 0.08, // 8% bigger each dodge
};

const $ = (sel) => document.querySelector(sel);

const screenQ = $("#screen-question");
const screenY = $("#screen-yes");
const yesBtn = $("#yesBtn");
const noBtn = $("#noBtn");
const btnRow = $("#btnRow");
const hint = $("#hint");
const subtitle = $("#subtitle");
const yesTitle = $("#yesTitle");
const yesText = $("#yesText");
const confetti = $("#confetti");
const copyBtn = $("#copyBtn");
const restartBtn = $("#restartBtn");

let noCount = 0;
let yesScale = 1;

// --- Helpers
function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }

function parseParams(){
  const p = new URLSearchParams(location.search);
  // allow: ?to=Name&from=Name&msg=CustomMessage
  const to = p.get("to");
  const from = p.get("from");
  const msg = p.get("msg");
  const title = p.get("title");

  if (to) CONFIG.toName = to;
  if (from) CONFIG.fromName = from;
  if (msg) CONFIG.yesText = msg;
  if (title) CONFIG.yesTitle = title;
}

function setText(){
  subtitle.textContent = CONFIG.subtitle;
  hint.textContent = CONFIG.askLine.replaceAll("{to}", CONFIG.toName).replaceAll("{from}", CONFIG.fromName);
  yesTitle.textContent = CONFIG.yesTitle.replaceAll("{to}", CONFIG.toName).replaceAll("{from}", CONFIG.fromName);
  yesText.textContent = CONFIG.yesText.replaceAll("{to}", CONFIG.toName).replaceAll("{from}", CONFIG.fromName);
}

function moveNoButton(){
  // Move within btnRow area
  const bounds = btnRow.getBoundingClientRect();
  const btn = noBtn.getBoundingClientRect();

  const padding = 8;
  const maxX = bounds.width - btn.width - padding;
  const maxY = bounds.height - btn.height - padding;

  // If container is too small, just jitter
  const x = Math.random() * clamp(maxX, 0, maxX) + padding/2;
  const y = Math.random() * clamp(maxY, 0, maxY) + padding/2;

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

function bumpYes(){
  yesScale = 1 + (CONFIG.yesBoostPerNo * noCount);
  yesBtn.style.transform = `scale(${yesScale})`;
}

function setNoLabel(){
  const label = CONFIG.noMessages[Math.min(noCount, CONFIG.noMessages.length - 1)];
  noBtn.textContent = label;
}

function popHearts(amount = 28){
  const hearts = ["💗","💖","💘","💝","💞","💕","💜","💟"];
  const w = window.innerWidth;
  const h = window.innerHeight;

  for (let i = 0; i < amount; i++){
    const s = document.createElement("span");
    s.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    const x = Math.random() * w;
    const y = h + Math.random() * 80;

    const dx = (Math.random() - 0.5) * 420;
    const dy = -(260 + Math.random() * 520);
    const rot = `${(Math.random() - 0.5) * 360}deg`;

    s.style.setProperty("--x", `${x}px`);
    s.style.setProperty("--y", `${y}px`);
    s.style.setProperty("--dx", `${dx}px`);
    s.style.setProperty("--dy", `${dy}px`);
    s.style.setProperty("--rot", rot);

    confetti.appendChild(s);
    setTimeout(() => s.remove(), 1600);
  }
}

function tinyPopSound(){
  // Optional: tiny "pop" using WebAudio (no external files).
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = 520;
    g.gain.value = 0.0001;

    o.connect(g); g.connect(ctx.destination);
    o.start();

    const now = ctx.currentTime;
    g.gain.exponentialRampToValueAtTime(0.15, now + 0.02);
    o.frequency.exponentialRampToValueAtTime(920, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    o.stop(now + 0.14);
    setTimeout(() => ctx.close(), 200);
  }catch(e){}
}

function showYesScreen(){
  screenQ.classList.remove("screen--active");
  screenY.classList.add("screen--active");
  popHearts(40);
  tinyPopSound();
}

function reset(){
  noCount = 0;
  yesScale = 1;
  yesBtn.style.transform = "";
  noBtn.style.position = "";
  noBtn.style.left = "";
  noBtn.style.top = "";
  noBtn.textContent = "No 🙈";

  screenY.classList.remove("screen--active");
  screenQ.classList.add("screen--active");
}

// --- Events
function dodgeNo(){
  noCount++;
  setNoLabel();
  bumpYes();
  moveNoButton();
}

yesBtn.addEventListener("click", () => {
  showYesScreen();
});

// Desktop: dodge when pointer gets close
noBtn.addEventListener("pointerenter", (e) => {
  // If user is navigating via keyboard, don't dodge
  if (e.pointerType === "mouse" || e.pointerType === "pen") dodgeNo();
});

// Mobile: dodge on touch / click
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  dodgeNo();
});

copyBtn.addEventListener("click", async () => {
  const url = new URL(location.href);
  url.searchParams.set("to", CONFIG.toName);
  url.searchParams.set("from", CONFIG.fromName);
  url.searchParams.set("msg", CONFIG.yesText);
  url.searchParams.set("title", CONFIG.yesTitle);

  try{
    await navigator.clipboard.writeText(url.toString());
    copyBtn.textContent = "Copied! ✅";
    setTimeout(() => (copyBtn.textContent = "Copy this link 🔗"), 1400);
  }catch{
    // fallback: prompt
    window.prompt("Copy this link:", url.toString());
  }
});

restartBtn.addEventListener("click", () => {
  reset();
});

// Initial setup
parseParams();
setText();
setNoLabel();

// Keep no button within bounds on resize if it was moved
window.addEventListener("resize", () => {
  if (noBtn.style.position === "absolute") moveNoButton();
});
