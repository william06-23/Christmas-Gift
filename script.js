const starsRoot = document.getElementById("stars");
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");
const rig = document.getElementById("rig");
const kidsRoot = document.getElementById("kids");
const losePopup = document.getElementById("lose-popup");
const startScreen = document.getElementById("start-screen");
const startButton = document.getElementById("start-button");
const howtoButton = document.getElementById("howto-button");
const howtoPanel = document.getElementById("howto-panel");
const howtoClose = document.getElementById("howto-close");
const tryAgainButton = document.getElementById("try-again-button");
const homeScene = document.getElementById("home-scene");
const cops = document.getElementById("cops");
const santaHead = document.getElementById("santa-head");
const santaFace = document.getElementById("santa-face");
const santaOath = document.getElementById("santa-oath");
const hitScreams = document.getElementById("hit-screams");
let screamFollow = 0;
const arrestSanta = document.getElementById("arrest-santa");
let lookedBack = false;
let loseKey = "lose";
const droppedGifts = [];
let wasteTimer = 0;
const winPopup = document.getElementById("win-popup");
const playAgainButton = document.getElementById("play-again-button");
const languageSelect = document.getElementById("language-select");

const translations = {
  en: {
    title: "Merry Christmas",
    lineupAlt: "Santa holding car keys, with a reindeer bodyguard on each side",
    driveAlt: "Santa driving a Ferrari with two reindeer bodyguards in the back seat",
    houseAlt: "A large Christmas house",
    startCopy: "Help Santa Claus Get Home Before Mrs Claus Yells At Him And Beats Him With A Stick",
    start: "Start",
    howto: "How to play",
    language: "Language",
    howtoMove: "Move up and down with arrow keys or W and S",
    howtoGift: "Press space to throw a gift",
    close: "Close",
    oath: "Oh shit",
    screamSanta: "GAAH!",
    screamDeer: "GAAH!",
    waste: "Don't waste my gifts!",
    lose: "You just ran over a kid.",
    flipped: "Oh no! The car ran over the gift and flipped over",
    tryAgain: "Try again",
    mrsYell: "Why are you home so late?!",
    win: "Congratulations! You did it!",
    playAgain: "Play again",
    hate: "I hate Santa",
    unreal: "Santa isn't real",
    gift: "Where's my gift?",
    forgot: "Santa forgot me",
    present: "No present?",
  },
  zh: {
    title: "圣诞快乐",
    lineupAlt: "圣诞老人拿着车钥匙，两边各站着一只驯鹿保镖",
    driveAlt: "圣诞老人开着法拉利，后座坐着两只驯鹿保镖",
    houseAlt: "一座很大的圣诞房子",
    startCopy: "帮助圣诞老人在圣诞奶奶对他大喊并用棍子打他之前回到家",
    start: "开始",
    howto: "怎么玩",
    language: "语言",
    howtoMove: "用方向键或 W 和 S 上下移动",
    howtoGift: "按空格键扔礼物",
    close: "关闭",
    oath: "糟了",
    screamSanta: "啊啊！",
    screamDeer: "啊啊！",
    waste: "别浪费我的礼物！",
    lose: "你刚刚撞倒了一个孩子。",
    flipped: "糟了！车子压到礼物翻倒了",
    tryAgain: "再试一次",
    mrsYell: "你怎么这么晚才回家？！",
    win: "恭喜！你成功了！",
    playAgain: "再玩一次",
    hate: "我讨厌圣诞老人",
    unreal: "圣诞老人不是真的",
    gift: "我的礼物呢？",
    forgot: "圣诞老人忘了我",
    present: "没有礼物？",
  },
  yue: {
    title: "聖誕快樂",
    lineupAlt: "聖誕老人攞住車匙，兩邊各企住一隻馴鹿保鏢",
    driveAlt: "聖誕老人揸住法拉利，後座坐住兩隻馴鹿保鏢",
    houseAlt: "一座好大嘅聖誕屋",
    startCopy: "幫聖誕老人喺聖誕奶奶鬧佢同用條棍打佢之前返到屋企",
    start: "開始",
    howto: "點樣玩",
    language: "語言",
    howtoMove: "用方向掣或者 W 同 S 上下移動",
    howtoGift: "撳空白鍵掟禮物",
    close: "關閉",
    oath: "弊傢伙",
    screamSanta: "呀啊！",
    screamDeer: "呀啊！",
    waste: "唔好嘥我啲禮物！",
    lose: "你頭先撞倒一個小朋友。",
    flipped: "弊傢伙！架車輾過禮物反轉咗",
    tryAgain: "再試一次",
    mrsYell: "你做咩咁夜先返屋企？！",
    win: "恭喜！你做到喇！",
    playAgain: "再玩過",
    hate: "我憎聖誕老人",
    unreal: "聖誕老人唔係真嘅",
    gift: "我份禮物呢？",
    forgot: "聖誕老人唔記得我",
    present: "冇禮物？",
  },
};

const kidPhraseKeys = ["hate", "unreal", "gift", "forgot", "present"];
let language = "en";

function t(key) {
  return translations[language][key];
}

