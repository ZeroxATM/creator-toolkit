// =================== Creator Toolkit - Full app.js ===================

// ---------- Small helpers ----------
const $ = (id) => document.getElementById(id);

function toast(msg){
  const el = $("toast");
  if(!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window.__t);
  window.__t = setTimeout(()=> el.classList.add("hidden"), 1800);
}

async function copyText(text){
  try{
    await navigator.clipboard.writeText(text);
    toast("Copied ✅");
  }catch{
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    toast("Copied ✅");
  }
}

function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function clean(s){ return (s || "").trim(); }

// ---------- Tabs ----------
const tabs = Array.from(document.querySelectorAll(".tab"));
tabs.forEach(t => {
  t.addEventListener("click", () => {
    tabs.forEach(x => x.classList.remove("active"));
    t.classList.add("active");
    const tab = t.dataset.tab;
    ["caption","bio","hashtag","music"].forEach(k => {
      const panel = $("panel-"+k);
      if(panel) panel.classList.toggle("hidden", k !== tab);
    });
  });
});

// ---------- Caption generator (template-based) ----------
const CAPTIONS = {
  love: {
    sweet: [
      "তোমার হাসিটাই আমার আজকের শান্তি 🌙✨",
      "তোমার নামটাই মনে পড়লেই দিনটা সুন্দর হয়ে যায় 💚",
      "ভালোবাসা মানে—প্রতিদিন তোমাকে বেছে নেওয়া 🤍"
    ],
    bold: [
      "যদি তুমি পাশে থাকো, আমি হার মানি না 🔥",
      "তোমার চোখে আমি নিজের স্বপ্ন দেখি ✨",
      "ভালোবাসি—কারণ তুমি আলাদা 🌿"
    ],
    minimal: [
      "তুমি + আমি = শান্তি 🤍",
      "Only you.",
      "ভালোবাসা, সহজ।"
    ],
    deep: [
      "ভালোবাসা কোনো শব্দ না—এটা এক ধরনের দায়িত্ব 🌙",
      "তুমি থাকলে শূন্যতাও পূর্ণ লাগে ✨",
      "সব হারালেও, তোমাকে হারাতে চাই না 🤍"
    ]
  },
  islamic: {
    sweet: [
      "আল্লাহর উপর ভরসা—সবচেয়ে সুন্দর শক্তি 🤲✨",
      "যা হারিয়েছো, হয়তো সেটাই তোমার জন্য ভালো ছিল 🌙",
      "দোয়া করো—আল্লাহ কখনো নিরাশ করেন না 🤍"
    ],
    bold: [
      "সবচেয়ে বড় বিজয়—নিজেকে গুনাহ থেকে বাঁচানো 🔥",
      "সবর করো—আল্লাহর সাহায্য কাছে 🤲",
      "তাওবা করো—নতুনভাবে শুরু করো ✨"
    ],
    minimal: [
      "Alhamdulillah 🤍",
      "Sabr.",
      "Tawakkul."
    ],
    deep: [
      "কিছু দেরি মানেই না—আল্লাহ সময় ঠিকই জানেন 🌙",
      "আল্লাহ তোমাকে দেখছেন—তাই শক্ত থাকো 🤍",
      "দোয়া হলো হৃদয়ের সবচেয়ে নীরব আর্তি 🤲"
    ]
  },
  funny: {
    sweet: [
      "আমি serious মানুষ… শুধু তোমার সামনে না 😂",
      "তুমি হাসলে আমার wifi সিগনালও strong হয়ে যায় 😅",
      "আজকে mood: তোমাকে বিরক্ত করি 😄"
    ],
    bold: [
      "যে আমারে ignore করবে—সে ব্যস্ত থাকবে regret এ 😎",
      "তোমার জন্যই তো এত cute 😌",
      "হাই বললেই heart beat বেড়ে যায় 😆"
    ],
    minimal: [
      "Mood: 😄",
      "LOL.",
      "Abar? 😂"
    ],
    deep: [
      "হাসি দিয়ে লুকাই… ভেতরে কিন্তু snacks চাই 🥲",
      "কিছু মানুষ হাসায়—কিছু মানুষ হাসির কারণ 😄",
      "বাঁচতে হলে হাসতে হবে—চাইলে আমার সাথে 😅"
    ]
  },
  business: {
    sweet: [
      "Consistency is the real flex 💼✨",
      "আজ ছোট কাজ, কাল বড় ফল 📈",
      "Build in silence, let results talk 🔥"
    ],
    bold: [
      "No excuses. Just output. 💪",
      "Discipline > Motivation 🔥",
      "Dream big, execute bigger 📌"
    ],
    minimal: [
      "Work. Win.",
      "Focus.",
      "Build."
    ],
    deep: [
      "সাফল্য আসে—যখন তুমি বারবার দাঁড়াও 🧠",
      "আজ না হলে কাল—কিন্তু থামা যাবে না 📈",
      "চাপ মানেই তুমি grow করছো 💼"
    ]
  },
  travel: {
    sweet: [
      "নতুন জায়গা, নতুন আমি 🌿✨",
      "হাওয়ার সাথে ভেসে চলি—ভালো লাগে 🌬️",
      "যাত্রাটাই আসল গল্প 🗺️"
    ],
    bold: [
      "পথ লম্বা হোক—আমি থামি না 🧭",
      "Escape the ordinary 🌍",
      "আজ এখানে, কাল অন্যখানে 🔥"
    ],
    minimal: [
      "Wander.",
      "Go.",
      "Move."
    ],
    deep: [
      "ভ্রমণ শেখায়—কিছু জিনিস ছাড়তে হয় 🌙",
      "দূরে গেলে, নিজেকে চেনা সহজ হয় 🗺️",
      "আকাশ যত বড়, স্বপ্নও তত বড় ✨"
    ]
  }
};

