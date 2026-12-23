/* GymForm Mobile-First App Logic (100% Local Offline) */
(function () {
  const FAV_KEY = 'gymform_favorites_v1';
  const LOG_KEY = 'gymform_logs_v1';

  const state = {
    tab: 'library',
    muscle: '全部',
    equipment: '全部器材',
    search: '',
    favorites: loadJSON(FAV_KEY, []),
    logs: loadJSON(LOG_KEY, []),
    activeExercise: null,
    playing: true,
    speed: 1,
    progress: 0, // 0..1
    showGuide: true,
    angle: 'default',
    mediaMode: 'anim',
    videoLoaded: false,
    activeVariationIdx: 0,
    logDateFilter: 'all',
    rafId: null,
    lastTs: null
  };

  function getTodayKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getLogDateKey(entry) {
    if (entry.dateKey) return entry.dateKey;
    // Fallback for older entries without dateKey
    const parts = String(entry.date || '').match(/(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
    if (parts) return `${parts[1]}-${parts[2].padStart(2, '0')}-${parts[3].padStart(2, '0')}`;
    const dmy = String(entry.date || '').match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
    if (dmy) return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
    return entry.date || '未知日期';
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore quota errors in restricted sandboxes
    }
  }

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const elMuscleChips = $('#muscleChips');
  const elEquipmentChips = $('#equipmentChips');
  const elExerciseGrid = $('#exerciseGrid');
  const elResultCount = $('#resultCount');
  const elSearchInput = $('#searchInput');
  const elClearSearchBtn = $('#clearSearchBtn');
  const elFavGrid = $('#favoritesGrid');
  const elFavEmpty = $('#favoritesEmpty');
  const elFavBadge = $('#favCountBadge');
  const elLogStats = $('#logStats');
  const elLogDateChips = $('#logDateChips');
  const elLogList = $('#logList');
  const elLogsEmpty = $('#logsEmpty');
  const elBackdrop = $('#detailBackdrop');
  const elDetailStage = $('#detailSvgStage');
  const elPhaseLabel = $('#phaseLabel');
  const elBreathCue = $('#breathCue');
  const elScrubber = $('#phaseScrubber');
  const elPlayPauseBtn = $('#playPauseBtn');
  const elPlayPauseIcon = $('#playPauseIcon');
  const elPlayPauseText = $('#playPauseText');
  const elToggleGuideBtn = $('#toggleGuideBtn');
  const elDetailFavBtn = $('#detailFavBtn');
  const elDetailTodayLogs = $('#detailTodayLogs');
  const elToast = $('#toast');
  const elAngleToggle = $('#angleToggle');
  const elAnimPanel = $('#animPanel');
  const elVideoPanel = $('#videoPanel');
  const elYtBox = $('#ytBox');
  const elYtTitle = $('#ytTitle');
  const elYtChannel = $('#ytChannel');
  const elYtExternal = $('#ytExternalLink');
  const elVariationCard = $('#variationCard');
  const elVariationChips = $('#variationChips');
  const elVariationFocus = $('#variationFocus');

  let toastTimer = null;
  function showToast(msg) {
    elToast.textContent = msg;
    elToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { elToast.hidden = true; }, 2200);
  }

  function getFilteredExercises() {
    const q = state.search.trim().toLowerCase();
    return window.GYM_EXERCISES.filter((ex) => {
      if (state.muscle !== '全部' && ex.muscle !== state.muscle) return false;
      if (state.equipment !== '全部器材' && ex.equipment !== state.equipment) return false;
      if (q) {
        const hay = `${ex.name} ${ex.en} ${ex.muscle} ${ex.equipment} ${ex.primary.join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }

  function renderChips() {
    elMuscleChips.innerHTML = window.GYM_MUSCLES.map((m) =>
      `<button type="button" class="chip ${state.muscle === m ? 'active' : ''}" data-muscle="${m}">${m}</button>`
    ).join('');

    elEquipmentChips.innerHTML = window.GYM_EQUIPMENTS.map((eq) =>
      `<button type="button" class="chip ${state.equipment === eq ? 'active' : ''}" data-eq="${eq}">${eq}</button>`
    ).join('');
  }

  function exerciseCardHTML(ex) {
    const isFav = state.favorites.includes(ex.id);
    const preview = window.GymAnimator.render(ex.anim, 0.34, false).svg;
    return `
      <button type="button" class="exercise-card" data-id="${ex.id}">
        <div class="card-preview">
          ${preview}
          <div class="card-badges">
            <span class="badge muscle">${ex.muscle} · ${ex.equipment}</span>
            ${isFav ? '<span class="badge fav-star" aria-label="已收藏">★</span>' : ''}
          </div>
        </div>
        <div class="card-title-row">
          <h3 class="card-name">${ex.name}</h3>
          <span class="diff-pill ${ex.diffClass}">${ex.difficulty}</span>
        </div>
        <p class="card-en">${ex.en}</p>
        <div class="card-footer">
          <span>主肌群：${ex.primary.join('、')}</span>
          <span>${ex.variations ? `${ex.variations.length} 種模式` : (window.GymAnimator.hasRearView(ex.anim) ? '🔄 雙角度' : '▶ 動畫')}</span>
        </div>
      </button>
    `;
  }

  function renderLibrary() {
    const list = getFilteredExercises();
    elResultCount.textContent = `顯示 ${list.length} 個動作`;
    if (list.length === 0) {
      elExerciseGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-icon">🔎</div>
          <h3>搵唔到符合條件嘅動作</h3>
          <p>試吓清除篩選條件或換個關鍵字再搜尋。</p>
        </div>
      `;
      return;
    }
    elExerciseGrid.innerHTML = list.map(exerciseCardHTML).join('');
  }

  function renderFavorites() {
    const favs = window.GYM_EXERCISES.filter((ex) => state.favorites.includes(ex.id));
    elFavBadge.textContent = favs.length;
    elFavBadge.hidden = favs.length === 0;
    if (favs.length === 0) {
      elFavGrid.innerHTML = '';
      elFavEmpty.hidden = false;
      return;
    }
    elFavEmpty.hidden = true;
    elFavGrid.innerHTML = favs.map(exerciseCardHTML).join('');
  }

  function getLogGroupKey(entry) {
    const varLabel = (entry.variation || '').trim();
    if (varLabel) return `${entry.exerciseId || entry.name}::${varLabel}`;
    // Backwards-compatible fallback: group by full display name so old logs with embedded "(握法)" stay separate
    return entry.name || entry.exerciseId || 'unknown';
  }

  function renderDetailTodayLogs(exerciseId) {
    if (!exerciseId) {
      elDetailTodayLogs.hidden = true;
      return;
    }
    const todayKey = getTodayKey();
    const v = state.activeExercise && state.activeExercise.id === exerciseId ? getActiveVariation() : null;
    const activeVarLabel = v ? v.label : '';
    const activeDisplayName = (state.activeExercise && state.activeExercise.id === exerciseId)
      ? (v ? `${state.activeExercise.name}（${v.label}）` : state.activeExercise.name)
      : '';

    const items = state.logs.filter((l) => {
      if (getLogDateKey(l) !== todayKey || l.exerciseId !== exerciseId) return false;
      if (activeVarLabel) {
        if (l.variation) return l.variation === activeVarLabel;
        return l.name === activeDisplayName;
      }
      return !l.variation;
    });
    if (items.length === 0) {
      elDetailTodayLogs.hidden = true;
      elDetailTodayLogs.innerHTML = '';
      return;
    }
    const totalSets = items.reduce((s, l) => s + Number(l.sets || 0), 0);
    const titleLabel = activeVarLabel ? `今日「${activeVarLabel}」已記錄` : '今日此動作已記錄';
    elDetailTodayLogs.hidden = false;
    elDetailTodayLogs.innerHTML = `
      <h4>${titleLabel}（共 ${totalSets} 組）</h4>
      <div class="ex-set-list">
        ${items.map((l) => `
          <div class="log-item">
            <div>
              <p style="margin:0;color:var(--text-muted);">${l.time || ''}</p>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <div class="log-metrics">
                <strong>${l.weight} kg × ${l.reps} 下 · ${l.sets} 組</strong>
              </div>
              <button type="button" class="del-log-btn" data-del-log="${l.id}" aria-label="刪除紀錄">×</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderLogs() {
    if (state.logs.length === 0) {
      elLogStats.innerHTML = '';
      elLogDateChips.innerHTML = '';
      elLogList.innerHTML = '';
      elLogsEmpty.hidden = false;
      return;
    }
    elLogsEmpty.hidden = true;

    const todayKey = getTodayKey();
    // Group all logs by dateKey (descending)
    const byDate = new Map();
    for (const entry of state.logs) {
      const key = getLogDateKey(entry);
      if (!byDate.has(key)) byDate.set(key, []);
      byDate.get(key).push(entry);
    }
    const sortedDates = Array.from(byDate.keys()).sort((a, b) => b.localeCompare(a));

    if (state.logDateFilter !== 'all' && !byDate.has(state.logDateFilter)) {
      state.logDateFilter = 'all';
    }

    // Summary stats across selected filter
    const visibleLogs = state.logDateFilter === 'all' ? state.logs : (byDate.get(state.logDateFilter) || []);
    const totalDays = sortedDates.length;
    const totalSets = visibleLogs.filter((l) => l.type !== 'cardio').reduce((s, l) => s + Number(l.sets || 0), 0);
    const totalCardioMin = visibleLogs.filter((l) => l.type === 'cardio').reduce((s, l) => s + Number(l.minutes || 0), 0);

    elLogStats.innerHTML = `
      <div class="stat-box"><strong>${totalDays}</strong><span>訓練日數</span></div>
      <div class="stat-box"><strong>${totalSets}</strong><span>${state.logDateFilter === 'all' ? '重訓總組數' : '當日組數'}</span></div>
      <div class="stat-box"><strong>${totalCardioMin}</strong><span>有氧分鐘</span></div>
    `;

    // Date filter chips
    elLogDateChips.innerHTML = [
      `<button type="button" class="chip ${state.logDateFilter === 'all' ? 'active' : ''}" data-log-date="all">全部日期 (${sortedDates.length})</button>`,
      ...sortedDates.map((dk) => {
        const label = dk === todayKey ? `今日 (${dk.slice(5)})` : dk;
        return `<button type="button" class="chip ${state.logDateFilter === dk ? 'active' : ''}" data-log-date="${dk}">${label}</button>`;
      })
    ].join('');

    const datesToShow = state.logDateFilter === 'all' ? sortedDates : [state.logDateFilter];

    function analyzeDay(strengthLogs, cardioLogs) {
      const sets = strengthLogs.reduce((s, l) => s + Number(l.sets || 0), 0);
      const cardioMin = cardioLogs.reduce((s, l) => s + Number(l.minutes || 0), 0);
      const cardioKcal = cardioLogs.reduce((s, l) => s + Number(l.calories || 0), 0);
      const muscles = Array.from(new Set(strengthLogs.map((l) => {
        if (l.muscle) return l.muscle;
        const meta = window.GYM_EXERCISES.find((e) => e.id === l.exerciseId);
        return meta ? meta.muscle : '';
      }).filter(Boolean)));
      const distinctMoves = new Set(strengthLogs.map(getLogGroupKey)).size;
      const muscleText = muscles.length ? `覆蓋：${muscles.join('、')}` : '純有氧日';

      // Evidence-based practical feedback
      if (sets > 24 || cardioMin >= 75) {
        return {
          tone: 'high',
          badge: '訓練量偏高 · 留意恢復',
          meta: muscleText,
          text: `今日重訓 ${sets} 組、有氧 ${cardioMin} 分鐘，負荷偏高。記得補充蛋白質同碳水，確保充足睡眠，避免連續兩日練同一肌群。`
        };
      }
      if (sets >= 10 && cardioMin >= 20) {
        return {
          tone: 'great',
          badge: '足夠 · 黃金組合',
          meta: muscleText,
          text: `重訓 ${sets} 組（${distinctMoves} 款動作）＋ 有氧 ${cardioMin} 分鐘（約 ${cardioKcal} kcal），增肌與心肺兼顧，今日訓練質量非常理想！`
        };
      }
      if (sets >= 12 && sets <= 24) {
        return {
          tone: 'great',
          badge: '足夠 · 重訓紮實',
          meta: muscleText,
          text: `重訓 ${sets} 組（${distinctMoves} 款動作）已達單日理想增肌容量。如體力許可，可順手加 15–20 分鐘斜坡快行提升心肺與燃脂。`
        };
      }
      if (sets === 0 && cardioMin >= 30) {
        return {
          tone: 'great',
          badge: '足夠 · 心肺達標',
          meta: `有氧 ${cardioMin} 分鐘 · 約 ${cardioKcal} kcal`,
          text: `今日完成 ${cardioMin} 分鐘有氧運動，心肺訓練非常充足！建議本週其餘日子配合重訓保持肌肉量。`
        };
      }
      if (sets >= 6 || cardioMin >= 20) {
        const tip = sets > 0 && cardioMin === 0
          ? `重訓 ${sets} 組屬適中，想效果更全面可以再加 1–2 組主項或 15 分鐘有氧。`
          : sets === 0
            ? `有氧 ${cardioMin} 分鐘不錯，再加 10 分鐘就達 30 分鐘心肺標準！`
            : `重訓 ${sets} 組＋有氧 ${cardioMin} 分鐘基本夠用，下次可試逐漸加多 2–3 組或微升重量。`;
        return {
          tone: 'good',
          badge: '基本足夠 · 可再加少少',
          meta: muscleText,
          text: tip
        };
      }
      return {
        tone: 'light',
        badge: '偏輕 · 建議加量',
        meta: muscleText,
        text: `今日暫時重訓 ${sets} 組、有氧 ${cardioMin} 分鐘，比較似熱身或恢復日。如果時間許可，建議補到 8–12 組重訓或 20–30 分鐘有氧。`
      };
    }

    elLogList.innerHTML = datesToShow.map((dk) => {
      const dayEntries = byDate.get(dk) || [];
      const strengthEntries = dayEntries.filter((l) => l.type !== 'cardio');
      const cardioEntries = dayEntries.filter((l) => l.type === 'cardio');
      const daySets = strengthEntries.reduce((s, l) => s + Number(l.sets || 0), 0);
      const dayVol = strengthEntries.reduce((s, l) => s + Number(l.weight || 0) * Number(l.reps || 0) * Number(l.sets || 0), 0);
      const dayCardioMin = cardioEntries.reduce((s, l) => s + Number(l.minutes || 0), 0);
      const analysis = analyzeDay(strengthEntries, cardioEntries);

      // Group strength entries within this day by exercise + variation/grip (NEVER merge different movements on the same machine!)
      const byExercise = new Map();
      for (const entry of strengthEntries) {
        const exKey = getLogGroupKey(entry);
        if (!byExercise.has(exKey)) {
          const exMeta = window.GYM_EXERCISES.find((e) => e.id === entry.exerciseId);
          byExercise.set(exKey, {
            name: entry.name,
            muscle: entry.muscle || (exMeta ? exMeta.muscle : ''),
            items: []
          });
        }
        byExercise.get(exKey).items.push(entry);
      }

      const exGroupsHTML = Array.from(byExercise.values()).map((grp) => {
        const grpSets = grp.items.reduce((s, l) => s + Number(l.sets || 0), 0);
        const grpVol = grp.items.reduce((s, l) => s + Number(l.weight || 0) * Number(l.reps || 0) * Number(l.sets || 0), 0);
        return `
          <div class="ex-log-group">
            <div class="ex-log-head">
              <div class="ex-log-name">
                <span>${grp.name}</span>
                ${grp.muscle ? `<span class="ex-log-muscle">${grp.muscle}</span>` : ''}
              </div>
              <span class="ex-log-subtotal">${grpSets} 組 · ${Math.round(grpVol)} kg</span>
            </div>
            <div class="ex-set-list">
              ${grp.items.map((l) => {
                const vol = Math.round(Number(l.weight || 0) * Number(l.reps || 0) * Number(l.sets || 0));
                return `
                  <div class="log-item">
                    <div>
                      <p style="margin:0;">${l.time || '已記錄'}</p>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                      <div class="log-metrics">
                        <strong>${l.weight} kg × ${l.reps} 下 · ${l.sets} 組</strong>
                        <span style="font-size:11px;color:var(--text-muted);">容量 ${vol} kg</span>
                      </div>
                      <button type="button" class="del-log-btn" data-del-log="${l.id}" aria-label="刪除紀錄">×</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');

      const cardioGroupHTML = cardioEntries.length ? `
        <div class="ex-log-group">
          <div class="ex-log-head">
            <div class="ex-log-name">
              <span>🏃 Cardio 有氧運動</span>
              <span class="ex-log-muscle cardio">有氧</span>
            </div>
            <span class="ex-log-subtotal">${dayCardioMin} 分鐘</span>
          </div>
          <div class="ex-set-list">
            ${cardioEntries.map((l) => {
              const distPart = l.distance ? ` · ${l.distance} km` : '';
              const calPart = l.calories ? `${l.calories} kcal${l.calAuto ? '（估算）' : ''}` : '';
              return `
                <div class="log-item">
                  <div>
                    <h4 style="margin:0;font-size:13.5px;">${l.name}（${l.intensity || '中'}強度）</h4>
                    <p style="margin:2px 0 0;">${l.time || '已記錄'}${distPart}</p>
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <div class="log-metrics">
                      <strong style="color:var(--cyan);">${l.minutes} 分鐘</strong>
                      ${calPart ? `<span style="font-size:11px;color:var(--text-muted);">${calPart}</span>` : ''}
                    </div>
                    <button type="button" class="del-log-btn" data-del-log="${l.id}" aria-label="刪除紀錄">×</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : '';

      const headerSummaryParts = [];
      if (byExercise.size) headerSummaryParts.push(`${byExercise.size} 款動作 · ${daySets} 組 · ${Math.round(dayVol)} kg`);
      if (dayCardioMin) headerSummaryParts.push(`有氧 ${dayCardioMin} 分鐘`);

      return `
        <article class="day-log-card">
          <div class="day-log-header">
            <h3 class="day-log-title">
              <span>${dk}</span>
              ${dk === todayKey ? '<span class="today-pill">今日</span>' : ''}
            </h3>
            <span class="day-log-summary">${headerSummaryParts.join(' ｜ ')}</span>
          </div>
          <div class="analysis-box ${analysis.tone}">
            <div class="analysis-head">
              <span class="analysis-badge">${analysis.badge}</span>
              <span class="analysis-tags">${analysis.meta}</span>
            </div>
            <p class="analysis-text">${analysis.text}</p>
          </div>
          <div class="day-log-body">
            ${exGroupsHTML}
            ${cardioGroupHTML}
          </div>
        </article>
      `;
    }).join('');
  }

  function switchTab(tab) {
    state.tab = tab;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    $(`#view-${tab}`).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (tab === 'favorites') renderFavorites();
    if (tab === 'log') renderLogs();
  }

  // Detail modal + animation loop
  function getActiveVariation() {
    const ex = state.activeExercise;
    if (!ex || !ex.variations || !ex.variations.length) return null;
    return ex.variations[state.activeVariationIdx] || ex.variations[0];
  }

  function renderFrame() {
    if (!state.activeExercise) return;
    const v = getActiveVariation();
    const animType = (v && v.animOverride) ? v.animOverride : state.activeExercise.anim;
    const out = window.GymAnimator.render(
      animType,
      state.progress,
      state.showGuide,
      state.angle,
      v ? v.gripWidth : undefined
    );
    elDetailStage.innerHTML = out.svg;
    elPhaseLabel.textContent = out.phase;
    elBreathCue.textContent = out.breath;
    elScrubber.value = Math.round(state.progress * 100);
  }

  function renderVideoPlaceholder(ex) {
    if (!ex || !ex.youtube) {
      elYtBox.innerHTML = `<div class="yt-placeholder"><p>暫無影片連結</p></div>`;
      return;
    }
    const ytUrl = `https://www.youtube.com/watch?v=${ex.youtube.id}`;
    const thumbUrl = `https://i.ytimg.com/vi/${ex.youtube.id}/hqdefault.jpg`;
    const isHttp = location.protocol === 'http:' || location.protocol === 'https:';

    elYtTitle.textContent = ex.youtube.title;
    elYtChannel.textContent = `頻道：${ex.youtube.channel}`;
    elYtExternal.href = ytUrl;

    if (!isHttp) {
      // file:// or sandboxed preview: YouTube blocks iframe embeds (Error 153)
      elYtBox.innerHTML = `
        <a class="yt-thumb-link" href="${ytUrl}" target="_blank" rel="noopener noreferrer" aria-label="喺 YouTube 開啟 ${ex.youtube.title}">
          <img class="yt-thumb-img" src="${thumbUrl}" alt="${ex.youtube.title}" loading="lazy" />
          <div class="yt-thumb-overlay">
            <span class="yt-play-circle">▶</span>
            <p>本機檔案模式唔支援內嵌播放<br/><strong>撳此直接喺 YouTube 開啟 ↗</strong></p>
          </div>
        </a>
      `;
      return;
    }

    elYtBox.innerHTML = `
      <div class="yt-thumb-link" id="loadYtBtn" role="button" tabindex="0" aria-label="載入 YouTube 專業示範影片">
        <img class="yt-thumb-img" src="${thumbUrl}" alt="${ex.youtube.title}" loading="lazy" />
        <div class="yt-thumb-overlay">
          <span class="yt-play-circle">▶</span>
          <p>撳播放鍵載入影片<br/>（播唔到可撳右下「喺 YouTube 開啟 ↗」）</p>
        </div>
      </div>
    `;
    const loadBtn = document.getElementById('loadYtBtn');
    const mountIframe = () => {
      state.videoLoaded = true;
      elYtBox.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${ex.youtube.id}?rel=0&modestbranding=1&autoplay=1" title="${ex.youtube.title}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    };
    if (loadBtn) {
      loadBtn.addEventListener('click', mountIframe);
      loadBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          mountIframe();
        }
      });
    }
  }

  function setMediaMode(mode) {
    state.mediaMode = mode;
    document.querySelectorAll('.media-tab').forEach((btn) => {
      const active = btn.dataset.media === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    const isAnim = mode === 'anim';
    elAnimPanel.hidden = !isAnim;
    elVideoPanel.hidden = isAnim;
    if (isAnim) {
      startLoop();
    } else if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function setAngle(angle) {
    state.angle = angle;
    document.querySelectorAll('.angle-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.angle === angle);
    });
    renderFrame();
  }

  function tick(ts) {
    if (!state.activeExercise || !state.playing || state.mediaMode !== 'anim') {
      state.rafId = null;
      return;
    }
    if (state.lastTs == null) state.lastTs = ts;
    const dt = (ts - state.lastTs) / 1000;
    state.lastTs = ts;
    const cycleSeconds = 4.2 / state.speed;
    state.progress = (state.progress + dt / cycleSeconds) % 1;
    renderFrame();
    state.rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.lastTs = null;
    if (state.playing && state.activeExercise && state.mediaMode === 'anim') {
      state.rafId = requestAnimationFrame(tick);
    }
  }

  function updatePlayBtn() {
    elPlayPauseIcon.textContent = state.playing ? '⏸' : '▶';
    elPlayPauseText.textContent = state.playing ? '暫停' : '播放';
  }

  function updateFavBtn() {
    if (!state.activeExercise) return;
    const isFav = state.favorites.includes(state.activeExercise.id);
    elDetailFavBtn.classList.toggle('is-fav', isFav);
    elDetailFavBtn.setAttribute('aria-label', isFav ? '取消收藏' : '收藏動作');
  }

  function applyVariation(ex, idx) {
    state.activeVariationIdx = idx;
    const hasVars = Boolean(ex.variations && ex.variations.length);
    const v = hasVars ? (ex.variations[idx] || ex.variations[0]) : null;
    const effectiveAnim = (v && v.animOverride) ? v.animOverride : ex.anim;
    const hasRear = window.GymAnimator.hasRearView(effectiveAnim);
    elAngleToggle.hidden = !hasRear;
    if (!hasRear && state.angle === 'rear') {
      state.angle = 'default';
      document.querySelectorAll('.angle-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.angle === 'default');
      });
    }

    if (hasVars) {
      elVariationCard.hidden = false;
      elVariationChips.innerHTML = ex.variations.map((item, i) =>
        `<button type="button" class="chip ${i === idx ? 'active' : ''}" data-var-idx="${i}">${item.label}</button>`
      ).join('');
      elVariationFocus.textContent = `重點目標：${v.focus}`;
    } else {
      elVariationCard.hidden = true;
      elVariationChips.innerHTML = '';
      elVariationFocus.textContent = '';
    }

    const primary = v ? v.primary : ex.primary;
    const secondary = v ? v.secondary : ex.secondary;
    const steps = v ? v.steps : ex.steps;
    const mistakes = v ? v.mistakes : ex.mistakes;
    const tip = v ? v.tip : ex.tip;

    $('#detailTags').innerHTML =
      `<span class="tag">${ex.muscle}</span>` +
      `<span class="tag">${ex.difficulty}</span>` +
      (hasRear ? `<span class="tag" style="color:var(--cyan);background:rgba(56,189,248,0.14);">支援背面視角</span>` : '') +
      primary.map((m) => `<span class="tag primary">${m}</span>`).join('') +
      secondary.map((m) => `<span class="tag secondary">${m}</span>`).join('');

    $('#detailSteps').innerHTML = steps.map((s) => `<li>${s}</li>`).join('');
    $('#detailMistakes').innerHTML = mistakes.map((m) => `<li>${m}</li>`).join('');
    $('#detailTip').textContent = tip;

    renderDetailTodayLogs(ex.id);
    renderFrame();
  }

  function openDetail(id) {
    const ex = window.GYM_EXERCISES.find((e) => e.id === id);
    if (!ex) return;
    state.activeExercise = ex;
    state.progress = 0;
    state.playing = true;
    state.videoLoaded = false;
    state.activeVariationIdx = 0;

    const hasRear = window.GymAnimator.hasRearView(ex.anim);
    elAngleToggle.hidden = !hasRear;
    // Default to rear view for back exercises that have grip variations so user immediately sees grip width change!
    state.angle = (ex.muscle === '背' && hasRear) ? 'rear' : 'default';
    document.querySelectorAll('.angle-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.angle === state.angle);
    });

    $('#detailTitle').textContent = ex.name;
    $('#detailSubtitle').textContent = `${ex.en} · ${ex.equipment}`;
    $('#detailBreathing').textContent = ex.breathing;
    $('#detailTempo').textContent = ex.tempo;

    applyVariation(ex, 0);
    renderVideoPlaceholder(ex);
    renderDetailTodayLogs(ex.id);
    setMediaMode('anim');

    $('#sheetScroll').scrollTop = 0;
    updateFavBtn();
    updatePlayBtn();
    elBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    startLoop();
  }

  function closeDetail() {
    state.activeExercise = null;
    state.videoLoaded = false;
    elYtBox.innerHTML = ''; // Stop any playing YouTube video immediately
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    elBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  // Event listeners
  document.querySelectorAll('.media-tab').forEach((btn) => {
    btn.addEventListener('click', () => setMediaMode(btn.dataset.media));
  });

  document.querySelectorAll('.angle-btn').forEach((btn) => {
    btn.addEventListener('click', () => setAngle(btn.dataset.angle));
  });
  elMuscleChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-muscle]');
    if (!btn) return;
    state.muscle = btn.dataset.muscle;
    renderChips();
    renderLibrary();
  });

  elEquipmentChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-eq]');
    if (!btn) return;
    state.equipment = btn.dataset.eq;
    renderChips();
    renderLibrary();
  });

  elSearchInput.addEventListener('input', () => {
    state.search = elSearchInput.value;
    elClearSearchBtn.hidden = !state.search;
    renderLibrary();
  });

  elClearSearchBtn.addEventListener('click', () => {
    state.search = '';
    elSearchInput.value = '';
    elClearSearchBtn.hidden = true;
    renderLibrary();
    elSearchInput.focus();
  });

  elLogDateChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-log-date]');
    if (!btn) return;
    state.logDateFilter = btn.dataset.logDate;
    renderLogs();
  });

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.exercise-card');
    if (card && card.dataset.id) {
      openDetail(card.dataset.id);
      return;
    }
    const delBtn = e.target.closest('[data-del-log]');
    if (delBtn) {
      const id = delBtn.dataset.delLog;
      state.logs = state.logs.filter((l) => l.id !== id);
      saveJSON(LOG_KEY, state.logs);
      renderLogs();
      if (state.activeExercise) renderDetailTodayLogs(state.activeExercise.id);
      showToast('已刪除該筆紀錄');
    }
  });

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  $('#goLibraryFromFav').addEventListener('click', () => switchTab('library'));
  $('#goLibraryFromLog').addEventListener('click', () => switchTab('library'));

  $('#closeDetailBtn').addEventListener('click', closeDetail);
  elBackdrop.addEventListener('click', (e) => {
    if (e.target === elBackdrop) closeDetail();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !elBackdrop.hidden) closeDetail();
  });

  elPlayPauseBtn.addEventListener('click', () => {
    state.playing = !state.playing;
    updatePlayBtn();
    if (state.playing) startLoop();
  });

  elScrubber.addEventListener('input', () => {
    state.playing = false;
    updatePlayBtn();
    state.progress = Number(elScrubber.value) / 100;
    renderFrame();
  });

  document.querySelectorAll('.speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.speed = Number(btn.dataset.speed);
      document.querySelectorAll('.speed-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  elToggleGuideBtn.addEventListener('click', () => {
    state.showGuide = !state.showGuide;
    elToggleGuideBtn.setAttribute('aria-pressed', String(state.showGuide));
    renderFrame();
  });

  elDetailFavBtn.addEventListener('click', () => {
    if (!state.activeExercise) return;
    const id = state.activeExercise.id;
    const idx = state.favorites.indexOf(id);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast('已取消收藏');
    } else {
      state.favorites.push(id);
      showToast('已加入收藏 ★');
    }
    saveJSON(FAV_KEY, state.favorites);
    updateFavBtn();
    renderLibrary();
    renderFavorites();
  });

  elVariationChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-var-idx]');
    if (!btn || !state.activeExercise) return;
    applyVariation(state.activeExercise, Number(btn.dataset.varIdx));
  });

  $('#quickLogForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.activeExercise) return;
    const weight = Number($('#logWeight').value);
    const reps = Number($('#logReps').value);
    const sets = Number($('#logSets').value);
    if (Number.isNaN(weight) || reps < 1 || sets < 1) return;

    const v = getActiveVariation();
    const displayName = v ? `${state.activeExercise.name}（${v.label}）` : state.activeExercise.name;
    const now = new Date();
    state.logs.unshift({
      id: `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
      exerciseId: state.activeExercise.id,
      name: displayName,
      variation: v ? v.label : '',
      muscle: state.activeExercise.muscle,
      weight,
      reps,
      sets,
      dateKey: getTodayKey(now),
      date: now.toLocaleDateString('zh-HK'),
      time: now.toLocaleTimeString('zh-HK', { hour: '2-digit', minute: '2-digit' })
    });
    saveJSON(LOG_KEY, state.logs);
    renderLogs();
    renderDetailTodayLogs(state.activeExercise.id);
    showToast(`已記錄 ${displayName} (${weight}kg × ${reps})`);
  });

  const elCardioForm = $('#cardioLogForm');
  if (elCardioForm) {
    elCardioForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const type = $('#cardioType').value;
      const intensity = $('#cardioIntensity').value;
      const minutes = Number($('#cardioMinutes').value);
      const distRaw = $('#cardioDistance').value.trim();
      const distance = distRaw ? Number(distRaw) : null;
      const calRaw = $('#cardioCalories').value.trim();
      if (!minutes || minutes < 1) return;

      // Practical MET-based estimate (assuming ~70kg baseline) if calories left blank
      const baseMet = {
        '跑步機': 8.5,
        '斜坡快行': 5.8,
        '健身單車': 6.8,
        '划船機': 7.5,
        '太空漫步機': 6.5,
        '樓梯機': 8.8,
        '跳繩 / HIIT': 10.5,
        '戶外跑 / 游泳': 8.5
      }[type] || 7.0;
      const mult = intensity === '高' ? 1.2 : (intensity === '低' ? 0.72 : 1.0);
      const calAuto = !calRaw;
      const calories = calAuto ? Math.round((baseMet * mult * 70 * minutes) / 60) : Math.max(0, Number(calRaw));

      const now = new Date();
      state.logs.unshift({
        id: `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
        type: 'cardio',
        exerciseId: `cardio-${type}`,
        name: type,
        intensity,
        minutes,
        distance,
        calories,
        calAuto,
        muscle: '有氧',
        dateKey: getTodayKey(now),
        date: now.toLocaleDateString('zh-HK'),
        time: now.toLocaleTimeString('zh-HK', { hour: '2-digit', minute: '2-digit' })
      });
      saveJSON(LOG_KEY, state.logs);
      renderLogs();
      elCardioForm.reset();
      $('#cardioIntensity').value = '中';
      const elDetails = $('#cardioDetails');
      if (elDetails) elDetails.open = false;
      showToast(`已記錄 ${type} ${minutes} 分鐘（約 ${calories} kcal）`);
    });
  }

  $('#clearLogsBtn').addEventListener('click', () => {
    if (state.logs.length === 0) return;
    state.logs = [];
    state.logDateFilter = 'all';
    saveJSON(LOG_KEY, state.logs);
    renderLogs();
    if (state.activeExercise) renderDetailTodayLogs(state.activeExercise.id);
    showToast('已清空全部訓練日誌');
  });

  // Refresh / Update App (clears SW cache ONLY — never touches localStorage workout logs or favorites!)
  const elRefreshBtn = $('#refreshAppBtn');
  const elPtr = $('#ptrIndicator');
  const elPtrIcon = $('#ptrIcon');
  const elPtrText = $('#ptrText');
  let isRefreshingApp = false;

  async function forceCheckUpdate() {
    if (isRefreshingApp) return;
    isRefreshingApp = true;
    if (elRefreshBtn) elRefreshBtn.classList.add('spinning');
    if (elPtr) {
      elPtr.classList.add('visible', 'refreshing');
      elPtr.classList.remove('ready');
      elPtr.style.transform = 'translate(-50%, 6px)';
      if (elPtrIcon) elPtrIcon.textContent = '↻';
      if (elPtrText) elPtrText.textContent = '檢查更新中…';
    }
    showToast('正在檢查最新版本（保留所有訓練 log）…');

    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.update()));
      }
    } catch {
      // Fall back to simple reload even if offline
    }

    const url = new URL(location.href);
    url.searchParams.set('r', String(Date.now()));
    location.replace(url.toString());
  }

  if (elRefreshBtn) {
    elRefreshBtn.addEventListener('click', forceCheckUpdate);
  }

  // Pull-to-Refresh touch gesture (only at top of page when modal is closed)
  let ptrStartY = null;
  let ptrPullDist = 0;
  const PTR_THRESHOLD = 72;

  document.addEventListener('touchstart', (e) => {
    if (isRefreshingApp || !elBackdrop.hidden) {
      ptrStartY = null;
      return;
    }
    if (window.scrollY <= 0 && e.touches.length === 1) {
      ptrStartY = e.touches[0].clientY;
      ptrPullDist = 0;
    } else {
      ptrStartY = null;
    }
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if (ptrStartY === null || isRefreshingApp || !elBackdrop.hidden) return;
    const dy = e.touches[0].clientY - ptrStartY;
    if (dy <= 0 || window.scrollY > 0) {
      ptrPullDist = 0;
      if (elPtr) {
        elPtr.classList.remove('visible', 'ready');
        elPtr.style.transform = 'translate(-50%, -140%)';
      }
      return;
    }
    ptrPullDist = Math.min(dy * 0.55, 110);
    if (ptrPullDist > 12 && elPtr) {
      elPtr.classList.add('visible');
      elPtr.style.transform = `translate(-50%, ${Math.round(ptrPullDist - 54)}px)`;
      if (ptrPullDist >= PTR_THRESHOLD) {
        elPtr.classList.add('ready');
        if (elPtrText) elPtrText.textContent = '放開即更新到最新版';
      } else {
        elPtr.classList.remove('ready');
        if (elPtrText) elPtrText.textContent = '下拉檢查更新';
      }
    }
  }, { passive: true });

  document.addEventListener('touchend', () => {
    if (ptrStartY === null || isRefreshingApp) return;
    const shouldRefresh = ptrPullDist >= PTR_THRESHOLD;
    ptrStartY = null;
    ptrPullDist = 0;
    if (shouldRefresh) {
      forceCheckUpdate();
    } else if (elPtr) {
      elPtr.classList.remove('visible', 'ready');
      elPtr.style.transform = 'translate(-50%, -140%)';
    }
  }, { passive: true });

  // Register Service Worker for offline PWA + auto check update on resume
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js?v=8', { updateViaCache: 'none' }).then((reg) => {
      reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          reg.update().catch(() => {});
        }
      });
    }).catch(() => {});
  }

  // Initial render
  renderChips();
  renderLibrary();
  renderFavorites();
  renderLogs();
})();