function applyLanguage(next) {
  language = translations[next] ? next : "en";
  document.documentElement.lang = language === "zh" ? "zh-CN" : language === "yue" ? "zh-HK" : "en";
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll(".kid-shout").forEach((shout) => {
    if (shout.dataset.phrase) shout.textContent = t(shout.dataset.phrase);
  });
  const loseMessage = document.getElementById("lose-message");
  if (loseMessage) loseMessage.textContent = t(loseKey);
  languageSelect.value = language;
}

const lanes = [0.34, 0.52, 0.7];
const coatColors = ["#2f6fb5", "#c44b7a", "#2f8a5b", "#d17a2d", "#6b4ea3"];
const kids = [[], [], []];
const runners = new Map();

let lane = 1;
let throwing = false;
let lost = false;
let playing = false;
let crashing = false;
let crashTimer = 0;
let crashTimers = [];
let spawnTimer = 0;
let firstSpawnTimer = 0;
let lastTick = performance.now();
let roundStarted = 0;
let homeTimers = [];
let finishing = false;

function roundElapsed() {
  return Math.max(0, (performance.now() - roundStarted) / 1000);
}

function speedStep() {
  return Math.floor(roundElapsed() / 10);
}

function kidSpeed() {
  return 9.4 + speedStep() * 2.8;
}

function maxKidsPerLane() {
  return Math.min(6, 1 + speedStep());
}

function laneKids(laneIndex) {
  return kids[laneIndex];
}

function nearestCryingKid(laneIndex) {
  return laneKids(laneIndex)
    .filter((kid) => kid.classList.contains("crying") && !kid.classList.contains("leaving") && !kid.classList.contains("runover") && !kid.classList.contains("missed"))
    .sort((a, b) => parseFloat(a.style.left) - parseFloat(b.style.left))[0] || null;
}

function canSpawn(laneIndex, count = 1) {
  const active = laneKids(laneIndex).filter((kid) => !kid.classList.contains("leaving"));
  if (active.length + count > maxKidsPerLane()) return false;
  if (!active.length) return true;
  const rightmost = Math.max(...active.map((kid) => runners.get(kid)?.x ?? 0));
  return rightmost < 84;
}

function kidSpacing() {
  const width = window.matchMedia("(max-width: 720px)").matches ? 32 : 40;
  return ((width + 10) / window.innerWidth) * 100;
}

function spawnCount() {
  const roll = Math.random();
  const elapsed = roundElapsed();
  if (elapsed >= 60) {
    if (roll < 0.2) return 3;
    if (roll < 0.5) return 2;
    return 1;
  }
  if (elapsed >= 30 && roll < 0.3) return 2;
  return 1;
}

function setLane(nextLane) {
  if (!playing || lost) return;
  lane = Math.max(0, Math.min(lanes.length - 1, nextLane));
  rig.style.top = `${lanes[lane] * 100}%`;
}

function kidMarkup(mood, coat) {
  const face = mood === "happy"
    ? `
      <path d="M24 26 Q30 20 36 26" fill="none" stroke="#2a1a12" stroke-width="2.2" stroke-linecap="round" />
      <path d="M36 26 Q42 20 48 26" fill="none" stroke="#2a1a12" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="24" cy="33" r="2.6" fill="#e39a96" />
      <circle cx="48" cy="33" r="2.6" fill="#e39a96" />
      <path d="M25 36 Q36 50 47 36" fill="none" stroke="#8a4b3a" stroke-width="3.2" stroke-linecap="round" />
    `
    : `
      <path d="M23 25 Q29 19 34 23" fill="none" stroke="#5a3418" stroke-width="2" stroke-linecap="round" />
      <path d="M49 25 Q43 19 38 23" fill="none" stroke="#5a3418" stroke-width="2" stroke-linecap="round" />
      <path d="M26 27 Q30 31 34 27" fill="none" stroke="#2a1a12" stroke-width="2" stroke-linecap="round" />
      <path d="M38 27 Q42 31 46 27" fill="none" stroke="#2a1a12" stroke-width="2" stroke-linecap="round" />
      <path d="M27 45 Q36 37 45 45" fill="none" stroke="#8a4b3a" stroke-width="2.6" stroke-linecap="round" />
    `;
  const tears = mood === "crying"
    ? '<path class="tear tear-left" d="M27 29 C24 38 24 46 27 52" fill="none" stroke="#8fd4ff" stroke-width="3.2" stroke-linecap="round" /><path class="tear tear-right" d="M45 29 C48 38 48 46 45 52" fill="none" stroke="#8fd4ff" stroke-width="3.2" stroke-linecap="round" /><circle class="tear tear-drop" cx="27" cy="54" r="3.1" fill="#8fd4ff" /><circle class="tear tear-drop delay" cx="45" cy="54" r="3.1" fill="#8fd4ff" />'
    : "";
  const gift = mood === "happy"
    ? '<rect x="48" y="58" width="16" height="14" rx="2" fill="#f0c14b" /><rect x="54.5" y="58" width="3" height="14" fill="#c41e3a" /><rect x="48" y="63.5" width="16" height="3" fill="#c41e3a" />'
    : "";

  return `
    <svg viewBox="0 0 72 96" aria-hidden="true">
      <g class="kid-body">
        <ellipse cx="36" cy="90" rx="16" ry="4" fill="rgba(0,0,0,0.22)" />
        <g class="leg leg-left"><rect x="24" y="70" width="8" height="16" rx="3" fill="#2a3344" /></g>
        <g class="leg leg-right"><rect x="40" y="70" width="8" height="16" rx="3" fill="#2a3344" /></g>
        <path d="M18 52 C18 40 26 34 36 34 C46 34 54 40 54 52 L52 72 L20 72 Z" fill="${coat}" />
        <ellipse class="neck-stump" cx="36" cy="36" rx="7" ry="4" fill="#8e1d2c" />
        ${gift}
      </g>
      <g class="kid-head">
        <circle cx="36" cy="24" r="14" fill="#f3d2b3" />
        <path d="M22 20 C24 8 48 8 50 20 C46 14 26 14 22 20 Z" fill="#5a3418" />
        ${face}
        ${tears}
      </g>
    </svg>
  `;
}