function generateCaption(){
  const cat = $("capCategory")?.value || "love";
  const tone = $("capTone")?.value || "sweet";
  const topic = clean($("capTopic")?.value);

  const baseList = CAPTIONS[cat][tone] || [];
  let results = [];

  for(let i=0; i<20; i++){
    let base = pick(baseList);

    if(topic){
      const addons = [
        `— ${topic} vibe ✨`,
        `| ${topic} mood 💚`,
        `(${topic})`,
        `— ${topic} moments 🌿`,
        `#${topic.replace(/\s+/g,"")}`
      ];
      base = base + " " + pick(addons);
    }

    results.push(base);
  }

  // remove duplicates
  results = [...new Set(results)];

  return results.join("\n\n");
}

$("genCaption")?.addEventListener("click", () => $("captionOut").value = generateCaption());
$("shuffleCaption")?.addEventListener("click", () => $("captionOut").value = generateCaption());
$("copyCaption")?.addEventListener("click", () => copyText($("captionOut").value || ""));

// ---------- Bio generator ----------
const BIOS = {
  clean: [
    "{name}\n{niche}\n📩 Inbox for collab",
    "{name}\n{niche}\n✨ New posts regularly",
    "{name}\n{niche}\n🎥 Reels | Shorts"
  ],
  aesthetic: [
    "☾ {name}\n⟡ {niche}\n✦ keep it simple",
    "{name} ✨\n{niche}\n🌿 vibes & value",
    "— {name}\n{niche}\n🖤 stay real"
  ],
  islamic: [
    "{name}\n🕌 {niche}\n🤲 Alhamdulillah | Tawakkul",
    "{name}\n{niche}\n📿 Sabr • Shukr • Dua",
    "{name}\n{niche}\n🌙 Allah is enough"
  ],
  creator: [
    "{name}\n{niche}\n🎬 Content Creator\n📩 Brand/Collab",
    "{name}\n{niche}\n🚀 Grow together\nDM for work",
    "{name}\n{niche}\n🎨 Create • Inspire • Repeat"
  ]
};

