(function () {
  "use strict";

  const STORAGE_KEY = "toefl36_research_state_v1";
  window.TOEFL_TESTS = window.TOEFL_TESTS || {};
  const TESTS = window.TOEFL_TESTS;
  const MANIFEST = window.TOEFL_MANIFEST || [{ id: "1", title: "TEST 1", modules: { M1: 32, M2: 15 }, total: 47 }];

  const TYPE_LABELS = {
    BR: "Best Response (听音选答)",
    CON: "Conversations (校园对话)",
    ANN: "Announcements (校园通知)",
    Talk: "Academic Talks (学术讲座)"
  };

  const SECTION_ICONS = {
    BR: "💬",
    CON: "🗣️",
    ANN: "📢",
    Talk: "🎓"
  };

  const PHONETIC_CATS = [
    { id: "linking", label: "连读 Linking", badge: "badge-teal" },
    { id: "reduction", label: "弱读与缩读 Reduction", badge: "badge-blue" },
    { id: "elision", label: "失爆与吞音 Elision", badge: "badge-amber" },
    { id: "flap", label: "美音闪音 Flap T", badge: "badge-purple" },
    { id: "assimilation", label: "同化与音变 Assimilation", badge: "badge-red" },
    { id: "stress", label: "重音・语调・近音", badge: "badge-green" }
  ];

  // View state
  let currentTestId = getInitialTestId();
  let currentView = "practice"; // practice | report | phonetics
  let practiceMode = "exam";    // exam (authentic 2026 TOEFL) | free (teacher list)
  let currentModule = "M1";     // M1 | M2 (for free mode)
  let reportFilter = "wrong";
  let reportModuleFilter = "ALL";
  let reportTypeFilter = "ALL";
  let phoneticScope = "wrong";
  let phoneticCatFilter = "ALL";

  // Authentic 2026 TOEFL Exam Simulator state
  const exam = {
    phase: "intro",          // intro | listening | answering | module_break
    modIdx: 0,               // 0 = M1, 1 = M2
    passIdx: 0,              // flattened passage index within current module
    qIdx: 0,                 // question index within current passage
    brSeconds: 15,           // suggested response window for BR (0 = unlimited)
    otherSeconds: 25,        // suggested response window for CON/ANN/Talk
    autoAdvance: false,      // strict auto-advance when response window hits 0
    modRemaining: { M1: 18 * 60, M2: 11 * 60 },
    qElapsed: 0,
    qRemaining: 15,
    timerId: null,
    audioPlaying: false
  };

  // Audio state
  const audioEl = document.getElementById("globalAudio");
  let activeAudioModule = null;
  let activeClip = null; // { module, start, end, label, onEnd }
  let isLooping = false;

  // Persistent state per test
  let allState = loadState();

  function getInitialTestId() {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("test");
    if (t && MANIFEST.some(m => m.id === t)) return t;
    return MANIFEST[0] ? MANIFEST[0].id : "1";
  }

  function ensureTestLoaded(tid, cb) {
    if (TESTS[tid]) {
      cb();
      return;
    }
    const sc = document.createElement("script");
    sc.src = `data/test${tid}.js`;
    sc.onload = () => cb();
    sc.onerror = () => showToast(`加载 TEST ${tid} 数据失败`);
    document.body.appendChild(sc);
  }

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allState));
    } catch (e) {
      console.warn("Failed to save state:", e);
    }
  }

  function getTestState() {
    if (!allState[currentTestId]) {
      allState[currentTestId] = {
        answers: {},
        flags: {},
        notes: {},
        markedPhonetics: {},
        submitted: false
      };
    }
    return allState[currentTestId];
  }

  function getTestData() {
    return TESTS[currentTestId];
  }

  function getModulePassages(mod) {
    const list = [];
    for (const sec of mod.sections) {
      for (const p of sec.passages) {
        list.push({ ...p, sectionType: sec.type, sectionTitle: sec.title, moduleId: mod.id });
      }
    }
    return list;
  }

  function getAllQuestions(testData) {
    const list = [];
    for (const mod of testData.modules) {
      for (const sec of mod.sections) {
        for (const p of sec.passages) {
          for (const q of p.questions) {
            list.push({
              ...q,
              moduleId: mod.id,
              sectionType: sec.type,
              sectionTitle: sec.title,
              passageId: p.id,
              passageTitle: p.title,
              passageStart: p.start,
              passageEnd: p.end,
              passageTranscript: p.transcript,
              passagePhonetics: p.phonetics || []
            });
          }
        }
      }
    }
    return list;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTranscriptWithHighlights(transcript, evidences) {
    let html = escapeHtml(transcript || "");
    const unique = [...new Set((evidences || []).filter(Boolean))];
    for (const ev of unique) {
      const escaped = escapeHtml(ev);
      if (escaped.length >= 6 && html.includes(escaped)) {
        html = html.replace(escaped, `<mark class="evidence-hl">${escaped}</mark>`);
      }
    }
    return html;
  }

  // ================= AUDIO ENGINE =================
  function loadModuleAudio(moduleId, autoPlay = false) {
    const testData = getTestData();
    const mod = testData.modules.find(m => m.id === moduleId);
    if (!mod) return;
    if (activeAudioModule !== moduleId || !audioEl.src) {
      activeAudioModule = moduleId;
      audioEl.src = mod.audioUrl;
      audioEl.load();
    }
    document.getElementById("audioModuleBadge").textContent = moduleId;
    if (!activeClip) {
      document.getElementById("audioNowPlaying").textContent = `TEST ${testData.id} · ${mod.title} 完整音频`;
      document.getElementById("audioClipHint").textContent = "自由拖动进度条，或点击题旁「▶ 听本段」精准定位";
    }
    if (autoPlay) {
      audioEl.play().catch(() => showToast("请点击播放按钮开始播放音频"));
    }
  }

  function playClip(moduleId, start, end, label, speed = null, onEnd = null) {
    const testData = getTestData();
    const mod = testData.modules.find(m => m.id === moduleId);
    if (!mod) return;

    if (speed !== null) {
      audioEl.playbackRate = speed;
      document.getElementById("speedSelect").value = String(speed);
    }

    activeClip = {
      module: moduleId,
      start: Number(start) || 0,
      end: Number(end) || null,
      label,
      onEnd,
      endedFired: false
    };
    document.getElementById("audioModuleBadge").textContent = moduleId;
    document.getElementById("audioNowPlaying").textContent = label;
    document.getElementById("audioClipHint").textContent =
      `切片区间 ${fmtTime(activeClip.start)} – ${activeClip.end ? fmtTime(activeClip.end) : "结束"}` +
      (isLooping && !onEnd ? " · 循环开启" : " · 播完自动暂停");

    const seekAndPlay = () => {
      audioEl.currentTime = activeClip.start;
      const p = audioEl.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          exam.audioPlaying = false;
          if (currentView === "practice" && practiceMode === "exam" && exam.phase === "listening") {
            renderAll();
          } else {
            showToast("浏览器拦截自动播放，请点击播放按钮");
          }
        });
      }
    };

    if (activeAudioModule !== moduleId || !audioEl.src) {
      activeAudioModule = moduleId;
      audioEl.src = mod.audioUrl;
      audioEl.addEventListener("canplay", seekAndPlay, { once: true });
      audioEl.load();
    } else if (audioEl.readyState >= 1) {
      seekAndPlay();
    } else {
      audioEl.addEventListener("canplay", seekAndPlay, { once: true });
    }
  }

  function playFullModule(moduleId) {
    activeClip = null;
    loadModuleAudio(moduleId, true);
    const testData = getTestData();
    const mod = testData.modules.find(m => m.id === moduleId);
    document.getElementById("audioNowPlaying").textContent = `TEST ${testData.id} · ${mod.title} 完整音频`;
    document.getElementById("audioClipHint").textContent = "整段模考连续播放模式";
  }

  function stopExamTimer() {
    if (exam.timerId) {
      clearInterval(exam.timerId);
      exam.timerId = null;
    }
  }

  function bindAudioEvents() {
    const btnPlay = document.getElementById("btnPlayPause");
    const btnRew = document.getElementById("btnRew");
    const btnFwd = document.getElementById("btnFwd");
    const btnLoop = document.getElementById("btnLoop");
    const seek = document.getElementById("audioSeek");
    const speedSel = document.getElementById("speedSelect");

    btnPlay.addEventListener("click", () => {
      if (!audioEl.src) loadModuleAudio(currentModule, true);
      else if (audioEl.paused) audioEl.play();
      else audioEl.pause();
    });

    btnRew.addEventListener("click", () => {
      if (!audioEl.src) return;
      audioEl.currentTime = Math.max(0, audioEl.currentTime - 5);
    });

    btnFwd.addEventListener("click", () => {
      if (!audioEl.src) return;
      audioEl.currentTime = Math.min(audioEl.duration || 9999, audioEl.currentTime + 5);
    });

    btnLoop.addEventListener("click", () => {
      isLooping = !isLooping;
      btnLoop.textContent = isLooping ? "🔁 循环: 开" : "🔁 循环: 关";
      btnLoop.classList.toggle("active", isLooping);
      if (activeClip) {
        document.getElementById("audioClipHint").textContent =
          `切片区间 ${fmtTime(activeClip.start)} – ${activeClip.end ? fmtTime(activeClip.end) : "结束"}` +
          (isLooping ? " · 循环开启" : " · 播完自动暂停");
      }
    });

    speedSel.addEventListener("change", () => {
      audioEl.playbackRate = parseFloat(speedSel.value);
    });

    seek.addEventListener("input", () => {
      if (audioEl.duration) {
        audioEl.currentTime = (parseFloat(seek.value) / 100) * audioEl.duration;
      }
    });

    audioEl.addEventListener("play", () => {
      btnPlay.textContent = "⏸";
      exam.audioPlaying = true;
      const wb = document.getElementById("examWaveBars");
      if (wb) wb.classList.remove("paused");
      const mp = document.getElementById("btnManualPlayExam");
      if (mp) mp.style.display = "none";
    });

    audioEl.addEventListener("pause", () => {
      btnPlay.textContent = "▶";
      exam.audioPlaying = false;
      const wb = document.getElementById("examWaveBars");
      if (wb) wb.classList.add("paused");
    });

    audioEl.addEventListener("ended", () => {
      btnPlay.textContent = "▶";
      exam.audioPlaying = false;
      if (activeClip && activeClip.onEnd && !activeClip.endedFired) {
        activeClip.endedFired = true;
        const cb = activeClip.onEnd;
        activeClip = null;
        cb();
      }
    });

    audioEl.addEventListener("timeupdate", () => {
      const cur = audioEl.currentTime || 0;
      const dur = audioEl.duration || 0;
      document.getElementById("timeCurrent").textContent = fmtTime(cur);
      document.getElementById("timeDuration").textContent = fmtTime(dur);
      if (dur > 0) {
        seek.value = ((cur / dur) * 100).toFixed(2);
      }

      // Update live clip progress bar in Exam Listening Stage
      if (activeClip && currentView === "practice" && practiceMode === "exam" && exam.phase === "listening") {
        const clipLen = Math.max(0.5, (activeClip.end || dur) - activeClip.start);
        const clipElapsed = Math.max(0, Math.min(clipLen, cur - activeClip.start));
        const pct = Math.min(100, Math.round((clipElapsed / clipLen) * 100));
        const bar = document.getElementById("examClipFill");
        const lbl = document.getElementById("examClipTime");
        if (bar) bar.style.width = pct + "%";
        if (lbl) lbl.textContent = `${fmtTime(clipElapsed)} / ${fmtTime(clipLen)}`;
      }

      if (activeClip && activeClip.end && cur >= activeClip.end) {
        if (activeClip.onEnd && !activeClip.endedFired) {
          activeClip.endedFired = true;
          audioEl.pause();
          const cb = activeClip.onEnd;
          activeClip = null;
          cb();
        } else if (isLooping && !activeClip.onEnd) {
          audioEl.currentTime = activeClip.start;
          audioEl.play();
        } else {
          audioEl.pause();
        }
      }
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName || "").toLowerCase();
      if (tag === "textarea" || tag === "input" || tag === "select") return;

      if (currentView === "practice" && practiceMode === "exam") {
        if (exam.phase === "answering") {
          const keyMap = { KeyA: "A", KeyB: "B", KeyC: "C", KeyD: "D", Digit1: "A", Digit2: "B", Digit3: "C", Digit4: "D" };
          if (keyMap[e.code]) {
            e.preventDefault();
            const q = getCurrentExamQuestion();
            if (q) {
              const st = getTestState();
              st.answers[q.qid] = keyMap[e.code];
              saveState();
              renderAll();
            }
          } else if (e.code === "Enter") {
            e.preventDefault();
            advanceExamQuestion();
          }
        }
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        btnPlay.click();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        btnRew.click();
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        btnFwd.click();
      }
    });
  }

  // ================= EXAM SIMULATOR LOGIC =================
  function getCurrentExamPassage() {
    const testData = getTestData();
    const mod = testData.modules[exam.modIdx];
    if (!mod) return null;
    const passages = getModulePassages(mod);
    return passages[exam.passIdx] || null;
  }

  function getCurrentExamQuestion() {
    const p = getCurrentExamPassage();
    if (!p) return null;
    return p.questions[exam.qIdx] || null;
  }

  function startExamFromBeginning(modIdx = 0) {
    stopExamTimer();
    exam.modIdx = modIdx;
    exam.passIdx = 0;
    exam.qIdx = 0;
    if (modIdx === 0) {
      exam.modRemaining = { M1: 18 * 60, M2: 11 * 60 };
    }
    enterExamListeningPhase();
  }

  function enterExamListeningPhase() {
    stopExamTimer();
    exam.phase = "listening";
    exam.qIdx = 0;
    const testData = getTestData();
    const mod = testData.modules[exam.modIdx];
    const p = getCurrentExamPassage();
    if (!p) {
      handleExamModuleComplete();
      return;
    }
    renderAll();
    // Play this passage/BR clip ONCE at 1.0x speed, then automatically pause and reveal options!
    playClip(
      mod.id,
      p.start,
      p.end,
      `${mod.id} · ${p.title}`,
      1.0,
      () => {
        enterExamAnsweringPhase();
      }
    );
  }

  function enterExamAnsweringPhase() {
    stopExamTimer();
    exam.phase = "answering";
    const p = getCurrentExamPassage();
    const isBR = p && p.sectionType === "BR";
    const limit = isBR ? exam.brSeconds : exam.otherSeconds;
    exam.qElapsed = 0;
    exam.qRemaining = limit;

    renderAll();

    const modId = getTestData().modules[exam.modIdx].id;
    exam.timerId = setInterval(() => {
      if (currentView !== "practice" || practiceMode !== "exam" || exam.phase !== "answering") {
        stopExamTimer();
        return;
      }
      exam.qElapsed++;
      if (exam.modRemaining[modId] > 0) {
        exam.modRemaining[modId]--;
      }
      if (limit > 0) {
        exam.qRemaining = limit - exam.qElapsed;
      }

      // Lightweight DOM update for timers (no full re-render jitter)
      const modEl = document.getElementById("examModTimer");
      if (modEl) modEl.textContent = fmtTime(exam.modRemaining[modId]);

      const respBar = document.getElementById("responseCountdownBar");
      const respVal = document.getElementById("responseCountdownVal");
      if (respVal) {
        if (limit === 0) {
          respVal.textContent = `已用时 ${exam.qElapsed}s（不限时）`;
        } else if (exam.qRemaining >= 0) {
          respVal.textContent = `剩余留白作答时间：${exam.qRemaining} 秒`;
        } else {
          respVal.textContent = `已超出建议留白 ${Math.abs(exam.qRemaining)} 秒（请尽快点击 Next →）`;
          if (respBar) respBar.classList.add("overtime");
        }
      }

      if (limit > 0 && exam.autoAdvance && exam.qRemaining <= 0) {
        showToast("留白时间到，自动进入下一题");
        advanceExamQuestion();
      }
    }, 1000);
  }

  function advanceExamQuestion() {
    stopExamTimer();
    audioEl.pause();
    activeClip = null;
    const testData = getTestData();
    const mod = testData.modules[exam.modIdx];
    const passages = getModulePassages(mod);
    const p = passages[exam.passIdx];

    if (p && exam.qIdx + 1 < p.questions.length) {
      // More questions in the same passage (CON / ANN / Talk)
      exam.qIdx++;
      enterExamAnsweringPhase();
    } else if (exam.passIdx + 1 < passages.length) {
      // Next passage / next BR item -> play its audio first!
      exam.passIdx++;
      exam.qIdx = 0;
      enterExamListeningPhase();
    } else {
      handleExamModuleComplete();
    }
  }

  function handleExamModuleComplete() {
    stopExamTimer();
    audioEl.pause();
    activeClip = null;
    const testData = getTestData();
    if (exam.modIdx + 1 < testData.modules.length) {
      exam.phase = "module_break";
      renderAll();
    } else {
      // All modules done -> submit & show report!
      handleSubmitTest();
    }
  }

  // ================= SCORING & DIAGNOSTICS =================
  function computeStats(testData, state) {
    const allQ = getAllQuestions(testData);
    let answered = 0, correct = 0, wrong = 0;
    const byModule = { M1: { total: 0, correct: 0, answered: 0 }, M2: { total: 0, correct: 0, answered: 0 } };
    const byType = {
      BR: { total: 0, correct: 0 },
      CON: { total: 0, correct: 0 },
      ANN: { total: 0, correct: 0 },
      Talk: { total: 0, correct: 0 }
    };

    for (const q of allQ) {
      const ua = state.answers[q.qid];
      const isRight = ua && ua === q.answer;
      byModule[q.moduleId].total++;
      byType[q.sectionType].total++;
      if (ua) {
        answered++;
        byModule[q.moduleId].answered++;
        if (isRight) {
          correct++;
          byModule[q.moduleId].correct++;
          byType[q.sectionType].correct++;
        } else {
          wrong++;
        }
      }
    }

    const accuracy = allQ.length ? Math.round((correct / allQ.length) * 100) : 0;
    const toefl30 = Math.round((correct / allQ.length) * 30);
    const band6 = accuracy >= 93 ? "6.0" : accuracy >= 85 ? "5.5" : accuracy >= 76 ? "5.0" : accuracy >= 66 ? "4.5" : accuracy >= 55 ? "4.0" : accuracy >= 42 ? "3.5" : "3.0";

    return { total: allQ.length, answered, correct, wrong, unanswered: allQ.length - answered, accuracy, toefl30, band6, byModule, byType, allQ };
  }

  function getCatMeta(catId) {
    return PHONETIC_CATS.find(c => c.id === catId) || { id: catId, label: catId, badge: "badge-teal" };
  }

  // ================= RENDERERS =================
  function renderTopSelector() {
    const sel = document.getElementById("testSelect");
    sel.innerHTML = "";
    for (const item of MANIFEST) {
      const opt = document.createElement("option");
      opt.value = item.id;
      const mParts = [];
      if (item.modules.M1) mParts.push(`M1:${item.modules.M1}`);
      if (item.modules.M2) mParts.push(`M2:${item.modules.M2}`);
      opt.textContent = `${item.title} (${item.total}题 · ${mParts.join(" + ")})`;
      if (item.id === currentTestId) opt.selected = true;
      sel.appendChild(opt);
    }
  }

  function renderTabs() {
    document.querySelectorAll(".view-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === currentView);
    });
  }

  function renderAll() {
    const testData = getTestData();
    if (!testData) return;
    if (!testData.modules.some(m => m.id === currentModule)) {
      currentModule = testData.modules[0].id;
    }
    const modDesc = testData.modules.map(m => `${m.title} (${m.questionCount}题)`).join(" + ");
    const totQ = testData.modules.reduce((s, m) => s + m.questionCount, 0);
    document.getElementById("testSubtitle").textContent =
      `TEST ${testData.id} · ${modDesc} · 共 ${totQ} 题`;
    renderTabs();

    const layout = document.querySelector(".main-layout");
    const dock = document.getElementById("audioDock");
    const isFocusedExam = currentView === "practice" && practiceMode === "exam";
    layout.classList.toggle("exam-focused", isFocusedExam);
    dock.style.display = isFocusedExam ? "none" : "block";

    if (currentView === "practice") {
      if (practiceMode === "exam") {
        renderExamSimulatorView(testData);
      } else {
        renderFreePracticeView(testData);
      }
    } else if (currentView === "report") {
      stopExamTimer();
      renderReportView(testData);
    } else {
      stopExamTimer();
      renderPhoneticsView(testData);
    }

    if (!isFocusedExam) {
      renderSidebar(testData);
    }
  }

  // ---------- VIEW 1A: AUTHENTIC 2026 TOEFL EXAM MODE ----------
  function renderExamSimulatorView(testData) {
    const state = getTestState();
    const main = document.getElementById("mainContent");
    const mod = testData.modules[exam.modIdx];
    const p = getCurrentExamPassage();
    const q = getCurrentExamQuestion();

    // Top mode switch bar
    let html = `
      <div class="module-bar">
        <div class="module-pills">
          <button class="pill-btn active" data-pmode="exam">🎯 真实新托福机考模式</button>
          <button class="pill-btn" data-pmode="free">📖 教研自由列表模式</button>
        </div>
        <div class="audio-chip-group">
          <button class="btn btn-sm" id="btnExamPreviewAnalysis">👁️ 直接看解析预览</button>
        </div>
      </div>
    `;

    if (exam.phase === "intro") {
      html += `
        <div class="exam-shell">
          <div class="exam-topbar">
            <div class="exam-topbar-left">
              <span class="exam-pill">2026 NEW TOEFL iBT</span>
              <span class="exam-progress-text">TEST ${testData.id} · Listening Section 模拟考场</span>
            </div>
            <div class="exam-timers">
              <span class="timer-chip">⏱ ${testData.modules.map(m => `${m.id} ${m.id === "M1" ? "18:00" : "11:00"}`).join(" + ")}</span>
            </div>
          </div>

          <div class="exam-body" style="text-align:center;">
            <div style="font-size:42px;margin-bottom:8px;">🎧</div>
            <h2 style="font-size:21px;margin-bottom:6px;">严格遵循 2026 新托福听力机考规则</h2>
            <p style="font-size:13.5px;color:var(--ink-muted);max-width:600px;margin:0 auto;">
              本模式彻底修复连播音频无留白的问题，还原真实机考的<strong>「先听音 → 自动暂停留白作答 → 单向 Next 推进」</strong>完整流程。
            </p>

            <div class="exam-intro-grid">
              <div class="exam-intro-card">
                <strong>1. 先听后做 · 音频仅播 1 次</strong>
                听音阶段隐藏选项，专注盲听记笔记；音频播完后自动暂停，再弹出选项。
              </div>
              <div class="exam-intro-card">
                <strong>2. 每题独立留白作答时间</strong>
                BR 每题播完自动停住留白（默认 15 秒）；CON/ANN/Talk 整段播完后逐题弹出作答。
              </div>
              <div class="exam-intro-card">
                <strong>3. 严格单向 · 不可回退</strong>
                与真实机考一致，点 Next 后不可返回修改；听音时自动暂停模块倒计时。
              </div>
              <div class="exam-intro-card">
                <strong>4. 交卷即出双维度诊断</strong>
                做完 Module 1 + 2 自动生成「错题解析（定位句+干扰项）」与「错音分析」。
              </div>
            </div>

            <div class="card" style="background:var(--surface-alt);text-align:left;margin-bottom:20px;">
              <div class="exam-settings-row" style="justify-content:space-between;">
                <div class="exam-settings-row">
                  <label><strong>BR 留白建议时长：</strong></label>
                  <select id="selBrSec">
                    <option value="10" ${exam.brSeconds === 10 ? "selected" : ""}>10 秒（高压训练）</option>
                    <option value="15" ${exam.brSeconds === 15 ? "selected" : ""}>15 秒（官方推荐）</option>
                    <option value="20" ${exam.brSeconds === 20 ? "selected" : ""}>20 秒（宽松）</option>
                    <option value="0" ${exam.brSeconds === 0 ? "selected" : ""}>不限时长（手动 Next）</option>
                  </select>
                </div>
                <div class="exam-settings-row">
                  <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
                    <input type="checkbox" id="chkAutoAdv" ${exam.autoAdvance ? "checked" : ""} />
                    <span>留白倒计时归零自动跳下一题</span>
                  </label>
                </div>
              </div>
            </div>

            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              ${testData.modules.map((m, idx) => `
                <button class="btn ${idx === 0 ? "btn-primary" : ""}" style="padding:11px ${idx === 0 ? "26px" : "18px"};font-size:${idx === 0 ? "15px" : "14px"};" data-start-mod-idx="${idx}">
                  ${idx === 0 ? `▶ 开始 ${m.title}（${m.questionCount} 题）` : `直接从 ${m.title} 开始（${m.questionCount} 题）`}
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      `;
    } else if (exam.phase === "module_break") {
      const m1Qs = getAllQuestions(testData).filter(x => x.moduleId === "M1");
      const m1Ans = m1Qs.filter(x => state.answers[x.qid]).length;
      html += `
        <div class="exam-shell">
          <div class="exam-topbar">
            <div class="exam-topbar-left">
              <span class="exam-pill">MODULE 1 完成</span>
              <span class="exam-progress-text">即将进入 Module 2</span>
            </div>
          </div>
          <div class="exam-body" style="text-align:center;">
            <div style="font-size:44px;margin-bottom:10px;">✅</div>
            <h2 style="font-size:20px;margin-bottom:8px;">Module 1 已完成（已作答 ${m1Ans} / 32 题）</h2>
            <p style="font-size:14px;color:var(--ink-muted);max-width:520px;margin:0 auto 22px;">
              按照 2026 新托福两阶段自适应结构，接下来进入 <strong>Module 2（共 15 题：BR 3 题 + CON 4 题 + Talk 8 题）</strong>。准备好后点击下方按钮开始。
            </p>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <button class="btn btn-primary" style="padding:11px 26px;font-size:15px;" id="btnBeginM2">▶ 进入 Module 2（15 题）</button>
              <button class="btn" id="btnSubmitEarly">提前交卷看 M1 解析</button>
            </div>
          </div>
        </div>
      `;
    } else if (exam.phase === "listening" && p) {
      const qRange = p.questions.length === 1
        ? `Question ${p.questions[0].num} of ${mod.questionCount}`
        : `Questions ${p.questions[0].num}–${p.questions[p.questions.length - 1].num} of ${mod.questionCount}`;
      const clipLen = Math.max(1, (p.end || 0) - (p.start || 0));

      html += `
        <div class="exam-shell">
          <div class="exam-topbar">
            <div class="exam-topbar-left">
              <span class="exam-pill">${mod.id} · ${p.sectionType}</span>
              <span class="exam-progress-text">${qRange}</span>
            </div>
            <div class="exam-timers">
              <span class="timer-chip paused" title="播音期间暂停计时">⏸ 答题时钟暂停 · ${fmtTime(exam.modRemaining[mod.id])}</span>
            </div>
          </div>
          <div class="exam-rule-strip">
            <span>🎧 正在播放音频（仅播 1 次）· 听音阶段隐藏选项，播完后自动进入留白作答</span>
            <span>不可回退</span>
          </div>
          <div class="exam-body">
            <div class="listening-stage">
              <div class="listening-avatar">${SECTION_ICONS[p.sectionType] || "🎧"}</div>
              <h2 style="font-size:18px;margin-bottom:4px;">${escapeHtml(TYPE_LABELS[p.sectionType])}</h2>
              <p style="font-size:13.5px;color:var(--ink-muted);">
                ${p.sectionType === "BR"
                  ? "请专注听这一句英文，播完后立即弹出 4 个回应选项并留出作答时间。"
                  : "请专注盲听并记笔记，整段音频播完后将逐题展示对应题目。"}
              </p>

              <div class="wave-bars ${exam.audioPlaying ? "" : "paused"}" id="examWaveBars">
                <span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span>
                <span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span>
              </div>

              <div class="clip-progress-box">
                <div class="progress-bar-bg" style="height:10px;margin-bottom:6px;">
                  <div class="progress-bar-fill" id="examClipFill" style="width:0%;"></div>
                </div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--ink-muted);" id="examClipTime">
                  00:00 / ${fmtTime(clipLen)}
                </div>
              </div>

              ${!exam.audioPlaying ? `
                <button class="btn btn-primary" id="btnManualPlayExam" style="margin-top:6px;">▶ 点击播放本段音频</button>
              ` : ""}
            </div>
          </div>
          <div class="exam-footer">
            <span style="font-size:12.5px;color:var(--ink-muted);">播完将自动暂停并弹出题目</span>
            <button class="btn btn-sm btn-ghost" id="btnSkipAudioToAns">跳过余音直接作答 →</button>
          </div>
        </div>
      `;
    } else if (exam.phase === "answering" && p && q) {
      const ua = state.answers[q.qid];
      const flagged = !!state.flags[q.qid];
      const isBR = p.sectionType === "BR";
      const limit = isBR ? exam.brSeconds : exam.otherSeconds;
      const isLastOverall =
        exam.modIdx === testData.modules.length - 1 &&
        exam.passIdx === getModulePassages(mod).length - 1 &&
        exam.qIdx === p.questions.length - 1;

      html += `
        <div class="exam-shell">
          <div class="exam-topbar">
            <div class="exam-topbar-left">
              <span class="exam-pill">${mod.id} · ${p.sectionType}</span>
              <span class="exam-progress-text">Question ${q.num} of ${mod.questionCount}</span>
            </div>
            <div class="exam-timers">
              <span class="timer-chip ${exam.modRemaining[mod.id] < 120 ? "danger" : ""}" title="模块剩余答题时间">
                ⏱ ${mod.id} 剩余 <span id="examModTimer">${fmtTime(exam.modRemaining[mod.id])}</span>
              </span>
            </div>
          </div>
          <div class="exam-rule-strip">
            <span>✍️ 留白作答阶段 · 音频已自动暂停（按键盘 A/B/C/D 选答，Enter 进下一题）</span>
            <span>严格单向 · 不可回退</span>
          </div>

          <div class="exam-body" style="justify-content:flex-start;">
            <div class="response-countdown-bar" id="responseCountdownBar">
              <span>
                ⏳ <strong id="responseCountdownVal">
                  ${limit === 0 ? `已用时 ${exam.qElapsed}s（不限时）` : `剩余留白作答时间：${exam.qRemaining} 秒`}
                </strong>
              </span>
              <span style="font-size:12px;color:var(--ink-muted);">
                ${isBR ? "听音选答 · 选好后点 Next 自动播下一题" : `本段第 ${exam.qIdx + 1} / ${p.questions.length} 题`}
              </span>
            </div>

            <div class="q-head" style="margin-bottom:16px;">
              <div class="q-stem" style="font-size:17px;">
                <span class="q-num">${q.num}</span>
                ${q.stem ? escapeHtml(q.stem) : "Choose the best response to the statement or question you just heard."}
              </div>
              <button class="btn btn-sm btn-amber ${flagged ? "active" : ""}" id="btnExamFlag">
                ${flagged ? "★ 已存疑" : "☆ 标存疑"}
              </button>
            </div>

            <div class="options-grid" style="gap:10px;">
              ${["A", "B", "C", "D"].map(letter => `
                <button class="opt-btn ${ua === letter ? "selected" : ""}" data-exam-choose="${letter}" style="padding:13px 16px;font-size:15px;">
                  <span class="opt-letter">${letter}</span>
                  <span>${escapeHtml(q.options[letter])}</span>
                </button>
              `).join("")}
            </div>
          </div>

          <div class="exam-footer">
            <span id="examFooterHint" style="font-size:12.5px;color:var(--ink-muted);">
              ${ua ? `已选择 <strong>${ua}</strong> 项，确认后点击右侧 Next（不可返回修改）` : "请选择一个选项后点击 Next"}
            </span>
            <div class="audio-chip-group">
              <button class="btn btn-primary" style="padding:9px 22px;font-size:14px;" id="btnExamNext">
                ${isLastOverall ? "✅ 完成整套并交卷" : "Next →"}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    main.innerHTML = html;
    bindExamActions();
  }

  function bindExamActions() {
    document.querySelectorAll("[data-pmode]").forEach(btn => {
      btn.addEventListener("click", () => {
        stopExamTimer();
        audioEl.pause();
        activeClip = null;
        practiceMode = btn.dataset.pmode;
        renderAll();
      });
    });

    const btnPrev = document.getElementById("btnExamPreviewAnalysis");
    if (btnPrev) {
      btnPrev.addEventListener("click", () => {
        stopExamTimer();
        audioEl.pause();
        const st = getTestState();
        st.submitted = true;
        saveState();
        reportFilter = "all";
        currentView = "report";
        renderAll();
      });
    }

    const selBr = document.getElementById("selBrSec");
    if (selBr) selBr.addEventListener("change", () => { exam.brSeconds = parseInt(selBr.value, 10); });

    const chkAuto = document.getElementById("chkAutoAdv");
    if (chkAuto) chkAuto.addEventListener("change", () => { exam.autoAdvance = chkAuto.checked; });

    document.querySelectorAll("[data-start-mod-idx]").forEach(btn => {
      btn.addEventListener("click", () => startExamFromBeginning(parseInt(btn.dataset.startModIdx, 10)));
    });

    const btnBeginM2 = document.getElementById("btnBeginM2");
    if (btnBeginM2) btnBeginM2.addEventListener("click", () => startExamFromBeginning(1));

    const btnEarly = document.getElementById("btnSubmitEarly");
    if (btnEarly) btnEarly.addEventListener("click", handleSubmitTest);

    const btnManPlay = document.getElementById("btnManualPlayExam");
    if (btnManPlay) {
      btnManPlay.addEventListener("click", () => {
        const mod = getTestData().modules[exam.modIdx];
        const p = getCurrentExamPassage();
        if (p) {
          playClip(mod.id, p.start, p.end, `${mod.id} · ${p.title}`, 1.0, () => enterExamAnsweringPhase());
        }
      });
    }

    const btnSkip = document.getElementById("btnSkipAudioToAns");
    if (btnSkip) {
      btnSkip.addEventListener("click", () => {
        audioEl.pause();
        activeClip = null;
        enterExamAnsweringPhase();
      });
    }

    document.querySelectorAll("[data-exam-choose]").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = getCurrentExamQuestion();
        if (!q) return;
        const st = getTestState();
        st.answers[q.qid] = btn.dataset.examChoose;
        saveState();
        // Update option visuals in place without resetting timer
        document.querySelectorAll("[data-exam-choose]").forEach(b => {
          b.classList.toggle("selected", b.dataset.examChoose === btn.dataset.examChoose);
        });
        const fh = document.getElementById("examFooterHint");
        if (fh) fh.innerHTML = `已选择 <strong>${btn.dataset.examChoose}</strong> 项，确认后点击右侧 Next（不可返回修改）`;
      });
    });

    const btnFlag = document.getElementById("btnExamFlag");
    if (btnFlag) {
      btnFlag.addEventListener("click", () => {
        const q = getCurrentExamQuestion();
        if (!q) return;
        const st = getTestState();
        if (st.flags[q.qid]) delete st.flags[q.qid];
        else st.flags[q.qid] = true;
        saveState();
        btnFlag.classList.toggle("active", !!st.flags[q.qid]);
        btnFlag.textContent = st.flags[q.qid] ? "★ 已存疑" : "☆ 标存疑";
      });
    }

    const btnNext = document.getElementById("btnExamNext");
    if (btnNext) btnNext.addEventListener("click", advanceExamQuestion);
  }

  // ---------- VIEW 1B: FREE TEACHER RESEARCH LIST MODE ----------
  function renderFreePracticeView(testData) {
    const state = getTestState();
    const mod = testData.modules.find(m => m.id === currentModule);
    const main = document.getElementById("mainContent");

    let html = `
      <div class="module-bar">
        <div class="module-pills">
          <button class="pill-btn" data-pmode="exam">🎯 真实新托福机考模式</button>
          <button class="pill-btn active" data-pmode="free">📖 教研自由列表模式</button>
        </div>
        <div class="module-pills">
          ${testData.modules.map(m => `
            <button class="pill-btn ${m.id === currentModule ? "active" : ""}" data-switch-mod="${m.id}">
              ${m.title} (${m.questionCount}题)
            </button>
          `).join("")}
        </div>
        <div class="audio-chip-group">
          <button class="btn btn-primary" data-play-full="${mod.id}">▶ 播放 ${mod.id} 整段原音</button>
          ${!state.submitted
            ? `<button class="btn" id="btnPreviewAnalysis">👁️ 教研预览解析</button>`
            : `<button class="btn btn-amber" id="btnJumpReport">📊 查看成绩与解析</button>`
          }
        </div>
      </div>
    `;

    for (const sec of mod.sections) {
      html += `
        <div class="section-header">
          <div>
            <h2>${escapeHtml(sec.title)}</h2>
            <div class="section-desc">${escapeHtml(sec.desc)}</div>
          </div>
          <span class="badge badge-teal">${sec.type}</span>
        </div>
      `;

      for (const p of sec.passages) {
        const isSingleBR = sec.type === "BR";
        html += `<div class="passage-block" id="passage-${p.id}">`;
        if (!isSingleBR) {
          html += `
            <div class="passage-top">
              <div class="passage-title">🎧 ${escapeHtml(p.title)}</div>
              <div class="audio-chip-group">
                <button class="btn btn-sm btn-primary" data-play-clip="${mod.id}|${p.start}|${p.end}|${escapeHtml(p.title)}|1">▶ 听本段 (${fmtTime(p.start)}–${fmtTime(p.end)})</button>
                <button class="btn btn-sm" data-play-clip="${mod.id}|${p.start}|${p.end}|${escapeHtml(p.title)} (0.75x)|0.75">🐢 0.75x</button>
              </div>
            </div>
          `;
        }

        for (const q of p.questions) {
          const ua = state.answers[q.qid];
          const flagged = !!state.flags[q.qid];
          html += `
            <div class="question-item" id="q-${q.qid}">
              <div class="q-head">
                <div class="q-stem">
                  <span class="q-num">${q.num}</span>
                  ${q.stem ? escapeHtml(q.stem) : '<span style="color:var(--ink-muted);font-weight:500;">听音频并选择最恰当的回应 (Listen and Choose a Response)</span>'}
                </div>
                <div class="q-actions">
                  ${isSingleBR ? `
                    <button class="btn btn-sm btn-primary" data-play-clip="${mod.id}|${p.start}|${p.end}|${mod.id} Q${q.num}|1">▶ 听本题</button>
                    <button class="btn btn-sm" data-play-clip="${mod.id}|${p.start}|${p.end}|${mod.id} Q${q.num} (0.75x)|0.75">🐢</button>
                  ` : ""}
                  <button class="btn btn-sm btn-amber ${flagged ? "active" : ""}" data-flag="${q.qid}" title="标记存疑">
                    ${flagged ? "★ 已存疑" : "☆ 存疑"}
                  </button>
                </div>
              </div>
              <div class="options-grid">
                ${["A", "B", "C", "D"].map(letter => {
                  const text = q.options[letter];
                  let cls = "opt-btn";
                  if (state.submitted) {
                    if (letter === q.answer) cls += " correct";
                    else if (ua === letter && letter !== q.answer) cls += " wrong";
                  } else if (ua === letter) {
                    cls += " selected";
                  }
                  return `
                    <button class="${cls}" data-choose="${q.qid}|${letter}">
                      <span class="opt-letter">${letter}</span>
                      <span>${escapeHtml(text)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }
        html += `</div>`;
      }
    }

    html += `
      <div class="card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
        <div>
          <strong>${mod.id === "M1" ? "已完成 Module 1？" : "已完成整套 TEST 1？"}</strong>
          <div style="font-size:12.5px;color:var(--ink-muted);">
            ${mod.id === "M1" ? "接下来可切换到 Module 2 继续作答，或直接交卷生成解析报告。" : "点击右侧交卷按钮，即时生成错题解析与错音诊断报告。"}
          </div>
        </div>
        <div class="audio-chip-group">
          ${mod.id === "M1" ? `<button class="btn" data-switch-mod="M2">前往 Module 2 →</button>` : `<button class="btn" data-switch-mod="M1">← 返回 Module 1</button>`}
          <button class="btn btn-primary" id="btnSubmitBottom">✅ 交卷并生成解析报告</button>
        </div>
      </div>
    `;

    main.innerHTML = html;
    bindFreePracticeActions();
  }

  function bindFreePracticeActions() {
    document.querySelectorAll("[data-pmode]").forEach(btn => {
      btn.addEventListener("click", () => {
        audioEl.pause();
        activeClip = null;
        practiceMode = btn.dataset.pmode;
        exam.phase = "intro";
        renderAll();
      });
    });

    document.querySelectorAll("[data-switch-mod]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentModule = btn.dataset.switchMod;
        loadModuleAudio(currentModule, false);
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-play-full]").forEach(btn => {
      btn.addEventListener("click", () => playFullModule(btn.dataset.playFull));
    });

    document.querySelectorAll("[data-play-clip]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [mod, start, end, label, spd] = btn.dataset.playClip.split("|");
        playClip(mod, parseFloat(start), parseFloat(end), label, parseFloat(spd));
      });
    });

    document.querySelectorAll("[data-choose]").forEach(btn => {
      btn.addEventListener("click", () => {
        const state = getTestState();
        const [qid, letter] = btn.dataset.choose.split("|");
        state.answers[qid] = letter;
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll("[data-flag]").forEach(btn => {
      btn.addEventListener("click", () => {
        const state = getTestState();
        const qid = btn.dataset.flag;
        if (state.flags[qid]) delete state.flags[qid];
        else state.flags[qid] = true;
        saveState();
        renderAll();
      });
    });

    const btnPrev = document.getElementById("btnPreviewAnalysis");
    if (btnPrev) {
      btnPrev.addEventListener("click", () => {
        const state = getTestState();
        state.submitted = true;
        saveState();
        reportFilter = "all";
        currentView = "report";
        renderAll();
        showToast("已开启教研解析模式（可随时切回做题）");
      });
    }

    const btnJump = document.getElementById("btnJumpReport");
    if (btnJump) {
      btnJump.addEventListener("click", () => {
        currentView = "report";
        renderAll();
      });
    }

    const btnSub = document.getElementById("btnSubmitBottom");
    if (btnSub) btnSub.addEventListener("click", handleSubmitTest);
  }

  function handleSubmitTest() {
    stopExamTimer();
    audioEl.pause();
    activeClip = null;
    const testData = getTestData();
    const state = getTestState();
    const stats = computeStats(testData, state);
    state.submitted = true;
    saveState();
    reportFilter = stats.wrong > 0 ? "wrong" : "all";
    phoneticScope = stats.wrong > 0 ? "wrong" : "all";
    currentView = "report";
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(`已交卷！总正确 ${stats.correct}/${stats.total} 题 (${stats.accuracy}%)`);
  }

  // ---------- VIEW 2: REPORT & ERROR ANALYSIS ----------
  function renderReportView(testData) {
    const state = getTestState();
    const stats = computeStats(testData, state);
    const main = document.getElementById("mainContent");

    const typeEntries = Object.entries(stats.byType).map(([k, v]) => ({
      key: k,
      label: TYPE_LABELS[k],
      pct: v.total ? Math.round((v.correct / v.total) * 100) : 0,
      ...v
    }));
    const weakest = [...typeEntries].sort((a, b) => a.pct - b.pct)[0];

    let html = `
      <div class="card">
        <div class="card-header">
          <div>
            <h2 style="font-size:18px;">📊 TEST ${testData.id} 模考成绩与题型诊断</h2>
            <p style="font-size:12.5px;color:var(--ink-muted);">
              ${state.submitted ? "已交卷评分 · 以下为你逐题拆解正解逻辑、干扰项陷阱与错音现象" : "尚未交卷 · 当前展示预览数据，点击右侧「交卷评分」锁定成绩"}
            </p>
          </div>
          <div class="audio-chip-group">
            <button class="btn btn-primary" id="btnGoPhonetics">🎙️ 查看错音诊断汇总</button>
            <button class="btn" id="btnExportMd">📥 导出复盘报告 (.md)</button>
          </div>
        </div>

        <div class="score-hero">
          <div class="stat-box">
            <div class="stat-label">总正确题数</div>
            <div class="stat-value">${stats.correct} <span style="font-size:15px;color:var(--ink-muted);">/ ${stats.total}</span></div>
            <div class="stat-sub">正确率 ${stats.accuracy}% · 错 ${stats.wrong} 题 / 未答 ${stats.unanswered} 题</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">预估新托福档位</div>
            <div class="stat-value">Band ${stats.band6}</div>
            <div class="stat-sub">换算传统 30 分制 ≈ ${stats.toefl30} / 30</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">Module 1</div>
            <div class="stat-value">${stats.byModule.M1.correct}<span style="font-size:15px;color:var(--ink-muted);"> / ${stats.byModule.M1.total}</span></div>
            <div class="stat-sub">${stats.byModule.M1.total ? `正确率 ${Math.round((stats.byModule.M1.correct / stats.byModule.M1.total) * 100)}%` : "本套不含 M1"}</div>
          </div>
          <div class="stat-box">
            <div class="stat-label">Module 2</div>
            <div class="stat-value">${stats.byModule.M2.correct}<span style="font-size:15px;color:var(--ink-muted);"> / ${stats.byModule.M2.total}</span></div>
            <div class="stat-sub">${stats.byModule.M2.total ? `正确率 ${Math.round((stats.byModule.M2.correct / stats.byModule.M2.total) * 100)}%` : "本套不含 M2"}</div>
          </div>
        </div>

        <div class="type-bars">
          ${typeEntries.map(t => `
            <div class="type-row">
              <strong>${t.label}</strong>
              <div class="progress-bar-bg">
                <div class="progress-bar-fill" style="width:${t.pct}%;background:${t.pct >= 80 ? "var(--green)" : t.pct >= 60 ? "var(--amber-border)" : "var(--red)"};"></div>
              </div>
              <span style="text-align:right;font-weight:700;">${t.correct}/${t.total} (${t.pct}%)</span>
            </div>
          `).join("")}
        </div>
        ${stats.answered > 0 ? `
          <div style="margin-top:14px;padding:10px 14px;border-radius:8px;background:var(--amber-bg);font-size:13px;color:var(--amber);">
            💡 <strong>薄弱题型提示：</strong>本次得分率最低的题型为 <strong>${weakest.label}</strong>（${weakest.correct}/${weakest.total}, ${weakest.pct}%），建议优先回听该题型错题的「原音切片 + 错音分析」。
          </div>
        ` : ""}
      </div>

      <div class="filter-bar">
        <div class="filter-group">
          <button class="pill-btn ${reportFilter === "wrong" ? "active" : ""}" data-rfilter="wrong">❌ 只看错题 (${stats.wrong})</button>
          <button class="pill-btn ${reportFilter === "all" ? "active" : ""}" data-rfilter="all">📋 全部题目 (${stats.total})</button>
          <button class="pill-btn ${reportFilter === "flagged" ? "active" : ""}" data-rfilter="flagged">★ 已存疑 (${Object.keys(state.flags).length})</button>
          <button class="pill-btn ${reportFilter === "unanswered" ? "active" : ""}" data-rfilter="unanswered">⚪ 未作答 (${stats.unanswered})</button>
        </div>
        <div class="filter-group">
          <select id="selRepMod" class="test-select" style="padding:5px 10px;font-size:12.5px;">
            <option value="ALL" ${reportModuleFilter === "ALL" ? "selected" : ""}>全部 Module</option>
            <option value="M1" ${reportModuleFilter === "M1" ? "selected" : ""}>仅 Module 1</option>
            <option value="M2" ${reportModuleFilter === "M2" ? "selected" : ""}>仅 Module 2</option>
          </select>
          <select id="selRepType" class="test-select" style="padding:5px 10px;font-size:12.5px;">
            <option value="ALL" ${reportTypeFilter === "ALL" ? "selected" : ""}>全部题型</option>
            <option value="BR" ${reportTypeFilter === "BR" ? "selected" : ""}>Best Response</option>
            <option value="CON" ${reportTypeFilter === "CON" ? "selected" : ""}>Conversations</option>
            <option value="ANN" ${reportTypeFilter === "ANN" ? "selected" : ""}>Announcements</option>
            <option value="Talk" ${reportTypeFilter === "Talk" ? "selected" : ""}>Academic Talks</option>
          </select>
        </div>
      </div>
    `;

    let shownCount = 0;
    for (const mod of testData.modules) {
      if (reportModuleFilter !== "ALL" && mod.id !== reportModuleFilter) continue;
      for (const sec of mod.sections) {
        if (reportTypeFilter !== "ALL" && sec.type !== reportTypeFilter) continue;
        for (const p of sec.passages) {
          const matchedQs = p.questions.filter(q => {
            const ua = state.answers[q.qid];
            if (reportFilter === "wrong") return ua && ua !== q.answer;
            if (reportFilter === "flagged") return !!state.flags[q.qid];
            if (reportFilter === "unanswered") return !ua;
            return true;
          });
          if (!matchedQs.length) continue;
          shownCount += matchedQs.length;

          const evidences = matchedQs.map(q => q.evidence).filter(Boolean);
          html += `
            <div class="passage-block">
              <div class="passage-top">
                <div class="passage-title">
                  <span class="badge badge-teal">${mod.id} · ${sec.type}</span>
                  ${escapeHtml(p.title)}
                </div>
                <div class="audio-chip-group">
                  <button class="btn btn-sm btn-primary" data-play-clip="${mod.id}|${p.start}|${p.end}|${escapeHtml(p.title)}|1">▶ 听原音 (${fmtTime(p.start)}–${fmtTime(p.end)})</button>
                  <button class="btn btn-sm" data-play-clip="${mod.id}|${p.start}|${p.end}|${escapeHtml(p.title)} (0.75x)|0.75">🐢 0.75x 慢放</button>
                </div>
              </div>

              <div class="transcript-box">
                <div style="font-size:12px;font-weight:700;color:var(--amber);margin-bottom:6px;">📄 听力原文（琥珀色高亮为答案定位句）</div>
                ${renderTranscriptWithHighlights(p.transcript, evidences)}
              </div>

              ${matchedQs.map(q => renderQuestionAnalysis(q, mod.id, state)).join("")}

              ${renderPassagePhonetics(p, mod.id, state)}
            </div>
          `;
        }
      }
    }

    if (shownCount === 0) {
      html += `
        <div class="card empty-state">
          <div style="font-size:32px;margin-bottom:8px;">🎉</div>
          <strong>当前筛选条件下没有题目</strong>
          <p style="font-size:13px;margin-top:4px;">可切换「全部题目」查看完整 47 题解析与错音分析。</p>
        </div>
      `;
    }

    main.innerHTML = html;
    bindReportActions();
  }

  function renderQuestionAnalysis(q, modId, state) {
    const ua = state.answers[q.qid];
    const isCorrect = ua === q.answer;
    const statusBadge = !ua
      ? `<span class="badge badge-amber">⚪ 未作答</span>`
      : isCorrect
        ? `<span class="badge badge-green">✅ 答对 (${ua})</span>`
        : `<span class="badge badge-red">❌ 选错：你选 ${ua} · 正解 ${q.answer}</span>`;

    return `
      <div class="question-item" id="rep-${q.qid}">
        <div class="q-head">
          <div class="q-stem">
            <span class="q-num">${modId} Q${q.num}</span>
            ${q.stem ? escapeHtml(q.stem) : "Listen and Choose a Response"}
          </div>
          <div>${statusBadge}</div>
        </div>

        <div class="options-grid" style="margin-bottom:10px;">
          ${["A", "B", "C", "D"].map(letter => {
            let cls = "opt-btn";
            if (letter === q.answer) cls += " correct";
            else if (ua === letter) cls += " wrong";
            return `
              <div class="${cls}" style="cursor:default;">
                <span class="opt-letter">${letter}</span>
                <span>${escapeHtml(q.options[letter])}</span>
              </div>
            `;
          }).join("")}
        </div>

        <div class="analysis-panel">
          <div class="analysis-row">
            <span class="badge badge-green">✅ 正解解析 (${q.answer})</span>
            <span>${escapeHtml(q.explanation)}</span>
          </div>
          ${q.paraphrase ? `
            <div class="analysis-row">
              <span class="badge badge-blue">🔁 同义替换 / 逻辑链</span>
              <span>${escapeHtml(q.paraphrase)}</span>
            </div>
          ` : ""}
          ${q.distractors && Object.keys(q.distractors).length ? `
            <div class="analysis-row">
              <span class="badge badge-red">⚠️ 干扰项拆解</span>
              <ul class="distractor-list">
                ${Object.entries(q.distractors).map(([opt, info]) => `
                  <li class="distractor-item ${ua === opt ? "user-picked" : ""}">
                    <strong>${opt} 项 ${ua === opt ? "（你误选了此项）" : ""}</strong>
                    <span class="badge badge-amber" style="margin-left:4px;">${escapeHtml(info.type)}</span>
                    ${escapeHtml(info.reason)}
                  </li>
                `).join("")}
              </ul>
            </div>
          ` : ""}
          <textarea class="note-area" data-note="${q.qid}" placeholder="✍️ 添加你的教研笔记（自动保存，如：本题考点、学生高频误区…）">${escapeHtml(state.notes[q.qid] || "")}</textarea>
        </div>
      </div>
    `;
  }

  function renderPassagePhonetics(p, modId, state) {
    if (!p.phonetics || !p.phonetics.length) return "";
    return `
      <div class="phonetic-box">
        <div class="phonetic-box-title">
          <span>🎙️ 本段高频「错音・连读・弱读」精析 (${p.phonetics.length} 处)</span>
          <span style="font-size:11.5px;font-weight:500;">勾选「我没听清」将汇总至个人错音本</span>
        </div>
        <div class="phonetic-grid">
          ${p.phonetics.map((ph, idx) => {
            const pid = `${p.id}_ph_${idx}`;
            const cat = getCatMeta(ph.category);
            const marked = !!state.markedPhonetics[pid];
            return `
              <div class="phonetic-item">
                <div class="phonetic-top">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="badge ${cat.badge}">${cat.label}</span>
                    <span class="phonetic-phrase">${escapeHtml(ph.phrase)}</span>
                    <span class="ipa">${escapeHtml(ph.ipa)}</span>
                    ${ph.spoken ? `<span style="font-size:12.5px;color:var(--amber);font-weight:600;">实听 ≈ ${escapeHtml(ph.spoken)}</span>` : ""}
                  </div>
                  <div class="audio-chip-group">
                    <button class="btn btn-sm" data-play-clip="${modId}|${p.start}|${p.end}|${escapeHtml(ph.phrase)} (0.75x)|0.75">🐢 慢听原音</button>
                    <button class="btn btn-sm btn-amber ${marked ? "active" : ""}" data-mark-ph="${pid}">
                      ${marked ? "📌 已标没听清" : "📌 标为没听清"}
                    </button>
                  </div>
                </div>
                <div class="phonetic-detail">
                  <strong>易错/漏听原因：</strong>${escapeHtml(ph.trap)}
                  ${ph.impact ? ` <span style="color:var(--primary);">· <strong>做题影响：</strong>${escapeHtml(ph.impact)}</span>` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function bindReportActions() {
    document.querySelectorAll("[data-rfilter]").forEach(btn => {
      btn.addEventListener("click", () => { reportFilter = btn.dataset.rfilter; renderAll(); });
    });

    const selMod = document.getElementById("selRepMod");
    if (selMod) selMod.addEventListener("change", () => { reportModuleFilter = selMod.value; renderAll(); });
    const selType = document.getElementById("selRepType");
    if (selType) selType.addEventListener("change", () => { reportTypeFilter = selType.value; renderAll(); });

    document.querySelectorAll("[data-play-clip]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [mod, start, end, label, spd] = btn.dataset.playClip.split("|");
        playClip(mod, parseFloat(start), parseFloat(end), label, parseFloat(spd));
      });
    });

    document.querySelectorAll("[data-mark-ph]").forEach(btn => {
      btn.addEventListener("click", () => {
        const state = getTestState();
        const pid = btn.dataset.markPh;
        if (state.markedPhonetics[pid]) delete state.markedPhonetics[pid];
        else state.markedPhonetics[pid] = true;
        saveState();
        renderAll();
      });
    });

    document.querySelectorAll("[data-note]").forEach(ta => {
      ta.addEventListener("input", () => {
        const state = getTestState();
        state.notes[ta.dataset.note] = ta.value;
        saveState();
      });
    });

    const btnPh = document.getElementById("btnGoPhonetics");
    if (btnPh) btnPh.addEventListener("click", () => { currentView = "phonetics"; renderAll(); window.scrollTo({ top: 0, behavior: "smooth" }); });

    const btnExp = document.getElementById("btnExportMd");
    if (btnExp) btnExp.addEventListener("click", exportMarkdownReport);
  }

  // ---------- VIEW 3: PHONETICS DIAGNOSTIC LAB ----------
  function renderPhoneticsView(testData) {
    const state = getTestState();
    const main = document.getElementById("mainContent");

    const allItems = [];
    for (const mod of testData.modules) {
      for (const sec of mod.sections) {
        for (const p of sec.passages) {
          const hasWrongQ = p.questions.some(q => state.answers[q.qid] && state.answers[q.qid] !== q.answer);
          const qNums = p.questions.map(q => `${mod.id} Q${q.num}`).join(", ");
          (p.phonetics || []).forEach((ph, idx) => {
            const pid = `${p.id}_ph_${idx}`;
            allItems.push({
              ...ph,
              pid,
              modId: mod.id,
              secType: sec.type,
              passageTitle: p.title,
              qNums,
              start: p.start,
              end: p.end,
              fromWrong: hasWrongQ,
              marked: !!state.markedPhonetics[pid]
            });
          });
        }
      }
    }

    const scopedItems = allItems.filter(it => {
      if (phoneticScope === "wrong") return it.fromWrong;
      if (phoneticScope === "marked") return it.marked;
      return true;
    });

    const catCounts = {};
    PHONETIC_CATS.forEach(c => { catCounts[c.id] = 0; });
    scopedItems.forEach(it => { catCounts[it.category] = (catCounts[it.category] || 0) + 1; });
    const maxCount = Math.max(1, ...Object.values(catCounts));

    const filteredItems = scopedItems.filter(it => phoneticCatFilter === "ALL" || it.category === phoneticCatFilter);
    const wrongItemCount = allItems.filter(i => i.fromWrong).length;
    const markedCount = allItems.filter(i => i.marked).length;

    let html = `
      <div class="card">
        <div class="card-header">
          <div>
            <h2 style="font-size:18px;">🎙️ TEST ${testData.id} 错音分析与语音诊断中心</h2>
            <p style="font-size:12.5px;color:var(--ink-muted);">
              按美音六大高频失分语音现象归类，自动定位你错题中潜藏的连读、弱读、失爆、闪音与近音陷阱
            </p>
          </div>
          <button class="btn" id="btnExportMdPh">📥 导出错音复盘 (.md)</button>
        </div>

        <div class="filter-bar">
          <div class="filter-group">
            <button class="pill-btn ${phoneticScope === "wrong" ? "active" : ""}" data-pscope="wrong">❌ 仅错题涉及 (${wrongItemCount})</button>
            <button class="pill-btn ${phoneticScope === "all" ? "active" : ""}" data-pscope="all">📚 全套语音图谱 (${allItems.length})</button>
            <button class="pill-btn ${phoneticScope === "marked" ? "active" : ""}" data-pscope="marked">📌 我标记的没听清 (${markedCount})</button>
          </div>
        </div>

        <div class="type-bars" style="margin-top:8px;">
          ${PHONETIC_CATS.map(c => {
            const cnt = catCounts[c.id] || 0;
            const pct = Math.round((cnt / maxCount) * 100);
            return `
              <div class="type-row">
                <span><span class="badge ${c.badge}">${c.label}</span></span>
                <div class="progress-bar-bg">
                  <div class="progress-bar-fill" style="width:${pct}%;"></div>
                </div>
                <span style="text-align:right;font-weight:700;">${cnt} 处</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="filter-bar">
        <div class="filter-group">
          <button class="pill-btn ${phoneticCatFilter === "ALL" ? "active" : ""}" data-pcat="ALL">全部类型 (${scopedItems.length})</button>
          ${PHONETIC_CATS.map(c => `
            <button class="pill-btn ${phoneticCatFilter === c.id ? "active" : ""}" data-pcat="${c.id}">
              ${c.label.split(" ")[0]} (${catCounts[c.id] || 0})
            </button>
          `).join("")}
        </div>
      </div>
    `;

    if (!filteredItems.length) {
      html += `
        <div class="card empty-state">
          <div style="font-size:32px;margin-bottom:8px;">🎧</div>
          <strong>${phoneticScope === "wrong" ? "你当前暂无错题涉及的错音记录" : "当前筛选下没有错音条目"}</strong>
          <p style="font-size:13px;margin-top:4px;">点击上方「📚 全套语音图谱」可浏览 TEST 1 全部 ${allItems.length} 处高频语音难点。</p>
        </div>
      `;
    } else {
      html += `<div class="phonetic-grid">`;
      for (const it of filteredItems) {
        const cat = getCatMeta(it.category);
        html += `
          <div class="phonetic-item" style="box-shadow:var(--shadow-sm);">
            <div class="phonetic-top">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="badge badge-teal">${escapeHtml(it.qNums)}</span>
                <span class="badge ${cat.badge}">${cat.label}</span>
                <span class="phonetic-phrase">${escapeHtml(it.phrase)}</span>
                <span class="ipa">${escapeHtml(it.ipa)}</span>
                ${it.spoken ? `<span style="font-size:12.5px;color:var(--amber);font-weight:600;">实听 ≈ ${escapeHtml(it.spoken)}</span>` : ""}
              </div>
              <div class="audio-chip-group">
                <button class="btn btn-sm btn-primary" data-play-clip="${it.modId}|${it.start}|${it.end}|${escapeHtml(it.phrase)}|1">▶ 原速</button>
                <button class="btn btn-sm" data-play-clip="${it.modId}|${it.start}|${it.end}|${escapeHtml(it.phrase)} (0.75x)|0.75">🐢 0.75x</button>
                <button class="btn btn-sm btn-amber ${it.marked ? "active" : ""}" data-mark-ph="${it.pid}">
                  ${it.marked ? "📌 已标没听清" : "📌 标为没听清"}
                </button>
              </div>
            </div>
            <div class="phonetic-detail">
              <strong>出处：</strong>${escapeHtml(it.passageTitle)} ·
              <strong>易误听/漏听：</strong>${escapeHtml(it.trap)}
              ${it.impact ? ` · <span style="color:var(--primary);"><strong>对做题的影响：</strong>${escapeHtml(it.impact)}</span>` : ""}
            </div>
          </div>
        `;
      }
      html += `</div>`;
    }

    main.innerHTML = html;

    document.querySelectorAll("[data-pscope]").forEach(btn => {
      btn.addEventListener("click", () => { phoneticScope = btn.dataset.pscope; renderAll(); });
    });
    document.querySelectorAll("[data-pcat]").forEach(btn => {
      btn.addEventListener("click", () => { phoneticCatFilter = btn.dataset.pcat; renderAll(); });
    });
    document.querySelectorAll("[data-play-clip]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [mod, start, end, label, spd] = btn.dataset.playClip.split("|");
        playClip(mod, parseFloat(start), parseFloat(end), label, parseFloat(spd));
      });
    });
    document.querySelectorAll("[data-mark-ph]").forEach(btn => {
      btn.addEventListener("click", () => {
        const state = getTestState();
        const pid = btn.dataset.markPh;
        if (state.markedPhonetics[pid]) delete state.markedPhonetics[pid];
        else state.markedPhonetics[pid] = true;
        saveState();
        renderAll();
      });
    });
    const btnExp = document.getElementById("btnExportMdPh");
    if (btnExp) btnExp.addEventListener("click", exportMarkdownReport);
  }

  // ---------- RIGHT SIDEBAR ----------
  function renderSidebar(testData) {
    const state = getTestState();
    const stats = computeStats(testData, state);
    const side = document.getElementById("sidePanel");

    const pctDone = Math.round((stats.answered / stats.total) * 100);

    let html = `
      <div class="side-card">
        <div class="side-title">
          <span>📋 答题卡进度</span>
          <span style="color:var(--primary);">${stats.answered} / ${stats.total}</span>
        </div>
        <div class="progress-bar-bg" style="margin-bottom:12px;">
          <div class="progress-bar-fill" style="width:${pctDone}%;"></div>
        </div>
        <div style="display:grid;gap:8px;">
          <button class="btn btn-primary" style="justify-content:center;" id="sideSubmitBtn">
            ${state.submitted ? "🔄 更新并查看解析报告" : "✅ 交卷评分 & 错音分析"}
          </button>
          <button class="btn btn-danger" style="justify-content:center;" id="sideResetBtn">🗑️ 清空作答重新做题</button>
        </div>
      </div>
    `;

    for (const mod of testData.modules) {
      const qs = stats.allQ.filter(q => q.moduleId === mod.id);
      html += `
        <div class="side-card">
          <div class="side-title">
            <span>${mod.title}</span>
            <span style="font-size:12px;color:var(--ink-muted);">${stats.byModule[mod.id].answered}/${mod.questionCount}</span>
          </div>
          <div class="q-map">
            ${qs.map(q => {
              const ua = state.answers[q.qid];
              let cls = "q-dot";
              if (state.submitted && ua) {
                cls += ua === q.answer ? " correct" : " wrong";
              } else if (ua) {
                cls += " answered";
              }
              if (state.flags[q.qid]) cls += " flagged";
              return `<button class="${cls}" data-jump-q="${mod.id}|${q.qid}" title="${mod.id} Q${q.num}">${q.num}</button>`;
            }).join("")}
          </div>
        </div>
      `;
    }

    html += `
      <div class="side-card" style="font-size:12px;color:var(--ink-muted);">
        <div class="side-title">⌨️ 快捷键提示</div>
        <div><code>Space</code> 播放 / 暂停音频</div>
        <div><code>←</code> / <code>→</code> 后退 / 前进 5 秒</div>
        <div style="margin-top:6px;">所有作答、存疑、教研笔记与错音标记均自动保存至本地浏览器。</div>
      </div>
    `;

    side.innerHTML = html;

    document.getElementById("sideSubmitBtn").addEventListener("click", handleSubmitTest);
    document.getElementById("sideResetBtn").addEventListener("click", () => {
      if (!confirm("确定清空 TEST " + currentTestId + " 的作答记录吗？（教研笔记与错音标记将保留）")) return;
      const st = getTestState();
      st.answers = {};
      st.submitted = false;
      saveState();
      exam.phase = "intro";
      currentView = "practice";
      renderAll();
      showToast("已清空作答，可以重新开始模考");
    });

    document.querySelectorAll("[data-jump-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [modId, qid] = btn.dataset.jumpQ.split("|");
        if (currentView === "practice") {
          if (currentModule !== modId) {
            currentModule = modId;
            renderAll();
          }
          const target = document.getElementById("q-" + qid);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          reportFilter = "all";
          reportModuleFilter = "ALL";
          reportTypeFilter = "ALL";
          currentView = "report";
          renderAll();
          setTimeout(() => {
            const target = document.getElementById("rep-" + qid);
            if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 60);
        }
      });
    });
  }

  // ---------- EXPORT MARKDOWN ----------
  function exportMarkdownReport() {
    const testData = getTestData();
    const state = getTestState();
    const stats = computeStats(testData, state);
    const lines = [
      `# 2026 新托福听力 TEST ${testData.id} 教研复盘报告`,
      ``,
      `- **总正确率**：${stats.correct} / ${stats.total} (${stats.accuracy}%)`,
      `- **预估档位**：Band ${stats.band6}（传统30分制 ≈ ${stats.toefl30}/30）`,
      `- **Module 1**：${stats.byModule.M1.correct}/${stats.byModule.M1.total} ｜ **Module 2**：${stats.byModule.M2.correct}/${stats.byModule.M2.total}`,
      `- **题型得分率**：BR ${stats.byType.BR.correct}/${stats.byType.BR.total} ｜ CON ${stats.byType.CON.correct}/${stats.byType.CON.total} ｜ ANN ${stats.byType.ANN.correct}/${stats.byType.ANN.total} ｜ Talk ${stats.byType.Talk.correct}/${stats.byType.Talk.total}`,
      ``,
      `## 一、错题与存疑题精析`,
      ``
    ];

    const wrongOrFlagged = stats.allQ.filter(q => (state.answers[q.qid] && state.answers[q.qid] !== q.answer) || state.flags[q.qid] || state.notes[q.qid]);
    if (!wrongOrFlagged.length) {
      lines.push(`（本次无错题或存疑题）`);
    } else {
      for (const q of wrongOrFlagged) {
        const ua = state.answers[q.qid] || "未答";
        lines.push(`### ${q.moduleId} Q${q.num}（${q.sectionType} · ${q.passageTitle}）`);
        lines.push(`- **我的选择**：${ua} ｜ **正确答案**：${q.answer}`);
        if (q.stem) lines.push(`- **题干**：${q.stem}`);
        lines.push(`- **正解解析**：${q.explanation}`);
        if (q.evidence) lines.push(`- **原文定位句**：> ${q.evidence}`);
        if (state.notes[q.qid]) lines.push(`- **个人教研笔记**：${state.notes[q.qid]}`);
        lines.push(``);
      }
    }

    lines.push(`## 二、标记的错音薄弱点`);
    lines.push(``);
    let phCount = 0;
    for (const mod of testData.modules) {
      for (const sec of mod.sections) {
        for (const p of sec.passages) {
          (p.phonetics || []).forEach((ph, idx) => {
            const pid = `${p.id}_ph_${idx}`;
            const hasWrong = p.questions.some(q => state.answers[q.qid] && state.answers[q.qid] !== q.answer);
            if (state.markedPhonetics[pid] || hasWrong) {
              phCount++;
              lines.push(`- **[${getCatMeta(ph.category).label}]** \`${ph.phrase}\` (${ph.ipa}, 实听 ≈ ${ph.spoken || ""}) — ${ph.trap}（出处：${mod.id} ${p.title}）`);
            }
          });
        }
      }
    }
    if (!phCount) lines.push(`（暂无标记的错音点）`);

    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `TOEFL2026_TEST${testData.id}_复盘报告.md`;
    a.click();
    showToast("已导出 Markdown 复盘报告");
  }

  // ================= INIT =================
  function init() {
    renderTopSelector();
    bindAudioEvents();

    document.getElementById("testSelect").addEventListener("change", (e) => {
      stopExamTimer();
      audioEl.pause();
      currentTestId = e.target.value;
      const url = new URL(window.location.href);
      url.searchParams.set("test", currentTestId);
      window.history.replaceState({}, "", url);
      activeAudioModule = null;
      activeClip = null;
      exam.phase = "intro";
      ensureTestLoaded(currentTestId, () => {
        const td = getTestData();
        currentModule = td.modules[0].id;
        loadModuleAudio(currentModule, false);
        renderAll();
      });
    });

    document.querySelectorAll(".view-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        stopExamTimer();
        audioEl.pause();
        activeClip = null;
        currentView = tab.dataset.view;
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    ensureTestLoaded(currentTestId, () => {
      const td = getTestData();
      currentModule = td.modules[0].id;
      loadModuleAudio(currentModule, false);
      renderAll();
    });
  }

  init();
})();