function randomCoat() {
  return coatColors[Math.floor(Math.random() * coatColors.length)];
}

function placeKid(laneIndex, x) {
  const kid = document.createElement("div");
  const coat = randomCoat();
  kid.className = "kid crying running";
  kid.dataset.lane = String(laneIndex);
  kid.dataset.coat = coat;
  kid.innerHTML = kidMarkup("crying", coat);
  kid.style.top = `${lanes[laneIndex] * 100}%`;
  kid.style.left = `${x}%`;
  kidsRoot.appendChild(kid);
  kids[laneIndex].push(kid);
  runners.set(kid, { x, lane: laneIndex });
}

function spawnKid(laneIndex, x = 112) {
  if (!playing || lost || !canSpawn(laneIndex)) return;
  placeKid(laneIndex, x);
}

function spawnGroup(laneIndex) {
  let count = spawnCount();
  while (count > 1 && !canSpawn(laneIndex, count)) count -= 1;
  if (!playing || lost || !canSpawn(laneIndex, count)) return;
  const gap = kidSpacing();
  for (let index = 0; index < count; index += 1) {
    placeKid(laneIndex, 112 + index * gap);
  }
}

function scheduleSpawn() {
  if (!playing || lost) return;
  const delay = Math.max(420, 2200 + Math.random() * 900 - speedStep() * 280);
  window.clearTimeout(spawnTimer);
  spawnTimer = window.setTimeout(() => {
    if (!playing || lost) return;
    const open = [0, 1, 2].filter((index) => canSpawn(index));
    if (open.length) {
      spawnGroup(open[Math.floor(Math.random() * open.length)]);
    }
    scheduleSpawn();
  }, delay);
}

function clearDroppedGifts() {
  droppedGifts.splice(0).forEach((gift) => gift.el.remove());
  document.querySelectorAll(".gift").forEach((gift) => gift.remove());
  document.querySelectorAll(".blood-pour").forEach((blood) => blood.remove());
  document.querySelectorAll(".wreck-smoke").forEach((smoke) => smoke.remove());
}

function clearKids() {
  [...kidsRoot.children].forEach((kid) => kid.remove());
  document.querySelectorAll(".blood-splotch").forEach((blot) => blot.remove());
  clearDroppedGifts();
  runners.clear();
  kids[0] = [];
  kids[1] = [];
  kids[2] = [];
}

function clearHomeTimers() {
  homeTimers.forEach((timer) => window.clearTimeout(timer));
  homeTimers = [];
}

function resetHomeScene() {
  clearHomeTimers();
  finishing = false;
  document.body.classList.remove("home", "exited", "chase", "circling");
  homeScene.hidden = true;
  homeScene.setAttribute("aria-hidden", "true");
  winPopup.hidden = true;
  winPopup.setAttribute("aria-hidden", "true");
}

function arriveHome() {
  if (finishing || lost) return;
  finishing = true;
  playing = false;
  throwing = false;
  window.clearTimeout(spawnTimer);
  window.clearTimeout(firstSpawnTimer);
  resetArrestScene();
  clearKids();
  startScreen.hidden = true;
  startScreen.setAttribute("aria-hidden", "true");
  howtoPanel.hidden = true;
  howtoPanel.setAttribute("aria-hidden", "true");
  losePopup.hidden = true;
  losePopup.setAttribute("aria-hidden", "true");
  winPopup.hidden = true;
  winPopup.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lost", "exited", "chase", "circling");
  document.body.classList.add("home");
  homeScene.hidden = false;
  homeScene.setAttribute("aria-hidden", "false");
  rig.style.top = "62%";

  homeTimers.push(window.setTimeout(() => {
    document.body.classList.add("exited");
  }, 4600));
  homeTimers.push(window.setTimeout(() => {
    document.body.classList.add("chase");
  }, 6400));
  homeTimers.push(window.setTimeout(() => {
    document.body.classList.add("circling");
  }, 10000));
  homeTimers.push(window.setTimeout(() => {
    winPopup.hidden = false;
    winPopup.setAttribute("aria-hidden", "false");
    playAgainButton.focus();
  }, 16400));
}

function clearCrashTimers() {
  crashTimers.forEach((timer) => window.clearTimeout(timer));
  crashTimers = [];
  window.clearTimeout(crashTimer);
}

let faceTurnTimer = 0;