function fillTemplate(tpl, data){
  return tpl.replaceAll("{name}", data.name).replaceAll("{niche}", data.niche);
}

function generateBio(){
  const style = $("bioStyle")?.value || "clean";
  const name = clean($("bioName")?.value) || "Your Name";
  const niche = clean($("bioNiche")?.value) || "Your niche / value";
  return fillTemplate(pick(BIOS[style]), {name, niche});
}

$("genBio")?.addEventListener("click", ()=> $("bioOut").value = generateBio());
$("shuffleBio")?.addEventListener("click", ()=> $("bioOut").value = generateBio());
$("copyBio")?.addEventListener("click", ()=> copyText($("bioOut").value || ""));

// ---------- Hashtag generator ----------
const TAGS = {
  fb: ["#Bangladesh", "#Bangla", "#Viral", "#Trending", "#Facebook", "#BD", "#Reels", "#ContentCreator"],
  ig: ["#instagood", "#reels", "#explorepage", "#viral", "#trending", "#contentcreator", "#bangla"],
  yt: ["#shorts", "#youtube", "#youtubeshorts", "#viral", "#trending", "#creator", "#bangla"],
  tt: ["#tiktok", "#fyp", "#foryou", "#viral", "#trending", "#bangla", "#reels"]
};

function makeHashtags(platform, keyword, count){
  const base = TAGS[platform] || TAGS.fb;
  const kw = clean(keyword);
  const extra = [];
  if(kw){
    const normalized = kw.replace(/\s+/g,"");
    extra.push(`#${normalized}`, `#${normalized}bd`, `#${normalized}bangla`, `#${normalized}video`, `#${normalized}tips`);
  }
  const pool = Array.from(new Set([...extra, ...base]));
  const out = [];
  while(out.length < count && pool.length){
    out.push(pool.splice(Math.floor(Math.random()*pool.length), 1)[0]);
  }
  while(out.length < count) out.push(pick(base));
  return out.join(" ");
}

function generateTags(){
  const p = $("tagPlatform")?.value || "fb";
  const kw = $("tagKeyword")?.value || "";
  const count = parseInt($("tagCount")?.value || "15", 10);
  return makeHashtags(p, kw, count);
}

$("genTags")?.addEventListener("click", ()=> $("tagsOut").value = generateTags());
$("shuffleTags")?.addEventListener("click", ()=> $("tagsOut").value = generateTags());
$("copyTags")?.addEventListener("click", ()=> copyText($("tagsOut").value || ""));

// ---------- Share button ----------
$("shareBtn")?.addEventListener("click", async () => {
  const url = location.href;
  try{
    if(navigator.share){
      await navigator.share({ title: "Creator Toolkit", text: "Free Creator Toolkit (Caption/Bio/Hashtag)", url });
    }else{
      await copyText(url);
      toast("Link copied ✅");
    }
  }catch{}
});

// ---------- PWA install ----------
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  $("installBtn")?.classList.remove("hidden");
});

$("installBtn")?.addEventListener("click", async () => {
  if(!deferredPrompt) return;
  deferredPrompt.prompt();
  const res = await deferredPrompt.userChoice;
  deferredPrompt = null;
  $("installBtn")?.classList.add("hidden");
  if(res && res.outcome === "accepted") toast("Installed ✅");
});

// ---------- Service worker ----------
if("serviceWorker" in navigator){
  window.addEventListener("load", async () => {
    try{ await navigator.serviceWorker.register("./sw.js"); }catch{}
  });
}

// =================== AI (via your Cloudflare Worker) ===================
// 1) এখানে তোমার Worker URL বসাও:
const WORKER_URL = "https://creator-toolkit-ai.sheikhshawon404.workers.dev/";

