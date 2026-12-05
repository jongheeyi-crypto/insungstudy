/* ===== ORT 풍차돌리기 독서 기록 =====
   - 기록은 이 기기(localStorage)에 먼저 저장하고, 방 코드를 연결하면 Firebase Realtime Database 로 실시간 동기화합니다.
   - 방 코드는 localStorage 에만 두고 주소창(?room=)에서는 지웁니다. 공개 저장소에 개인정보·방 코드를 남기지 않습니다. */
(function () {
  "use strict";

  /* ---------- 책 목록 (Stage 1+ ~ 9, 261권) ---------- */
  var STAGES = [
  {
    "stage": "1+",
    "label": "Stage 1+",
    "books": [
      "Hide and Seek",
      "Reds and Blues",
      "Big Feet",
      "Look at Me",
      "Go Away Floppy",
      "Kipper's Diary",
      "Go Away, Cat",
      "Go On, Mum!",
      "Look After Me",
      "Presents for Dad",
      "Top Dog",
      "What Dogs Like",
      "The Box of Treasure",
      "Chip's Robot",
      "Floppy's Bone",
      "Hook a Duck",
      "One Wheel",
      "The Sandcastle",
      "Can You See Me?",
      "Good Dog",
      "The Ice Cream",
      "The Mud Pie",
      "See Me Skip",
      "What a DIN!",
      "At the Park",
      "Fancy Dress",
      "Good Old Mum",
      "The Headache",
      "The Pet Shop",
      "Push!",
      "What a Mess!",
      "Who Did That?",
      "Goal!",
      "The Journey",
      "Making Faces",
      "Shopping",
      "Hop! Hop! Pop!",
      "Catkin the Kitten",
      "In the Trolley",
      "The Caterpillar",
      "The Enormous Crab",
      "The Trampoline",
      "The Picture Book Man",
      "In the Tent",
      "The Bag in the Bin",
      "Stuck!",
      "The Big Red Bus",
      "The Sock"
    ]
  },
  {
    "stage": "2",
    "label": "Stage 2",
    "books": [
      "The Go-kart",
      "A New Dog",
      "New Trainers",
      "The Dream",
      "The Toys' Party",
      "What a Bad Dog!",
      "The Hole in the Sand",
      "In a Bit",
      "Poor Floppy",
      "A Present for Mum",
      "Put It Back",
      "The Big Egg",
      "The Baby-sitter",
      "Floppy's Bath",
      "Kipper's Balloon",
      "Kipper's Birthday",
      "Spots!",
      "The Water Fight",
      "Biff's Aeroplane",
      "The Chase",
      "Floppy the Hero",
      "The Foggy Day",
      "Kipper's Laces",
      "The Wobbly Tooth",
      "Creepy-crawly!",
      "Hey Presto!",
      "Monkey Tricks",
      "Naughty Children",
      "A Sinking Feeling",
      "It's the Weather",
      "The Little Dragon",
      "New Trees",
      "The Band",
      "The Lost Puppy",
      "Up and Down",
      "What Is It?",
      "Fire!",
      "The Gulls' Picnic",
      "Out!",
      "Red Noses",
      "The Ball Pit",
      "The Odd Egg",
      "A Big Bunch of Flowers",
      "Got a Job?",
      "Catch it!",
      "Gorilla on the Run",
      "The New Gingerbread Man",
      "Hiccups"
    ]
  },
  {
    "stage": "3",
    "label": "Stage 3",
    "books": [
      "The Duck Race",
      "The Ice Rink",
      "The Mud Bath",
      "Pond Dipping",
      "Sniff",
      "The Steel Band",
      "A Cat in the Tree",
      "Nobody Wanted to Play",
      "On the Sand",
      "The Rope Swing",
      "The Egg Hunt",
      "By the Stream",
      "At the Seaside",
      "The Jumble Sale",
      "Kipper the Clown",
      "Kipper's Idea",
      "The Snowman",
      "Strawberry Jam",
      "At the Pool",
      "The Barbecue",
      "Book Week",
      "Bull's-eye!",
      "The Carnival",
      "The Cold Day",
      "Dragons!",
      "Helicopter Rescue",
      "Monkeys on the Car",
      "The Enormous Picture",
      "Floppy and the Puppets",
      "Gran and the Go-karts",
      "Mister Haggis",
      "Green Sheets",
      "Road Burner",
      "King of the Castle",
      "A Walk in the Sun",
      "Bug Hunt"
    ]
  },
  {
    "stage": "4",
    "label": "Stage 4",
    "books": [
      "House for Sale",
      "The New House",
      "Come In!",
      "The Secret Room",
      "The Play",
      "The Storm",
      "Nobody Got Wet",
      "Poor Old Mum!",
      "The Balloon",
      "The Camcorder",
      "The Weather Vane",
      "The Wedding",
      "The Dragon Dance",
      "Everyone Got Wet",
      "The Flying Elephant",
      "Swap!",
      "The Scarf",
      "Wet Paint",
      "Dad's Jacket",
      "An Important Case",
      "Look Smart",
      "Stuck in the Mud",
      "The Den",
      "Tug of War",
      "The Stars",
      "Long Legs",
      "The Seal Pup",
      "Floppy and the Skateboard",
      "Gran's New Glasses",
      "The Birthday Candle",
      "Top of the Mountain",
      "The Minibeast Zoo",
      "Finger Snapper",
      "The Good Luck Stone",
      "Kid Rocket",
      "The Bowling Trip"
    ]
  },
  {
    "stage": "5",
    "label": "Stage 5",
    "books": [
      "The Magic Key",
      "Pirate Adventure",
      "The Dragon Tree",
      "Gran",
      "Castle Adventure",
      "Village in the Snow",
      "It's Not Fair",
      "A Monster Mistake",
      "The Great Race",
      "The Whatsit",
      "Underground Adventure",
      "Vanishing Cream",
      "Camping Adventure",
      "Mum to the Rescue",
      "A New Classroom",
      "Noah's Ark Adventure",
      "Scarecrows",
      "The New Baby",
      "The Adventure Park",
      "Dad's Run",
      "Drawing Adventure",
      "Kipper and the Trolls",
      "Safari Adventure",
      "Sleeping Beauty",
      "The Orchid Thief",
      "Rats!",
      "Bush Fire!",
      "Highland Games",
      "Bessie's Flying Circus",
      "A Pet Called Cucumber",
      "Crab Island",
      "Queen of the Waves",
      "In the Dark",
      "Gotcha!",
      "The Frog's Tale",
      "Where Next?"
    ]
  },
  {
    "stage": "6",
    "label": "Stage 6",
    "books": [
      "In the Garden",
      "Kipper and the Giant",
      "The Outing",
      "Land of the Dinosaurs",
      "Robin Hood",
      "The Treasure Chest",
      "A Fright in the Night",
      "The Go-kart Race",
      "The Laughing Princess",
      "Rotten Apples",
      "The Shiny Key",
      "Christmas Adventure",
      "Paris Adventure",
      "Homework!",
      "Olympic Adventure",
      "Ship in Trouble",
      "The Stolen Crown Part1",
      "The Stolen Crown Part2"
    ]
  },
  {
    "stage": "7",
    "label": "Stage 7",
    "books": [
      "The Broken Roof",
      "Lost in the Jungle",
      "Red Planet",
      "Submarine Adventure",
      "The Lost Key",
      "The Willow Pattern Plot",
      "Chinese Adventure",
      "The Hunt for Gold",
      "The Jigsaw Puzzle",
      "The Motorway",
      "Roman Adventure",
      "The Bully",
      "Australian Adventure",
      "The Big Breakfast",
      "The Power Cut",
      "The Riddle Stone Part 1",
      "The Riddle Stone Part 2",
      "A Sea Mystery"
    ]
  },
  {
    "stage": "8",
    "label": "Stage 8",
    "books": [
      "A Day in London",
      "The Rainbow Machine",
      "The Kidnappers",
      "Victorian Adventure",
      "Viking Adventure",
      "Egyptian Adventure",
      "The Evil Genie",
      "Flood!",
      "Pocket Money",
      "Save Floppy!",
      "What Was It Like?"
    ]
  },
  {
    "stage": "9",
    "label": "Stage 9",
    "books": [
      "Green Island",
      "The Litter Queen",
      "Storm Castle",
      "Superdog",
      "Survival Adventure",
      "The Quest",
      "Dutch Adventure",
      "The Finest in the Land",
      "The Flying Machine",
      "Key Trouble"
    ]
  }
];

  var MODES = { listen: { label: "청독", cls: "listen" }, read: { label: "음독", cls: "read" } };
  var KEY = "insungstudy.ort.v1";
  var CLIENT_KEY = "insungstudy.ort.client";
  var ROOM_KEY = "insungstudy.ort.room";
  var SHARE_BASE = "https://jongheeyi-crypto.github.io/insungstudy/ort/";
  var MIN_ROOM_LEN = 16;
  var WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
  var COUNT_CHOICES = [1, 2, 3, 4, 5, 6];

  /* ---------- Firebase (기존 insungstudy-family 설정 재사용) ---------- */
  var FB_BASE = "https://www.gstatic.com/firebasejs/11.6.0/";
  var FB_CONFIG = {
    apiKey: "AIzaSyDNY7_-ZiyldaN0vKh_85PSgtDs1Vu-Ex4",
    authDomain: "insungstudy-family.firebaseapp.com",
    databaseURL: "https://insungstudy-family-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "insungstudy-family",
    storageBucket: "insungstudy-family.firebasestorage.app",
    messagingSenderId: "998917381035",
    appId: "1:998917381035:web:ee085bbf08f4272bc350ee"
  };

  /* ---------- 상태 ---------- */
  function defaultSettings() {
    return { readStage: "1+", readCount: 2, listenStage: "4", listenCount: 2, settingsAt: 0 };
  }
  function blankState() {
    return { v: 1, records: {}, settings: defaultSettings(), updatedAt: 0 };
  }

  var state = blankState();
  var view = { stage: 0, filter: "all", search: "" };
  var editorKey = null;
  var toastTimer = 0;

  var sync = {
    room: null,
    fb: null,
    ref: null,
    loading: null,
    applying: false,
    online: false,
    subscribed: false,
    lastError: null,
    pushTimer: 0,
    lastAppliedAt: 0,
    clientId: ""
  };

  /* ---------- 유틸 ---------- */
  function byId(id) { return document.getElementById(id); }

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  function fmtMD(key) {
    if (!key || typeof key !== "string") return "";
    var p = key.split("-");
    if (p.length !== 3) return key;
    return Number(p[1]) + "/" + Number(p[2]);
  }

  function fmtTodayLong() {
    var d = new Date();
    return d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + WEEKDAYS[d.getDay()] + ")";
  }

  function randomId(n) {
    var chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    var out = "";
    var rnd = null;
    try {
      rnd = new Uint32Array(n);
      window.crypto.getRandomValues(rnd);
    } catch (err) { rnd = null; }
    for (var i = 0; i < n; i += 1) {
      var v = rnd ? rnd[i] % chars.length : Math.floor(Math.random() * chars.length);
      out += chars.charAt(v);
    }
    return out;
  }

  function storedClientId() {
    var id = "";
    try { id = window.localStorage.getItem(CLIENT_KEY) || ""; } catch (err) { id = ""; }
    if (!id) {
      id = "ort" + randomId(8);
      try { window.localStorage.setItem(CLIENT_KEY, id); } catch (err) { /* 무시 */ }
    }
    return id;
  }

  function recKey(si, bi, mode) { return STAGES[si].stage + "@" + bi + ":" + mode; }

  function getRec(si, bi, mode) {
    var rec = state.records[recKey(si, bi, mode)];
    return rec && rec.d ? rec : null;
  }

  function hasAnyRecord() {
    return Object.keys(state.records).some(function (k) { return !!(state.records[k] && state.records[k].d); });
  }

  /* ---------- 저장/불러오기 ---------- */
  function normalizeSettings(raw) {
    var s = defaultSettings();
    if (!raw || typeof raw !== "object") return s;
    if (stageExists(raw.readStage)) s.readStage = String(raw.readStage);
    if (stageExists(raw.listenStage)) s.listenStage = String(raw.listenStage);
    s.readCount = clampCount(raw.readCount);
    s.listenCount = clampCount(raw.listenCount);
    s.settingsAt = Number(raw.settingsAt) || 0;
    return s;
  }

  function clampCount(v) {
    var n = Number(v);
    if (!isFinite(n)) return 2;
    n = Math.round(n);
    if (n < 1) return 1;
    if (n > 6) return 6;
    return n;
  }

  function stageExists(id) {
    for (var i = 0; i < STAGES.length; i += 1) if (STAGES[i].stage === String(id)) return true;
    return false;
  }

  function stageIndex(id) {
    for (var i = 0; i < STAGES.length; i += 1) if (STAGES[i].stage === String(id)) return i;
    return 0;
  }

  function normalizeState(raw) {
    var out = blankState();
    if (!raw || typeof raw !== "object") return out;
    var recs = raw.records;
    if (recs && typeof recs === "object") {
      Object.keys(recs).forEach(function (k) {
        var r = recs[k];
        if (!r || typeof r !== "object") return;
        out.records[k] = {
          d: typeof r.d === "string" ? r.d : "",
          t: Number(r.t) || 0
        };
      });
    }
    out.settings = normalizeSettings(raw.settings);
    out.updatedAt = Number(raw.updatedAt) || 0;
    return out;
  }

  function loadLocal() {
    var raw = null;
    try { raw = window.localStorage.getItem(KEY); } catch (err) { raw = null; }
    if (!raw) return;
    try { state = normalizeState(JSON.parse(raw)); } catch (err) { state = blankState(); }
  }

  function saveLocal() {
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (err) { /* 저장 불가 환경 무시 */ }
  }

  function save() {
    saveLocal();
    if (!sync.applying) pushSoon();
  }

  /* ---------- 기록 읽기/쓰기 ---------- */
  function setRecord(si, bi, mode, dayKey) {
    var k = recKey(si, bi, mode);
    state.records[k] = { d: dayKey || "", t: Date.now() };
    save();
  }

  function stampToday(si, bi, mode) {
    var k = recKey(si, bi, mode);
    var cur = getRec(si, bi, mode);
    if (cur && cur.d === todayKey()) {
      openEditor(si, bi, mode);
      return;
    }
    setRecord(si, bi, mode, todayKey());
    renderAll();
    toast("🐾 「" + STAGES[si].books[bi] + "」 " + MODES[mode].label + " " + fmtMD(todayKey()) + " 기록!");
  }

  /* ---------- 화면 ---------- */
  function renderHeader() {
    var today = todayKey();
    byId("todayDate").textContent = fmtTodayLong();
    var read = 0;
    var listen = 0;
    Object.keys(state.records).forEach(function (k) {
      var r = state.records[k];
      if (!r || r.d !== today) return;
      if (k.slice(-4) === "read") read += 1;
      else if (k.slice(-6) === "listen") listen += 1;
    });
    byId("todayRead").textContent = read;
    byId("todayListen").textContent = listen;
  }

  function renderOverview() {
    var total = 0;
    var read = 0;
    var listen = 0;
    STAGES.forEach(function (st, si) {
      total += st.books.length;
      st.books.forEach(function (_, bi) {
        if (getRec(si, bi, "read")) read += 1;
        if (getRec(si, bi, "listen")) listen += 1;
      });
    });
    byId("totalNote").textContent = total + "권";
    byId("ovRead").textContent = read + " / " + total;
    byId("ovListen").textContent = listen + " / " + total;
    byId("barRead").style.width = pct(read, total) + "%";
    byId("barListen").style.width = pct(listen, total) + "%";
  }

  function pct(n, total) {
    if (!total) return 0;
    return Math.round((n / total) * 1000) / 10;
  }

  function renderRoutine() {
    byId("readStage").value = state.settings.readStage;
    byId("listenStage").value = state.settings.listenStage;
    byId("readCount").value = String(state.settings.readCount);
    byId("listenCount").value = String(state.settings.listenCount);
    byId("pickReadStage").textContent = "Stage " + state.settings.readStage;
    byId("pickListenStage").textContent = "Stage " + state.settings.listenStage;

    renderPicks("read", byId("pickRead"), byId("pickReadEmpty"));
    renderPicks("listen", byId("pickListen"), byId("pickListenEmpty"));
  }

  function renderPicks(mode, listEl, emptyEl) {
    var si = stageIndex(mode === "read" ? state.settings.readStage : state.settings.listenStage);
    var want = mode === "read" ? state.settings.readCount : state.settings.listenCount;
    var picks = [];
    var stage = STAGES[si];
    for (var bi = 0; bi < stage.books.length; bi += 1) {
      if (!getRec(si, bi, mode)) picks.push(bi);
      if (picks.length >= want) break;
    }
    listEl.innerHTML = "";
    picks.forEach(function (bi) {
      var li = document.createElement("li");
      li.className = "pick-item";
      var title = document.createElement("span");
      title.className = "pick-title";
      title.textContent = stage.books[bi];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pick-btn";
      btn.textContent = "오늘 기록";
      btn.setAttribute("aria-label", stage.books[bi] + " " + MODES[mode].label + " 오늘 날짜로 기록");
      btn.addEventListener("click", function () { stampToday(si, bi, mode); });
      li.appendChild(title);
      li.appendChild(btn);
      listEl.appendChild(li);
    });
    emptyEl.hidden = picks.length > 0;
  }

  function renderTabs() {
    var tabs = byId("stageTabs");
    if (!tabs.childElementCount) {
      STAGES.forEach(function (st, si) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("role", "tab");
        b.setAttribute("data-si", String(si));
        var name = document.createElement("span");
        name.textContent = st.stage;
        var cnt = document.createElement("span");
        cnt.className = "tab-count";
        cnt.setAttribute("data-count", String(si));
        b.appendChild(name);
        b.appendChild(cnt);
        b.addEventListener("click", function () {
          view.stage = si;
          renderTabs();
          renderStage();
          var panel = byId("bookList");
          if (panel) panel.scrollIntoView({ block: "nearest" });
        });
        tabs.appendChild(b);
      });
    }
    Array.prototype.forEach.call(tabs.children, function (b, si) {
      var on = si === view.stage;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      var st = STAGES[si];
      var done = 0;
      st.books.forEach(function (_, bi) { if (getRec(si, bi, "read") || getRec(si, bi, "listen")) done += 1; });
      b.querySelector(".tab-count").textContent = done + "/" + st.books.length;
    });
  }

  function renderStage() {
    var si = view.stage;
    var st = STAGES[si];
    var n = st.books.length;
    var read = 0;
    var listen = 0;
    st.books.forEach(function (_, bi) {
      if (getRec(si, bi, "read")) read += 1;
      if (getRec(si, bi, "listen")) listen += 1;
    });
    byId("stageTitle").textContent = "Stage " + st.stage;
    byId("stageProgress").textContent = "청독 " + listen + "/" + n + " · 음독 " + read + "/" + n + " · 전체 " + n + "권";
    byId("stageBarRead").style.width = pct(read, n) + "%";
    byId("stageBarListen").style.width = pct(listen, n) + "%";

    var today = todayKey();
    var q = view.search.trim().toLowerCase();
    var list = byId("bookList");
    list.innerHTML = "";
    var shown = 0;

    st.books.forEach(function (book, bi) {
      var rrec = getRec(si, bi, "read");
      var lrec = getRec(si, bi, "listen");
      if (q && book.toLowerCase().indexOf(q) === -1) return;
      if (view.filter === "none" && (rrec || lrec)) return;
      if (view.filter === "today" && (!(rrec && rrec.d === today) && !(lrec && lrec.d === today))) return;
      shown += 1;

      var li = document.createElement("li");
      li.className = "book";

      var t = document.createElement("span");
      t.className = "book-title";
      t.textContent = book;
      li.appendChild(t);

      li.appendChild(makeCell(si, bi, "listen", lrec));
      li.appendChild(makeCell(si, bi, "read", rrec));
      list.appendChild(li);
    });

    byId("listEmpty").hidden = shown > 0;
  }

  function makeCell(si, bi, mode, rec) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "cell cell-" + mode + (rec ? " filled" : " empty");
    if (rec && rec.d === todayKey()) b.classList.add("today");
    b.textContent = rec ? fmtMD(rec.d) : "—";
    b.setAttribute("data-si", String(si));
    b.setAttribute("data-bi", String(bi));
    b.setAttribute("data-mode", mode);
    b.setAttribute("aria-label", STAGES[si].books[bi] + " " + MODES[mode].label + (rec ? " " + fmtMD(rec.d) + " 기록, 눌러서 수정" : " 오늘 날짜로 기록"));
    b.addEventListener("click", function () {
      if (rec) openEditor(si, bi, mode);
      else stampToday(si, bi, mode);
    });
    return b;
  }

  function renderAll() {
    renderHeader();
    renderOverview();
    renderRoutine();
    renderTabs();
    renderStage();
  }

  /* ---------- 날짜 편집 모달 ---------- */
  function openEditor(si, bi, mode) {
    var rec = getRec(si, bi, mode);
    if (!rec) return;
    editorKey = { si: si, bi: bi, mode: mode };
    byId("editKicker").textContent = "날짜 고치기";
    byId("editTitle").textContent = STAGES[si].books[bi];
    byId("editSub").textContent = "Stage " + STAGES[si].stage + " · " + MODES[mode].label + " 기록";
    byId("editDate").value = rec.d;
    var modal = byId("editor");
    modal.hidden = false;
    window.setTimeout(function () {
      try { byId("editDate").focus(); } catch (err) { /* 무시 */ }
    }, 40);
  }

  function closeEditor() {
    byId("editor").hidden = true;
    editorKey = null;
  }

  function saveEditor() {
    if (!editorKey) return;
    var v = byId("editDate").value;
    if (!v) { clearEditor(); return; }
    var target = editorKey;
    setRecord(target.si, target.bi, target.mode, v);
    closeEditor();
    renderAll();
    toast("✏️ " + fmtMD(v) + " 로 저장했어요");
  }

  function clearEditor() {
    if (!editorKey) return;
    var target = editorKey;
    setRecord(target.si, target.bi, target.mode, "");
    closeEditor();
    renderAll();
    toast("기록을 지웠어요");
  }

  /* ---------- 토스트 ---------- */
  function toast(msg) {
    var el = byId("toast");
    el.textContent = msg;
    el.hidden = false;
    el.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.classList.remove("show");
      window.setTimeout(function () { el.hidden = true; }, 220);
    }, 2100);
  }

  /* ---------- 실시간 동기화 ---------- */
  function storedRoom() {
    try { return window.localStorage.getItem(ROOM_KEY) || ""; } catch (err) { return ""; }
  }

  function saveRoom(id) {
    try {
      if (id) window.localStorage.setItem(ROOM_KEY, id);
      else window.localStorage.removeItem(ROOM_KEY);
    } catch (err) { /* 무시 */ }
  }

  function cleanRoomId(raw) {
    if (typeof raw !== "string") return "";
    var id = raw.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
    return id.length >= MIN_ROOM_LEN ? id.slice(0, 64) : "";
  }

  function readRoomParam() {
    try {
      if (typeof window.URLSearchParams !== "function") return null;
      var room = new window.URLSearchParams(window.location.search).get("room");
      return room ? String(room) : null;
    } catch (err) { return null; }
  }

  function stripRoomParam() {
    try {
      if (typeof window.URL !== "function") return;
      var url = new window.URL(window.location.href);
      if (!url.searchParams.has("room")) return;
      url.searchParams.delete("room");
      var q = url.searchParams.toString();
      window.history.replaceState({}, document.title, url.pathname + (q ? "?" + q : "") + url.hash);
    } catch (err) { /* 무시 */ }
  }

  function loadFirebase() {
    if (!sync.loading) {
      sync.loading = Promise.all([
        import(FB_BASE + "firebase-app.js"),
        import(FB_BASE + "firebase-auth.js"),
        import(FB_BASE + "firebase-database.js")
      ]).then(function (mods) {
        var app = mods[0].initializeApp(FB_CONFIG);
        return {
          app: app,
          auth: mods[1].getAuth(app),
          authApi: mods[1],
          db: mods[2].getDatabase(app),
          dbApi: mods[2]
        };
      });
      sync.loading = sync.loading.then(null, function (err) {
        sync.loading = null;
        throw err;
      });
    }
    return sync.loading;
  }

  function renderSync() {
    var name = !sync.room ? "off" : ((sync.online && sync.subscribed && !sync.lastError) ? "online" : "wait");
    var el = byId("syncStatus");
    if (el) {
      el.setAttribute("data-state", name);
      el.textContent = name === "online" ? "🟢 실시간 연결됨"
        : (name === "wait" ? "🟡 연결 중·오프라인" : "⚪ 이 기기만 저장");
    }
    var input = byId("roomInput");
    if (input && document.activeElement !== input) input.value = sync.room || "";
    var offBtn = byId("roomDisconnectBtn");
    if (offBtn) offBtn.disabled = !sync.room;
  }

  function detachRoom() {
    if (sync.ref) {
      try { if (sync.fb) sync.fb.dbApi.off(sync.ref); } catch (err) { /* 무시 */ }
    }
    sync.ref = null;
    sync.subscribed = false;
    window.clearTimeout(sync.pushTimer);
  }

  function startRoom(id) {
    if (!sync.fb || sync.room !== id || sync.ref) return;
    var fb = sync.fb;
    try {
      if (!sync.watchedConnected) {
        sync.watchedConnected = true;
        fb.dbApi.onValue(fb.dbApi.ref(fb.db, ".info/connected"), function (snap) {
          sync.online = !!snap.val();
          renderSync();
        });
      }
      var roomRef = fb.dbApi.ref(fb.db, "rooms/" + id);
      sync.ref = roomRef;
      fb.dbApi.onValue(roomRef, function (snap) {
        if (sync.room !== id) return;
        sync.subscribed = true;
        renderSync();
        onRemote(snap);
      }, function (err) {
        if (sync.room !== id) return;
        sync.subscribed = false;
        sync.lastError = String((err && (err.code || err.message)) || err);
        renderSync();
        if (sync.lastError.indexOf("permission") >= 0) toast("이 방에는 들어갈 수 없어요. 방 코드를 다시 확인해 주세요.");
      });
      renderSync();
    } catch (err) { renderSync(); }
  }

  function connectSync(roomId) {
    var id = cleanRoomId(roomId);
    if (!id) { toast("방 코드가 올바르지 않아요. 동기화 링크의 코드를 그대로 붙여넣어 주세요."); return false; }
    detachRoom();
    sync.room = id;
    sync.online = false;
    sync.subscribed = false;
    sync.lastError = null;
    saveRoom(id);
    renderSync();
    loadFirebase().then(function (fb) {
      sync.fb = fb;
      if (sync.room !== id) return;
      if (fb.auth.currentUser) { startRoom(id); return; }
      return fb.authApi.signInAnonymously(fb.auth).then(function () { startRoom(id); }, function () {
        if (sync.room !== id) return;
        detachRoom();
        sync.room = null;
        saveRoom(null);
        renderSync();
        toast("동기화 로그인에 실패했어요. 잠시 뒤 다시 연결해 주세요.");
      });
    }).catch(function () {
      if (sync.room !== id) return;
      detachRoom();
      sync.room = null;
      saveRoom(null);
      renderSync();
      toast("지금은 동기화를 켤 수 없어요. 이 기기에만 저장할게요.");
    });
    return true;
  }

  function disconnectSync() {
    detachRoom();
    sync.room = null;
    sync.online = false;
    saveRoom(null);
    renderSync();
    toast("이 기기에만 저장하도록 바꿨어요. 기록은 그대로 남아 있어요.");
  }

  function pushNow() {
    window.clearTimeout(sync.pushTimer);
    if (!sync.ref || !sync.fb) return;
    var payload = {
      state: normalizeState(JSON.parse(JSON.stringify(state))),
      updatedAt: sync.fb.dbApi.serverTimestamp(),
      clientId: sync.clientId,
      v: 1
    };
    try {
      sync.fb.dbApi.set(sync.ref, payload).then(function () {
        sync.lastError = null;
        sync.online = true;
        renderSync();
      }, function (err) {
        sync.lastError = String((err && (err.code || err.message)) || err);
        try { console.warn("[ort] 동기화 저장 실패:", sync.lastError); } catch (e2) { /* 무시 */ }
        renderSync();
      });
    } catch (err) {
      sync.lastError = "sync:" + String(err && err.message);
    }
  }

  function pushSoon() {
    if (!sync.ref) return;
    window.clearTimeout(sync.pushTimer);
    sync.pushTimer = window.setTimeout(pushNow, 300);
  }

  /* 원격 기록을 셀 단위로 합칩니다. 수정 시각(t)이 더 나중인 기록이 이깁니다. */
  function mergeRemote(remote) {
    var changed = false;
    var recs = (remote && remote.records) || {};
    Object.keys(recs).forEach(function (k) {
      var r = recs[k];
      if (!r || typeof r !== "object") return;
      var rt = Number(r.t) || 0;
      var rd = typeof r.d === "string" ? r.d : "";
      var local = state.records[k];
      if (!local) {
        state.records[k] = { d: rd, t: rt };
        changed = true;
        return;
      }
      if (rt > (Number(local.t) || 0)) {
        state.records[k] = { d: rd, t: rt };
        changed = true;
      }
    });
    var rs = remote && remote.settings;
    if (rs && (Number(rs.settingsAt) || 0) > (Number(state.settings.settingsAt) || 0)) {
      state.settings = normalizeSettings(rs);
      changed = true;
    }
    return changed;
  }

  function onRemote(snap) {
    var data = snap.val();
    if (!data) { /* 방이 아직 비었음 → 이 기기 기록을 올린다 */
      if (hasAnyRecord()) pushNow();
      return;
    }
    if (data.clientId === sync.clientId) {
      sync.lastAppliedAt = Math.max(sync.lastAppliedAt, Number(data.updatedAt) || 0);
      return;
    }
    var at = Number(data.updatedAt) || 0;
    var remote = normalizeState(data.state);
    var changed = mergeRemote(remote);
    if (changed) {
      saveLocal();
      renderAll();
      toast("🔄 다른 기기 기록과 맞췄어요");
      pushSoon();
    }
    sync.lastAppliedAt = Math.max(sync.lastAppliedAt, at);
  }

  function copySyncLink() {
    var id = sync.room || cleanRoomId(byId("roomInput") ? byId("roomInput").value : "");
    if (!id) { toast("먼저 방 코드를 연결해 주세요."); return; }
    var link = SHARE_BASE + "?room=" + id;
    function ok() { toast("동기화 링크를 복사했어요. 다른 기기 브라우저에 붙여넣어 열어 주세요."); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(ok, function () { window.prompt("이 링크를 복사해 주세요", link); });
    } else {
      window.prompt("이 링크를 복사해 주세요", link);
    }
  }

  /* ---------- 이벤트 ---------- */
  function fillSelects() {
    var rs = byId("readStage");
    var ls = byId("listenStage");
    STAGES.forEach(function (st) {
      [rs, ls].forEach(function (sel) {
        var o = document.createElement("option");
        o.value = st.stage;
        o.textContent = "Stage " + st.stage;
        sel.appendChild(o);
      });
    });
    [byId("readCount"), byId("listenCount")].forEach(function (sel) {
      COUNT_CHOICES.forEach(function (n) {
        var o = document.createElement("option");
        o.value = String(n);
        o.textContent = n + "권";
        sel.appendChild(o);
      });
    });
  }

  function onSettingChange() {
    var next = normalizeSettings({
      readStage: byId("readStage").value,
      readCount: byId("readCount").value,
      listenStage: byId("listenStage").value,
      listenCount: byId("listenCount").value,
      settingsAt: Date.now()
    });
    next.settingsAt = Date.now();
    state.settings = next;
    save();
    renderRoutine();
    toast("🌀 풍차돌리기 설정을 바꿨어요");
  }

  function bind() {
    byId("readStage").addEventListener("change", onSettingChange);
    byId("readCount").addEventListener("change", onSettingChange);
    byId("listenStage").addEventListener("change", onSettingChange);
    byId("listenCount").addEventListener("change", onSettingChange);

    byId("filterSeg").addEventListener("click", function (ev) {
      var btn = ev.target.closest ? ev.target.closest("button[data-filter]") : null;
      if (!btn) return;
      view.filter = btn.getAttribute("data-filter");
      Array.prototype.forEach.call(byId("filterSeg").children, function (b) { b.classList.toggle("on", b === btn); });
      renderStage();
    });

    var searchTimer = 0;
    byId("search").addEventListener("input", function (ev) {
      var v = ev.target.value || "";
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(function () {
        view.search = v;
        renderStage();
      }, 120);
    });

    byId("editSave").addEventListener("click", saveEditor);
    byId("editClear").addEventListener("click", clearEditor);
    byId("editCancel").addEventListener("click", closeEditor);
    byId("editor").addEventListener("click", function (ev) {
      if (ev.target === byId("editor")) closeEditor();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !byId("editor").hidden) closeEditor();
    });

    byId("roomConnectBtn").addEventListener("click", function () {
      var input = byId("roomInput");
      var id = cleanRoomId(input ? input.value : "");
      if (!id) { toast("방 코드를 붙여넣어 주세요 (16자 이상)."); if (input) input.focus(); return; }
      if (id === sync.room && sync.subscribed) { toast("이미 이 방에 연결돼 있어요."); return; }
      if (connectSync(id)) toast("실시간 동기화를 연결하는 중이에요…");
    });
    byId("roomShareBtn").addEventListener("click", copySyncLink);
    byId("roomDisconnectBtn").addEventListener("click", disconnectSync);
    byId("roomInput").addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter") return;
      ev.preventDefault();
      byId("roomConnectBtn").click();
    });
  }

  /* ---------- 시작 ---------- */
  function main() {
    sync.clientId = storedClientId();
    loadLocal();
    fillSelects();
    bind();
    renderAll();
    renderSync();

    var urlRoom = readRoomParam();
    if (urlRoom !== null) stripRoomParam();
    var room = cleanRoomId(urlRoom) || cleanRoomId(storedRoom());
    if (room) connectSync(room);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", main);
  else main();
})();