function setFaceLeft(on, instant = false) {
  if (!santaFace) return;
  const facingLeft = santaFace.hasAttribute("transform");
  const apply = () => {
    if (on) santaFace.setAttribute("transform", "translate(238 102) scale(-1 1) translate(-238 -102)");
    else santaFace.removeAttribute("transform");
    santaFace.classList.remove("turning");
  };
  if (instant) {
    window.clearTimeout(faceTurnTimer);
    apply();
    return;
  }
  if (facingLeft === on && !santaFace.classList.contains("turning")) return;
  window.clearTimeout(faceTurnTimer);
  santaFace.classList.add("turning");
  faceTurnTimer = window.setTimeout(apply, 160);
}

function setLookBack(on) {
  document.body.classList.toggle("look-back", on);
  if (on) {
    lookedBack = true;
    setFaceLeft(true);
  } else {
    setFaceLeft(false);
  }
}

function setSantaOath(on, key = "oath") {
  if (!santaOath) return;
  santaOath.dataset.i18n = key;
  santaOath.textContent = t(key);
  santaOath.hidden = !on;
}

function placeHitScreams() {
  if (!hitScreams) return;
  const speakers = [
    ["rear", document.querySelector(".guard-rear .guard-head"), -28, -2],
    ["front", document.querySelector(".guard-front .guard-head"), -2, -40],
    ["santa", document.getElementById("santa-head"), 34, -4],
  ];
  speakers.forEach(([key, node, dx, dy]) => {
    const bubble = hitScreams.querySelector(`[data-scream="${key}"]`);
    if (!bubble || !node) return;
    const box = node.getBoundingClientRect();
    bubble.style.left = `${box.left + box.width / 2 + dx}px`;
    bubble.style.top = `${box.top + dy}px`;
  });
}

function followHitScreams() {
  placeHitScreams();
  screamFollow = window.requestAnimationFrame(followHitScreams);
}

function setHitScreams(on) {
  if (!hitScreams) return;
  hitScreams.hidden = !on;
  hitScreams.setAttribute("aria-hidden", on ? "false" : "true");
  window.cancelAnimationFrame(screamFollow);
  screamFollow = 0;
  if (!on) return;
  hitScreams.querySelectorAll("[data-i18n]").forEach((bubble) => {
    bubble.textContent = t(bubble.dataset.i18n);
  });
  followHitScreams();
}

function resetArrestScene() {
  clearCrashTimers();
  document.body.classList.remove("crash", "look-back", "cops-arrive", "arrested");
  cops.hidden = true;
  cops.setAttribute("aria-hidden", "true");
  lookedBack = false;
  document.body.classList.remove("look-back");
  setFaceLeft(false, true);
  setSantaOath(false);
  setHitScreams(false);
  if (arrestSanta) {
    arrestSanta.hidden = true;
    arrestSanta.setAttribute("aria-hidden", "true");
  }
  if (santaHead) santaHead.removeAttribute("transform");
}

function beginRound() {
  playing = true;
  lost = false;
  crashing = false;
  throwing = false;
  roundStarted = performance.now();
  resetArrestScene();
  resetHomeScene();
  document.body.classList.remove("lost", "flip", "wrecked", "throwing");
  clearWreck();
  loseKey = "lose";
  window.clearTimeout(wasteTimer);
  startScreen.hidden = true;
  startScreen.setAttribute("aria-hidden", "true");
  howtoPanel.hidden = true;
  howtoPanel.setAttribute("aria-hidden", "true");
  losePopup.hidden = true;
  losePopup.setAttribute("aria-hidden", "true");
  clearKids();
  setLane(1);
  scheduleSpawn();
  window.clearTimeout(firstSpawnTimer);
  firstSpawnTimer = window.setTimeout(() => spawnKid(Math.floor(Math.random() * 3)), 400);
}

function removeKid(kid) {
  const laneIndex = Number(kid.dataset.lane);
  kid.remove();
  runners.delete(kid);
  kids[laneIndex] = kids[laneIndex].filter((item) => item !== kid);
}

function makeHappy(kid) {
  kid.classList.remove("crying", "running");
  kid.classList.add("happy");
  kid.innerHTML = kidMarkup("happy", kid.dataset.coat);
}

function sendKidAway(kid) {
  if (!kid) return;
  kid.classList.add("running", "leaving");
  const state = runners.get(kid);
  if (state) state.leaving = true;
}

function atCarTip(kid) {
  const car = rig.getBoundingClientRect();
  const box = kid.getBoundingClientRect();
  const front = car.left + car.width * (416 / 500);
  const kidX = box.left + box.width / 2;
  return kidX <= front;
}

function missKid(kid) {
  if (kid.classList.contains("missed") || kid.classList.contains("happy") || kid.classList.contains("runover")) return;
  kid.classList.add("missed");
  const state = runners.get(kid);
  if (state) state.missed = true;

  const head = kid.querySelector(".kid-head");
  if (head) {
    head.insertAdjacentHTML("beforeend", '<circle class="tear tear-drop extra" cx="22" cy="48" r="2.7" fill="#8fd4ff" /><circle class="tear tear-drop extra delay" cx="50" cy="50" r="2.5" fill="#8fd4ff" /><path class="tear tear-left" d="M22 30 C18 42 18 52 22 60" fill="none" stroke="#8fd4ff" stroke-width="3" stroke-linecap="round" /><path class="tear tear-right" d="M50 30 C54 42 54 52 50 60" fill="none" stroke="#8fd4ff" stroke-width="3" stroke-linecap="round" />');
  }

  const shout = document.createElement("div");
  shout.className = "kid-shout";
  const phrase = kidPhraseKeys[Math.floor(Math.random() * kidPhraseKeys.length)];
  shout.dataset.phrase = phrase;
  shout.textContent = t(phrase);
  kid.appendChild(shout);
}