async function generateCaptionAI() {
  const cat = $("capCategory")?.value || "love";
  const tone = $("capTone")?.value || "sweet";
  const topic = clean($("capTopic")?.value);
  const userPrompt = clean($("aiPrompt")?.value);

  const prompt =
`Write 8 Bangla social media captions.
Category: ${cat}
Tone: ${tone}
Topic: ${topic || "general"}
User instructions: ${userPrompt || "Make them catchy, short, emoji-friendly, and shareable."}
Return plain text, one caption per line.`;

  try {
    if(!WORKER_URL || WORKER_URL.includes("YOUR-WORKER")) {
      $("captionOut").value = "Worker URL set koro (WORKER_URL).";
      return;
    }

    $("captionOut").value = "Generating with AI...";
    const r = await fetch(`${WORKER_URL}/api/caption`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });

    if(!r.ok){
      $("captionOut").value = "AI error. Try again.";
      return;
    }
    const data = await r.json();
    $("captionOut").value = (data.text || "").trim() || "No output.";
  } catch {
    $("captionOut").value = "Network error. Try again.";
  }
}

$("genCaptionAI")?.addEventListener("click", generateCaptionAI);

// =================== MUSIC (copyright-free) ===================
// Jamendo requires a free client_id. If blank, we show a message.
const JAMENDO_CLIENT_ID = ""; // optional: put your client_id

function clearMusicUI(msg = ""){
  const box = $("musicResults");
  if(!box) return;
  box.innerHTML = msg ? `<div class="hint">${msg}</div>` : "";
}

function trackRow({name, artist, audio, download}) {
  const div = document.createElement("div");
  div.className = "track";

  const meta = document.createElement("div");
  meta.className = "meta";
  meta.innerHTML = `<div class="t">${name}</div><div class="a">${artist}</div>`;

  const controls = document.createElement("div");
  controls.className = "controls";

  const player = document.createElement("audio");
  player.controls = true;
  player.src = audio;
  controls.appendChild(player);

  if (download) {
    const dl = document.createElement("a");
    dl.className = "btn";
    dl.href = download;
    dl.target = "_blank";
    dl.rel = "noopener";
    dl.textContent = "Download";
    controls.appendChild(dl);
  }

  div.appendChild(meta);
  div.appendChild(controls);
  return div;
}

async function searchJamendo(query, limit){
  if(!JAMENDO_CLIENT_ID){
    return { error: "Music চালাতে Jamendo client_id লাগবে (ফ্রি)। এখনো সেট করা নাই।" };
  }
  const url = new URL("https://api.jamendo.com/v3.0/tracks/");
  url.searchParams.set("client_id", JAMENDO_CLIENT_ID);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("audioformat", "mp32");
  url.searchParams.set("order", "popularity_total");
  url.searchParams.set("fuzzytags", query || "lofi");

  const r = await fetch(url.toString());
  if(!r.ok) return { error: "Music API failed." };
  const data = await r.json();
  const list = data?.results || [];
  const tracks = list.map(x => ({
    name: x.name || "Untitled",
    artist: x.artist_name || "Unknown",
    audio: x.audio,
    download: x.audiodownload
  }));
  return { tracks };
}

$("searchMusic")?.addEventListener("click", async () => {
  const q = clean($("musicQuery")?.value);
  const limit = parseInt($("musicLimit")?.value || "20", 10);
  const box = $("musicResults");
  if(!box) return;

  box.innerHTML = "Searching...";
  const { tracks, error } = await searchJamendo(q, limit);

  if(error){
    clearMusicUI(error);
    return;
  }
  box.innerHTML = "";
  if(!tracks.length){
    clearMusicUI("No results.");
    return;
  }
  tracks.forEach(t => box.appendChild(trackRow(t)));
});

$("clearMusic")?.addEventListener("click", () => {
  if($("musicQuery")) $("musicQuery").value = "";
  clearMusicUI();
});