function hitsSanta(kid) {
  if (Number(kid.dataset.lane) !== lane) return false;
  if (kid.classList.contains("happy") || kid.classList.contains("leaving") || kid.classList.contains("missed")) return false;
  const car = rig.getBoundingClientRect();
  const box = kid.getBoundingClientRect();
  const front = car.left + car.width * (416 / 500);
  const rear = car.left + car.width * (28 / 500);
  const roof = car.top + car.height * (88 / 250);
  const wheels = car.top + car.height * (228 / 250);
  return box.left < front && box.right > rear && box.top < wheels && box.bottom > roof;
}

function showBlood(kid) {
  const box = kid.getBoundingClientRect();
  const blot = document.createElement("div");
  blot.className = "blood-splotch";
  blot.innerHTML = `
    <svg viewBox="0 0 90 54" aria-hidden="true">
      <ellipse cx="44" cy="30" rx="34" ry="16" fill="#8e1020" />
      <ellipse cx="28" cy="28" rx="16" ry="12" fill="#b01628" />
      <ellipse cx="60" cy="32" rx="18" ry="13" fill="#9d1224" />
      <circle cx="18" cy="22" r="6" fill="#b01628" />
      <circle cx="72" cy="24" r="5" fill="#8e1020" />
      <circle cx="50" cy="42" r="4.5" fill="#b01628" />
      <circle cx="34" cy="40" r="3.4" fill="#7a0d1b" />
    </svg>
  `;
  blot.style.left = `${box.left + box.width * 0.45}px`;
  blot.style.top = `${box.bottom - 8}px`;
  document.body.appendChild(blot);
}

function keepRunoverBody(kid) {
  const car = rig.getBoundingClientRect();
  const x = ((car.right + 18) / window.innerWidth) * 100;
  kid.style.left = `${x}%`;
  const state = runners.get(kid);
  if (state) state.x = x;
}

function runOver(kid) {
  if (crashing || lost) return;
  crashing = true;
  playing = false;
  window.clearTimeout(spawnTimer);
  window.clearTimeout(firstSpawnTimer);
  kid.classList.remove("running", "crying");
  kid.classList.add("runover");
  keepRunoverBody(kid);
  showBlood(kid);
  document.body.classList.add("crash");
  setSantaOath(true);
  cops.style.top = rig.style.top || "52%";
  if (arrestSanta) arrestSanta.style.top = "0px";
  clearCrashTimers();
  crashTimers.push(window.setTimeout(() => {
    setLookBack(true);
  }, 1800));
  crashTimers.push(window.setTimeout(() => {
    setLookBack(false);
  }, 3400));
  crashTimers.push(window.setTimeout(() => {
    cops.hidden = false;
    cops.setAttribute("aria-hidden", "false");
    void cops.offsetWidth;
    window.requestAnimationFrame(() => {
      document.body.classList.add("cops-arrive");
    });
  }, 4400));
  crashTimers.push(window.setTimeout(() => {
    document.body.classList.add("arrested");
    setSantaOath(false);
    if (arrestSanta) {
      arrestSanta.hidden = false;
      arrestSanta.setAttribute("aria-hidden", "false");
    }
  }, 6000));
  crashTimers.push(window.setTimeout(() => {
    crashing = false;
    setSantaOath(false);
    lose();
  }, 9000));
}

function lose(key = "lose") {
  if (lost) return;
  loseKey = key;
  lost = true;
  playing = false;
  window.clearTimeout(spawnTimer);
  window.clearTimeout(firstSpawnTimer);
  const loseMessage = document.getElementById("lose-message");
  if (loseMessage) loseMessage.textContent = t(loseKey);
  document.body.classList.add("lost");
  losePopup.hidden = false;
  losePopup.setAttribute("aria-hidden", "false");
  tryAgainButton.focus();
}

function updateKids(dt) {
  if (!playing || lost) return;

  runners.forEach((state, kid) => {
    if (state.leaving) {
      state.x += 28 * dt;
      kid.style.left = `${state.x}%`;
      if (state.x > 118) removeKid(kid);
      return;
    }

    if (hitsSanta(kid)) {
      runOver(kid);
      return;
    }

    if (!state.missed && kid.classList.contains("crying") && atCarTip(kid)) {
      missKid(kid);
    }

    const speed = state.missed ? Math.min(38, kidSpeed() * 1.9 + 4) : kidSpeed();
    state.x -= speed * dt;
    kid.style.left = `${state.x}%`;
    kid.style.setProperty("--step", `${Math.max(0.12, 0.38 * (8.5 / speed))}s`);

    if (state.x < -12) removeKid(kid);
  });
}

function tick(now) {
  const dt = Math.min(0.05, (now - lastTick) / 1000);
  lastTick = now;
  if (playing && !lost && !finishing && roundElapsed() >= 75) {
    arriveHome();
  }
  updateKids(dt);
  updateDroppedGifts(dt);
  requestAnimationFrame(tick);
}

function giftMarkup() {
  return `
    <svg viewBox="0 0 28 24" aria-hidden="true">
      <rect x="2" y="6" width="24" height="16" rx="2" fill="#f0c14b" />
      <rect x="12" y="6" width="4" height="16" fill="#c41e3a" />
      <rect x="2" y="12" width="24" height="4" fill="#c41e3a" />
      <path d="M14 6 C10 0 4 2 8 6 C12 4 14 6 14 6 C14 6 16 4 20 6 C24 2 18 0 14 6 Z" fill="#c41e3a" />
    </svg>
  `;
}

function playThrow() {
  document.body.classList.remove("throwing");
  void document.body.offsetWidth;
  document.body.classList.add("throwing");
  window.clearTimeout(playThrow.timer);
  playThrow.timer = window.setTimeout(() => {
    document.body.classList.remove("throwing");
  }, 340);
}

function throwGift() {
  if (!playing || lost) return;

  const kid = nearestCryingKid(lane);
  if (throwing) return;
  if (!kid) {
    throwWastedGift();
    return;
  }

  throwing = true;
  playThrow();
  const targetLane = lane;
  const gift = document.createElement("div");
  gift.className = "gift";
  gift.innerHTML = giftMarkup();
  document.body.appendChild(gift);

  const start = rig.getBoundingClientRect();
  const fromX = start.right - 24;
  const fromY = start.top + start.height * 0.45;
  const started = performance.now();
  const duration = 420;

  function kidPace(target) {
    const state = runners.get(target);
    if (state && state.missed) return Math.min(38, kidSpeed() * 1.9 + 4);
    return kidSpeed();
  }

  function step(now) {
    const t = Math.min(1, (now - started) / duration);
    const box = kid.getBoundingClientRect();
    const remaining = Math.max(0, (duration / 1000) * (1 - t));
    const lead = (kidPace(kid) / 100) * window.innerWidth * remaining;
    const toX = box.left + box.width * 0.5 - lead;
    const toY = box.top + box.height * 0.55;
    const x = fromX + (toX - fromX) * t;
    const y = fromY + (toY - fromY) * t - Math.sin(t * Math.PI) * 70;
    gift.style.left = `${x}px`;
    gift.style.top = `${y}px`;
    if (t < 1) {
      requestAnimationFrame(step);
      return;
    }
    gift.remove();
    if (kids[targetLane].includes(kid)) {
      makeHappy(kid);
      window.setTimeout(() => {
        sendKidAway(kid);
        throwing = false;
      }, 480);
    } else {
      throwing = false;
    }
  }

  requestAnimationFrame(step);
}

function throwWastedGift() {
  throwing = true;
  playThrow();
  setSantaOath(true, "waste");
  window.clearTimeout(wasteTimer);
  wasteTimer = window.setTimeout(() => {
    if (!document.body.classList.contains("crash") && !document.body.classList.contains("flip")) setSantaOath(false);
  }, 1800);

  const targetLane = lane;
  const gift = document.createElement("div");
  gift.className = "gift";
  gift.innerHTML = giftMarkup();
  document.body.appendChild(gift);

  const start = rig.getBoundingClientRect();
  const fromX = start.right - 18;
  const fromY = start.top + start.height * 0.42;
  const toX = Math.min(window.innerWidth * 0.72, fromX + window.innerWidth * 0.28);
  const toY = window.innerHeight * lanes[targetLane] + 28;
  const started = performance.now();
  const duration = 450;

  function step(now) {
    const t = Math.min(1, (now - started) / duration);
    const x = fromX + (toX - fromX) * t;
    const y = fromY + (toY - fromY) * t - Math.sin(t * Math.PI) * 80;
    gift.style.left = `${x}px`;
    gift.style.top = `${y}px`;
    if (t < 1) {
      requestAnimationFrame(step);
      return;
    }
    gift.remove();
    if (playing && !lost) dropGift(targetLane, (toX / window.innerWidth) * 100);
    throwing = false;
  }

  requestAnimationFrame(step);
}

function dropGift(laneIndex, x) {
  const el = document.createElement("div");
  el.className = "gift dropped-gift";
  el.innerHTML = giftMarkup();
  el.style.left = `${x}%`;
  el.style.top = `${lanes[laneIndex] * 100 + 4}%`;
  document.body.appendChild(el);
  droppedGifts.push({ el, lane: laneIndex, x });
}

function hitsDroppedGift(gift) {
  if (gift.lane !== lane) return false;
  const car = rig.getBoundingClientRect();
  const box = gift.el.getBoundingClientRect();
  const front = car.left + car.width * (416 / 500);
  const rear = car.left + car.width * (28 / 500);
  return box.left < front && box.right > rear;
}

function updateDroppedGifts(dt) {
  if (!playing || lost) return;
  for (let i = droppedGifts.length - 1; i >= 0; i -= 1) {
    const gift = droppedGifts[i];
    gift.x -= Math.max(9, kidSpeed()) * dt;
    gift.el.style.left = `${gift.x}%`;
    if (hitsDroppedGift(gift)) {
      flipCar(gift);
      return;
    }
    if (gift.x < -8) {
      gift.el.remove();
      droppedGifts.splice(i, 1);
    }
  }
}

function squashSanta(on) {
  const santa = document.getElementById("santa");
  if (on) {
    santa.setAttribute("transform", "translate(0 -14) translate(240 150) scale(1.15 0.55) translate(-240 -150)");
  } else {
    santa.removeAttribute("transform");
  }
}

function squashGuards(on) {
  document.querySelectorAll(".guard").forEach((guard) => {
    if (!guard.dataset.baseTransform) guard.dataset.baseTransform = guard.getAttribute("transform") || "";
    if (on) {
      guard.setAttribute("transform", `${guard.dataset.baseTransform} translate(0 -8) translate(46 100) scale(1.12 0.78) translate(-46 -100)`);
    } else {
      guard.setAttribute("transform", guard.dataset.baseTransform);
    }
  });
}

function liftOccupants(on) {
  const svg = rig.querySelector("svg");
  const body = svg.querySelector(".ferrari-body");
  const santa = document.getElementById("santa");
  const guards = [...document.querySelectorAll(".guard")];
  if (on) {
    guards.forEach((guard) => svg.appendChild(guard));
    svg.appendChild(santa);
    return;
  }
  guards.forEach((guard) => svg.insertBefore(guard, body));
  svg.insertBefore(santa, body);
}

function cloneFallenHead(source) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.position = "absolute";
  svg.style.left = "-9999px";
  svg.style.top = "0";
  document.body.appendChild(svg);
  const clone = source.cloneNode(true);
  clone.removeAttribute("id");
  clone.classList.remove("santa-head", "guard-head");
  clone.querySelectorAll("use").forEach((use) => use.remove());
  clone.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
  clone.style.opacity = "1";
  svg.appendChild(clone);
  const box = clone.getBBox();
  const pad = 6;
  const view = {
    x: box.x - pad,
    y: box.y - pad,
    width: Math.max(box.width + pad * 2, 1),
    height: Math.max(box.height + pad * 2, 1),
  };
  svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.width} ${view.height}`);
  svg.style.position = "";
  svg.style.left = "";
  svg.style.top = "";
  svg.remove();
  return { svg, aspect: view.width / view.height };
}

function neckCenters() {
  return [
    document.querySelector(".guard-rear .neck-stump"),
    document.querySelector(".guard-front .neck-stump"),
    document.querySelector("#santa .neck-stump"),
  ].filter(Boolean).map((neck) => {
    const box = neck.getBoundingClientRect();
    return {
      x: box.left + box.width / 2,
      y: box.top + box.height / 2,
    };
  });
}

let fallenHeadLinks = [];
let headFollowFrame = 0;

function placeHeadsBesideBodies() {
  fallenHeadLinks.forEach((head) => {
    const body = head.body.getBoundingClientRect();
    const left = head.side === "left" ? body.left - head.width - 3 : body.right + 3;
    const top = body.top + body.height / 2 - head.height / 2;
    head.el.style.left = `${left}px`;
    head.el.style.top = `${top}px`;
  });
}

function followFallenHeads() {
  window.cancelAnimationFrame(headFollowFrame);
  const tick = () => {
    if (!document.body.classList.contains("flip") || !fallenHeadLinks.length) return;
    placeHeadsBesideBodies();
    headFollowFrame = window.requestAnimationFrame(tick);
  };
  tick();
}

function dropHeads() {
  document.querySelectorAll(".fallen-head").forEach((head) => head.remove());
  fallenHeadLinks = [];
  const heads = [
    { body: document.getElementById("santa"), art: document.getElementById("santa-head"), kind: "santa", side: "left", height: 40 },
    { body: document.querySelector(".guard-rear"), art: document.getElementById("guard-head"), kind: "deer", side: "right", height: 34 },
    { body: document.querySelector(".guard-front"), art: document.getElementById("guard-head"), kind: "deer", side: "left", height: 34 },
  ];
  heads.forEach((head) => {
    if (!head.body || !head.art) return;
    const drawn = cloneFallenHead(head.art);
    const width = head.height * drawn.aspect;
    const fallen = document.createElement("div");
    fallen.className = `fallen-head ${head.kind}`;
    fallen.appendChild(drawn.svg);
    fallen.style.width = `${width}px`;
    fallen.style.height = `${head.height}px`;
    document.body.appendChild(fallen);
    fallenHeadLinks.push({ ...head, el: fallen, width });
  });
  placeHeadsBesideBodies();
}

function clearWreck() {
  document.querySelectorAll(".wreck-smoke").forEach((smoke) => smoke.remove());
  document.querySelectorAll(".blood-pour").forEach((blood) => blood.remove());
  document.querySelectorAll(".fallen-head").forEach((head) => head.remove());
  window.cancelAnimationFrame(headFollowFrame);
  fallenHeadLinks = [];
  squashSanta(false);
  squashGuards(false);
  liftOccupants(false);
  rig.style.transformOrigin = "";
  rig.style.animation = "";
  rig.style.transition = "";
  rig.style.transform = "";
  rig.style.removeProperty("--flip-origin-x");
  rig.style.removeProperty("--flip-origin-y");
  setHitScreams(false);
}

function aimFlipAtGift(gift) {
  const car = rig.getBoundingClientRect();
  const box = gift.el.getBoundingClientRect();
  const x = ((box.left + box.width / 2) - car.left) / Math.max(car.width, 1) * 100;
  const y = ((box.top + box.height / 2) - car.top) / Math.max(car.height, 1) * 100;
  rig.style.setProperty("--flip-origin-x", `${Math.max(6, Math.min(94, x))}%`);
  rig.style.setProperty("--flip-origin-y", `${Math.max(48, Math.min(100, y))}%`);
}

function showBloodPour() {
  const necks = neckCenters();
  if (!necks.length) return;
  const left = Math.min(...necks.map((neck) => neck.x)) - 22;
  const right = Math.max(...necks.map((neck) => neck.x)) + 22;
  const top = necks.reduce((sum, neck) => sum + neck.y, 0) / necks.length;
  const pour = document.createElement("div");
  pour.className = "blood-pour";
  pour.innerHTML = "<span></span><span></span><span></span>";
  pour.style.left = `${left}px`;
  pour.style.top = `${top - 8}px`;
  pour.style.width = `${Math.max(64, right - left)}px`;
  document.body.appendChild(pour);
}

function showSmoke() {
  const car = rig.getBoundingClientRect();
  const smoke = document.createElement("div");
  smoke.className = "wreck-smoke";
  smoke.innerHTML = "<span></span><span></span><span></span><span></span>";
  smoke.style.left = `${car.left + car.width * 0.34}px`;
  smoke.style.top = `${car.top - 70}px`;
  document.body.appendChild(smoke);
}

function flipCar(gift) {
  if (crashing || lost) return;
  crashing = true;
  playing = false;
  throwing = false;
  window.clearTimeout(spawnTimer);
  window.clearTimeout(firstSpawnTimer);
  window.clearTimeout(wasteTimer);
  setSantaOath(false);
  clearWreck();
  aimFlipAtGift(gift);
  document.body.classList.add("flip");
  setHitScreams(true);
  crashTimers.push(window.setTimeout(() => {
    setHitScreams(false);
  }, 650));
  crashTimers.push(window.setTimeout(() => {
    document.body.classList.add("wrecked");
    setHitScreams(false);
    squashSanta(true);
    squashGuards(true);
    liftOccupants(true);
    showBloodPour();
    dropHeads();
    followFallenHeads();
    showSmoke();
  }, 1900));
  crashTimers.push(window.setTimeout(() => {
    crashing = false;
    lose("flipped");
  }, 4500));
}

function makeStars() {
  const count = window.innerWidth < 720 ? 90 : 170;
  starsRoot.innerHTML = "";
  for (let copy = 0; copy < 2; copy += 1) {
    for (let i = 0; i < count; i += 1) {
      const star = document.createElement("span");
      star.className = "star";
      star.style.left = `${copy * 50 + Math.random() * 50}%`;
      star.style.top = `${Math.random() * 78}%`;
      star.style.animationDelay = `${Math.random() * 3}s`;
      const size = Math.random() > 0.85 ? 3 : 2;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      starsRoot.appendChild(star);
    }
  }
}

const flakes = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function seedSnow() {
  flakes.length = 0;
  const count = window.innerWidth < 720 ? 80 : 150;
  for (let i = 0; i < count; i += 1) {
    flakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.6,
      s: 0.4 + Math.random() * 1.4,
      drift: 0.8 + Math.random() * 1.6,
      w: Math.random() * Math.PI * 2,
    });
  }
}

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  flakes.forEach((flake) => {
    flake.y += flake.s;
    flake.x -= flake.drift;
    flake.w += 0.02;
    flake.x += Math.sin(flake.w) * 0.3;
    if (flake.y > canvas.height + 4) {
      flake.y = -4;
      flake.x = Math.random() * canvas.width;
    }
    if (flake.x < -4) {
      flake.x = canvas.width + 4;
    }
    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(drawSnow);
}

makeStars();
resizeCanvas();
seedSnow();
rig.style.top = `${lanes[1] * 100}%`;
drawSnow();
requestAnimationFrame(tick);

applyLanguage("en");
languageSelect.addEventListener("change", () => {
  applyLanguage(languageSelect.value);
});

startButton.addEventListener("click", beginRound);
tryAgainButton.addEventListener("click", beginRound);
playAgainButton.addEventListener("click", beginRound);
howtoButton.addEventListener("click", () => {
  howtoPanel.hidden = false;
  howtoPanel.setAttribute("aria-hidden", "false");
  howtoClose.focus();
});
howtoClose.addEventListener("click", () => {
  howtoPanel.hidden = true;
  howtoPanel.setAttribute("aria-hidden", "true");
  howtoButton.focus();
});

window.addEventListener("resize", () => {
  makeStars();
  resizeCanvas();
  seedSnow();
  rig.style.top = `${lanes[lane] * 100}%`;
});

window.addEventListener("keydown", (event) => {
  const crashLocked = crashing || document.body.classList.contains("crash") || document.body.classList.contains("flip");
  if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
    event.preventDefault();
    if (crashLocked) return;
    setLane(lane - 1);
  }
  if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") {
    event.preventDefault();
    if (crashLocked) return;
    setLane(lane + 1);
  }
  if (event.key === " " || event.code === "Space") {
    event.preventDefault();
    if (crashLocked || lost || finishing) return;
    if (!playing) {
      if (!howtoPanel.hidden) return;
      beginRound();
      return;
    }
    throwGift();
  }
});

