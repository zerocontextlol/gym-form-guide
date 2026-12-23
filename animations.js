/* GymForm Parametric Articulated SVG Animation Engine */
(function () {
  const lerp = (a, b, t) => a + (b - a) * t;
  const lerpPt = (p1, p2, t) => [lerp(p1[0], p2[0], t), lerp(p1[1], p2[1], t)];

  // Smooth ease-in-out for realistic concentric/eccentric pacing
  function phaseToContraction(p) {
    // p in [0, 1]
    // 0.00 - 0.12: Setup pause
    // 0.12 - 0.46: Concentric (0 -> 1)
    // 0.46 - 0.60: Peak squeeze pause (1)
    // 0.60 - 0.94: Eccentric return (1 -> 0)
    // 0.94 - 1.00: Reset pause (0)
    if (p < 0.12) return { c: 0, phase: '預備姿勢', breath: '準備吸氣', phaseIdx: 0 };
    if (p < 0.46) {
      const u = (p - 0.12) / 0.34;
      const e = 0.5 - 0.5 * Math.cos(Math.PI * u);
      return { c: e, phase: '發力階段', breath: '呼氣 Exhale', phaseIdx: 1 };
    }
    if (p < 0.60) return { c: 1, phase: '頂峰收縮', breath: '停頓 1 秒', phaseIdx: 2 };
    if (p < 0.94) {
      const u = (p - 0.60) / 0.34;
      const e = 0.5 + 0.5 * Math.cos(Math.PI * u);
      return { c: e, phase: '慢速還原', breath: '吸氣 Inhale', phaseIdx: 3 };
    }
    return { c: 0, phase: '預備姿勢', breath: '保持張力', phaseIdx: 0 };
  }

  function muscleColor(glow) {
    const alpha = 0.35 + glow * 0.65;
    return `rgba(255, 107, 53, ${alpha.toFixed(2)})`;
  }

  function secColor(glow) {
    const alpha = 0.25 + glow * 0.55;
    return `rgba(245, 158, 11, ${alpha.toFixed(2)})`;
  }

  function limb(a, b, width, color, cap = 'round') {
    return `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="${cap}" />`;
  }

  function joint(pt, r, fill = '#e6edf3', stroke = '#0d1117') {
    return `<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2" />`;
  }

  function head(pt, r = 12) {
    return `<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="${r}" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" />`;
  }

  function arrow(a, b, color = '#38bdf8') {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const px = -uy, py = ux;
    const tip = b;
    const left = [tip[0] - ux * 8 + px * 5, tip[1] - uy * 8 + py * 5];
    const right = [tip[0] - ux * 8 - px * 5, tip[1] - uy * 8 - py * 5];
    return `
      <line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${tip[0].toFixed(1)}" y2="${tip[1].toFixed(1)}" stroke="${color}" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round" opacity="0.9" />
      <polygon points="${tip[0].toFixed(1)},${tip[1].toFixed(1)} ${left[0].toFixed(1)},${left[1].toFixed(1)} ${right[0].toFixed(1)},${right[1].toFixed(1)}" fill="${color}" opacity="0.9" />
    `;
  }

  function floor(y = 186) {
    return `<line x1="16" y1="${y}" x2="304" y2="${y}" stroke="rgba(148,163,184,0.28)" stroke-width="2" stroke-linecap="round" />`;
  }

  function weightStack(x, yTop, c, maxLift = 26) {
    const plates = 5;
    let s = `<rect x="${x - 2}" y="${yTop - 6}" width="32" height="78" rx="4" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1.5" />`;
    for (let i = 0; i < plates; i++) {
      const py = yTop + i * 11 - (i < 3 ? c * maxLift : 0);
      const fill = i < 3 ? '#475569' : '#334155';
      s += `<rect x="${x}" y="${py.toFixed(1)}" width="28" height="8" rx="2" fill="${fill}" stroke="#1e293b" stroke-width="1" />`;
    }
    return s;
  }

  function barbell(x, y, plates = 16) {
    return `
      <line x1="${x - 22}" y1="${y}" x2="${x + 22}" y2="${y}" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round" />
      <circle cx="${x}" cy="${y}" r="${plates}" fill="#334155" stroke="#94a3b8" stroke-width="2.5" />
      <circle cx="${x}" cy="${y}" r="4.5" fill="#cbd5e1" />
    `;
  }

  function dumbbell(x, y, rot = 0) {
    return `
      <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})">
        <rect x="-12" y="-2.5" width="24" height="5" rx="2" fill="#cbd5e1" />
        <rect x="-14" y="-8" width="6" height="16" rx="2" fill="#475569" stroke="#94a3b8" stroke-width="1" />
        <rect x="8" y="-8" width="6" height="16" rx="2" fill="#475569" stroke="#94a3b8" stroke-width="1" />
      </g>
    `;
  }

  function gridBg(showGuide) {
    if (!showGuide) return '';
    return `
      <g stroke="rgba(148,163,184,0.07)" stroke-width="1">
        <line x1="80" y1="10" x2="80" y2="195" />
        <line x1="160" y1="10" x2="160" y2="195" />
        <line x1="240" y1="10" x2="240" y2="195" />
        <line x1="16" y1="60" x2="304" y2="60" />
        <line x1="16" y1="120" x2="304" y2="120" />
      </g>
    `;
  }

  const RIGS = {
    // 1. Chest Press Machine
    'chest-press'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const seat = `<rect x="78" y="132" width="52" height="10" rx="4" fill="#334155"/><rect x="80" y="64" width="12" height="72" rx="4" fill="#475569"/><rect x="86" y="142" width="8" height="44" fill="#334155"/>`;
      const machine = weightStack(248, 86, c, 24) + `<line x1="196" y1="56" x2="248" y2="56" stroke="#64748b" stroke-width="3"/><line x1="248" y1="56" x2="248" y2="${(86 - c * 24).toFixed(1)}" stroke="#94a3b8" stroke-width="2"/>`;
      const hip = [110, 126], sh = [104, 78], hd = [106, 56], kn = [152, 134], ft = [154, 182];
      const elb = lerpPt([88, 100], [148, 92], c);
      const hand = lerpPt([116, 92], [194, 88], c);
      const lever = `<line x1="${hand[0]}" y1="54" x2="${hand[0]}" y2="${hand[1] + 10}" stroke="#64748b" stroke-width="5" stroke-linecap="round"/><circle cx="${hand[0]}" cy="${hand[1]}" r="5" fill="#94a3b8"/>`;
      return floor() + machine + seat +
        limb(hip, kn, 12, '#64748b') + limb(kn, ft, 10, '#64748b') +
        limb(hip, sh, 16, '#94a3b8') +
        `<ellipse cx="116" cy="88" rx="14" ry="11" fill="${m}" opacity="${(0.55 + c * 0.45).toFixed(2)}" />` +
        head(hd) + lever +
        limb(sh, elb, 9, s) + limb(elb, hand, 8, '#cbd5e1') +
        joint(sh, 4) + joint(elb, 3.5) + joint(hand, 4, '#ff6b35') +
        (guide ? arrow([128, 72], [194, 72]) : '');
    },

    // 2. Pec Deck Fly (Front-top stylized view for crystal clarity)
    'pec-deck'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const back = `<rect x="142" y="66" width="36" height="86" rx="8" fill="#334155"/><rect x="132" y="148" width="56" height="14" rx="5" fill="#475569"/>`;
      const cx = 160, cy = 96;
      const spread = lerp(68, 16, c);
      const elbY = lerp(108, 100, c);
      const handY = lerp(80, 96, c);
      const lElb = [cx - spread, elbY], rElb = [cx + spread, elbY];
      const lHand = [cx - spread * 0.92, handY], rHand = [cx + spread * 0.92, handY];
      const lSh = [cx - 24, cy], rSh = [cx + 24, cy];
      return floor() + back +
        // Machine arms
        `<line x1="${cx - 46}" y1="62" x2="${lHand[0]}" y2="${lHand[1]}" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>` +
        `<line x1="${cx + 46}" y1="62" x2="${rHand[0]}" y2="${rHand[1]}" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>` +
        // Torso
        `<rect x="134" y="84" width="52" height="62" rx="14" fill="#94a3b8"/>` +
        // Glowing pecs
        `<ellipse cx="${cx - 12}" cy="100" rx="12" ry="11" fill="${m}"/>` +
        `<ellipse cx="${cx + 12}" cy="100" rx="12" ry="11" fill="${m}"/>` +
        head([cx, 62], 14) +
        // Legs
        limb([cx - 16, 146], [cx - 22, 184], 12, '#64748b') +
        limb([cx + 16, 146], [cx + 22, 184], 12, '#64748b') +
        // Arms
        limb(lSh, lElb, 10, s) + limb(lElb, lHand, 9, '#cbd5e1') +
        limb(rSh, rElb, 10, s) + limb(rElb, rHand, 9, '#cbd5e1') +
        joint(lHand, 5, '#ff6b35') + joint(rHand, 5, '#ff6b35') +
        (guide ? arrow([cx - 56, 72], [cx - 16, 86]) + arrow([cx + 56, 72], [cx + 16, 86]) : '');
    },

    // 3. Smith Machine Incline Press
    'smith-incline'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const rails = `<line x1="168" y1="20" x2="168" y2="186" stroke="#64748b" stroke-width="5"/><line x1="168" y1="186" x2="210" y2="186" stroke="#475569" stroke-width="5"/>`;
      const bench = `<line x1="94" y1="146" x2="168" y2="96" stroke="#475569" stroke-width="11" stroke-linecap="round"/><rect x="130" y="138" width="44" height="8" rx="3" fill="#334155"/><line x1="148" y1="146" x2="148" y2="186" stroke="#334155" stroke-width="8"/>`;
      const hip = [148, 132], sh = [120, 92], hd = [106, 74], kn = [190, 142], ft = [196, 182];
      const barY = lerp(74, 34, c);
      const hand = [168, barY];
      const elb = lerpPt([142, 106], [156, 60], c);
      return floor() + rails + bench +
        limb(hip, kn, 12, '#64748b') + limb(kn, ft, 10, '#64748b') +
        limb(hip, sh, 16, '#94a3b8') +
        `<ellipse cx="132" cy="96" rx="13" ry="9" transform="rotate(-32 132 96)" fill="${m}"/>` +
        head(hd) +
        limb(sh, elb, 9, s) + limb(elb, hand, 8, '#cbd5e1') +
        barbell(168, barY, 15) +
        (guide ? arrow([192, 86], [192, 34]) : '');
    },

    // 4. Lat Pulldown
    'lat-pulldown'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const frame = `<line x1="148" y1="18" x2="210" y2="18" stroke="#64748b" stroke-width="5"/><line x1="210" y1="18" x2="210" y2="186" stroke="#475569" stroke-width="6"/>` + weightStack(232, 86, c, 28);
      const seat = `<rect x="116" y="138" width="52" height="10" rx="4" fill="#334155"/><rect x="138" y="148" width="8" height="38" fill="#334155"/><rect x="152" y="114" width="22" height="8" rx="4" fill="#475569"/>`;
      const hip = [138, 132], sh = lerpPt([138, 82], [126, 86], c), hd = lerpPt([138, 60], [122, 64], c);
      const kn = [174, 132], ft = [174, 182];
      const barY = lerp(38, 82, c);
      const hand = [148, barY];
      const elb = lerpPt([142, 60], [128, 112], c);
      const cable = `<line x1="148" y1="18" x2="148" y2="${barY}" stroke="#cbd5e1" stroke-width="2"/><line x1="148" y1="18" x2="246" y2="18" stroke="#94a3b8" stroke-width="2"/><line x1="246" y1="18" x2="246" y2="${(86 - c * 28).toFixed(1)}" stroke="#94a3b8" stroke-width="2"/>`;
      return floor() + frame + seat + cable +
        limb(hip, kn, 12, '#64748b') + limb(kn, ft, 10, '#64748b') +
        limb(hip, sh, 16, '#94a3b8') +
        `<ellipse cx="${lerp(132, 124, c)}" cy="106" rx="9" ry="18" fill="${m}"/>` +
        head(hd) +
        limb(sh, elb, 9, m) + limb(elb, hand, 8, s) +
        `<line x1="126" y1="${barY}" x2="170" y2="${barY}" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>` +
        joint(hand, 4, '#ff6b35') +
        (guide ? arrow([186, 40], [186, 86]) : '');
    },

    // 5. Seated Cable Row
    'cable-row'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const bench = `<rect x="74" y="138" width="90" height="10" rx="4" fill="#334155"/><rect x="196" y="114" width="10" height="44" rx="3" fill="#475569"/>` + weightStack(248, 86, c, 26);
      const hip = [110, 130], sh = lerpPt([118, 84], [100, 82], c), hd = lerpPt([122, 62], [102, 60], c);
      const kn = [154, 130], ft = [196, 138];
      const hand = lerpPt([176, 104], [116, 114], c);
      const elb = lerpPt([142, 98], [76, 112], c);
      const cable = `<line x1="210" y1="108" x2="${hand[0]}" y2="${hand[1]}" stroke="#cbd5e1" stroke-width="2.2"/><line x1="210" y1="108" x2="262" y2="108" stroke="#94a3b8" stroke-width="1.5"/>`;
      return floor() + bench + cable +
        limb(hip, kn, 12, '#64748b') + limb(kn, ft, 10, '#64748b') +
        limb(hip, sh, 16, '#94a3b8') +
        `<ellipse cx="${lerp(110, 98, c)}" cy="100" rx="9" ry="16" fill="${m}"/>` +
        head(hd) +
        limb(sh, elb, 9, s) + limb(elb, hand, 8, '#cbd5e1') +
        joint(hand, 4.5, '#ff6b35') +
        (guide ? arrow([172, 82], [118, 88]) : '');
    },

    // 6. Single-Arm Dumbbell Row
    'db-row'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const bench = `<rect x="86" y="128" width="110" height="10" rx="4" fill="#475569"/><line x1="100" y1="138" x2="100" y2="186" stroke="#334155" stroke-width="6"/><line x1="184" y1="138" x2="184" y2="186" stroke="#334155" stroke-width="6"/>`;
      const hip = [110, 92], sh = [174, 88], hd = [200, 84];
      const suppHand = [180, 126], suppKnee = [112, 124];
      const standKnee = [98, 138], standFt = [86, 182];
      const elb = lerpPt([168, 122], [128, 72], c);
      const hand = lerpPt([172, 158], [134, 106], c);
      return floor() + bench +
        limb(hip, standKnee, 11, '#64748b') + limb(standKnee, standFt, 10, '#64748b') +
        limb(hip, suppKnee, 10, '#475569') +
        limb(sh, suppHand, 8, '#64748b') +
        limb(hip, sh, 17, '#94a3b8') +
        `<ellipse cx="144" cy="84" rx="18" ry="8" fill="${m}"/>` +
        head(hd, 11) +
        dumbbell(hand[0], hand[1], 0) +
        limb(sh, elb, 9, m) + limb(elb, hand, 8, s) +
        joint(hand, 4, '#ff6b35') +
        (guide ? arrow([188, 152], [150, 102]) : '');
    },

    // 7. Shoulder Press Machine
    'shoulder-press'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const seat = `<rect x="130" y="138" width="60" height="12" rx="4" fill="#334155"/><rect x="144" y="64" width="32" height="78" rx="6" fill="#475569"/>`;
      const cx = 160;
      const elbY = lerp(108, 64, c), handY = lerp(74, 34, c);
      const lElb = [cx - 46, elbY], rElb = [cx + 46, elbY];
      const lHand = [cx - lerp(44, 24, c), handY], rHand = [cx + lerp(44, 24, c), handY];
      return floor() + seat +
        limb([cx - 16, 146], [cx - 24, 184], 12, '#64748b') +
        limb([cx + 16, 146], [cx + 24, 184], 12, '#64748b') +
        `<rect x="136" y="84" width="48" height="58" rx="12" fill="#94a3b8"/>` +
        `<circle cx="${cx - 26}" cy="90" r="10" fill="${m}"/><circle cx="${cx + 26}" cy="90" r="10" fill="${m}"/>` +
        head([cx, 62], 13) +
        `<line x1="${lHand[0] - 12}" y1="${handY}" x2="${lHand[0] + 8}" y2="${handY}" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>` +
        `<line x1="${rHand[0] - 8}" y1="${handY}" x2="${rHand[0] + 12}" y2="${handY}" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>` +
        limb([cx - 24, 90], lElb, 9, m) + limb(lElb, lHand, 8, s) +
        limb([cx + 24, 90], rElb, 9, m) + limb(rElb, rHand, 8, s) +
        joint(lHand, 4.5, '#ff6b35') + joint(rHand, 4.5, '#ff6b35') +
        (guide ? arrow([cx - 66, 90], [cx - 66, 36]) + arrow([cx + 66, 90], [cx + 66, 36]) : '');
    },

    // 8. Dumbbell Lateral Raise
    'lateral-raise'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const cx = 160;
      const angle = lerp(0.18, 1.48, c); // radians from downward
      const armLen = 48;
      const lSh = [cx - 24, 80], rSh = [cx + 24, 80];
      const lHand = [lSh[0] - Math.sin(angle) * armLen, lSh[1] + Math.cos(angle) * armLen];
      const rHand = [rSh[0] + Math.sin(angle) * armLen, rSh[1] + Math.cos(angle) * armLen];
      const lElb = lerpPt(lSh, lHand, 0.52), rElb = lerpPt(rSh, rHand, 0.52);
      lElb[1] += 3; rElb[1] += 3;
      return floor() +
        limb([cx - 12, 128], [cx - 18, 184], 12, '#64748b') +
        limb([cx + 12, 128], [cx + 18, 184], 12, '#64748b') +
        `<rect x="138" y="74" width="44" height="58" rx="12" fill="#94a3b8"/>` +
        `<circle cx="${lSh[0]}" cy="${lSh[1]}" r="11" fill="${m}"/><circle cx="${rSh[0]}" cy="${rSh[1]}" r="11" fill="${m}"/>` +
        head([cx, 52], 13) +
        limb(lSh, lElb, 9, s) + limb(lElb, lHand, 8, '#cbd5e1') +
        limb(rSh, rElb, 9, s) + limb(rElb, rHand, 8, '#cbd5e1') +
        dumbbell(lHand[0], lHand[1], 12) + dumbbell(rHand[0], rHand[1], -12) +
        (guide ? arrow([cx - 46, 126], [cx - 76, 86]) + arrow([cx + 46, 126], [cx + 76, 86]) : '');
    },

    // 9. Cable Face Pull
    'face-pull'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const tower = `<line x1="252" y1="18" x2="252" y2="186" stroke="#475569" stroke-width="7"/>` + `<circle cx="246" cy="58" r="6" fill="#64748b"/>`;
      const hip = [126, 114], sh = lerpPt([130, 74], [122, 74], c), hd = lerpPt([130, 52], [122, 52], c);
      const elb = lerpPt([176, 70], [92, 62], c);
      const hand = lerpPt([214, 62], [136, 48], c);
      const cable = `<line x1="246" y1="58" x2="${hand[0]}" y2="${hand[1]}" stroke="#cbd5e1" stroke-width="2.2"/>`;
      return floor() + tower + cable +
        limb(hip, [118, 184], 12, '#64748b') + limb(hip, [142, 184], 11, '#475569') +
        limb(hip, sh, 16, '#94a3b8') +
        `<ellipse cx="${lerp(122, 114, c)}" cy="72" rx="10" ry="8" fill="${m}"/>` +
        head(hd, 12) +
        limb(sh, elb, 9, m) + limb(elb, hand, 8, s) +
        joint(hand, 4.5, '#ff6b35') +
        (guide ? arrow([214, 44], [144, 44]) : '');
    },

    // 10. Leg Press Machine
    'leg-press'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const seat = `<line x1="72" y1="112" x2="114" y2="162" stroke="#475569" stroke-width="11" stroke-linecap="round"/><line x1="110" y1="162" x2="146" y2="162" stroke="#334155" stroke-width="10" stroke-linecap="round"/>`;
      const track = `<line x1="138" y1="164" x2="256" y2="56" stroke="rgba(148,163,184,0.3)" stroke-width="6" stroke-linecap="round"/>`;
      const hip = [118, 146], sh = [90, 108], hd = [76, 88];
      const kn = lerpPt([132, 92], [174, 108], c);
      const ft = lerpPt([186, 106], [228, 66], c);
      const sled = `<line x1="${ft[0] - 8}" y1="${ft[1] - 26}" x2="${ft[0] + 18}" y2="${ft[1] + 10}" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>` +
                   `<circle cx="${ft[0] + 18}" cy="${ft[1] - 22}" r="14" fill="#334155" stroke="#64748b" stroke-width="2"/>`;
      return floor() + track + seat +
        limb(hip, sh, 16, '#94a3b8') + head(hd) +
        limb(hip, kn, 14, m) + limb(kn, ft, 11, s) +
        sled +
        joint(kn, 4, '#e2e8f0') +
        (guide ? arrow([188, 76], [230, 38]) : '');
    },

    // 11. Leg Extension Machine
    'leg-extension'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const seat = `<rect x="78" y="130" width="66" height="11" rx="4" fill="#334155"/><rect x="80" y="68" width="12" height="66" rx="4" fill="#475569"/><rect x="104" y="141" width="10" height="45" fill="#334155"/>` + weightStack(242, 88, c, 24);
      const hip = [108, 122], sh = [96, 78], hd = [98, 56], kn = [148, 126];
      const ang = lerp(1.52, 0.14, c); // radians from horizontal right
      const ft = [kn[0] + Math.cos(ang) * 48, kn[1] + Math.sin(ang) * 48];
      return floor() + seat +
        limb(hip, sh, 16, '#94a3b8') + head(hd) +
        limb(hip, kn, 14, m) + limb(kn, ft, 11, s) +
        `<line x1="${kn[0]}" y1="${kn[1]}" x2="${ft[0]}" y2="${ft[1]}" stroke="#64748b" stroke-width="2" stroke-dasharray="3 3"/>` +
        `<circle cx="${kn[0]}" cy="${kn[1]}" r="5.5" fill="#94a3b8" stroke="#0d1117" stroke-width="2"/>` +
        `<circle cx="${ft[0] + 6}" cy="${ft[1] - 2}" r="7" fill="#ff6b35"/>` +
        (guide ? arrow([166, 174], [210, 142]) : '');
    },

    // 12. Lying Leg Curl
    'leg-curl'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const bench = `<rect x="66" y="122" width="144" height="12" rx="5" fill="#475569"/><line x1="88" y1="134" x2="88" y2="186" stroke="#334155" stroke-width="6"/><line x1="186" y1="134" x2="186" y2="186" stroke="#334155" stroke-width="6"/>`;
      const hd = [212, 102], sh = [188, 110], hip = [140, 114], kn = [98, 116];
      const ang = lerp(0.08, 1.9, c);
      const ft = [kn[0] - Math.cos(ang) * 46, kn[1] - Math.sin(ang) * 46];
      return floor() + bench +
        limb(hip, sh, 16, '#94a3b8') + head(hd, 11) +
        limb(sh, [196, 134], 8, '#64748b') +
        limb(hip, kn, 14, m) + limb(kn, ft, 11, s) +
        `<circle cx="${kn[0]}" cy="${kn[1]}" r="5" fill="#94a3b8" stroke="#0d1117" stroke-width="2"/>` +
        `<circle cx="${ft[0] - 4}" cy="${ft[1] - 4}" r="7" fill="#ff6b35"/>` +
        (guide ? arrow([46, 102], [86, 56]) : '');
    },

    // 13. Barbell Back Squat
    'squat'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const hip = lerpPt([156, 106], [128, 144], c);
      const kn = lerpPt([160, 146], [182, 138], c);
      const ft = [156, 184];
      const sh = lerpPt([158, 60], [164, 96], c);
      const hd = [sh[0] + 6, sh[1] - 22];
      return floor() +
        limb(hip, kn, 14, m) + limb(kn, ft, 11, s) +
        limb(hip, sh, 16, '#94a3b8') +
        head(hd, 12) +
        barbell(sh[0] - 2, sh[1] - 2, 16) +
        joint(hip, 4) + joint(kn, 4) +
        (guide ? arrow([214, 56], [214, 118]) : '');
    },

    // 14. Cable Triceps Pushdown
    'triceps-pushdown'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const tower = `<line x1="234" y1="18" x2="234" y2="186" stroke="#475569" stroke-width="7"/>` + `<circle cx="226" cy="24" r="6" fill="#64748b"/>`;
      const hip = [132, 116], sh = [142, 70], hd = [146, 48];
      const elb = [146, 102];
      const hand = lerpPt([176, 86], [156, 140], c);
      const cable = `<line x1="226" y1="24" x2="${hand[0]}" y2="${hand[1]}" stroke="#cbd5e1" stroke-width="2.2"/>`;
      return floor() + tower + cable +
        limb(hip, [128, 184], 12, '#64748b') + limb(hip, [146, 184], 11, '#475569') +
        limb(hip, sh, 16, '#94a3b8') + head(hd, 12) +
        limb(sh, elb, 11, m) + limb(elb, hand, 9, s) +
        joint(elb, 4, '#e2e8f0') + joint(hand, 4.5, '#ff6b35') +
        (guide ? arrow([192, 86], [178, 138]) : '');
    },

    // 15. Dumbbell Bicep Curl
    'bicep-curl'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const hip = [150, 116], sh = [152, 70], hd = [154, 48];
      const elb = [154, 108];
      const ang = lerp(1.42, -0.78, c); // hangs down -> curls up
      const hand = [elb[0] + Math.cos(ang) * 40, elb[1] + Math.sin(ang) * 40];
      return floor() +
        limb(hip, [146, 184], 12, '#64748b') + limb(hip, [162, 184], 11, '#475569') +
        limb(hip, sh, 16, '#94a3b8') + head(hd, 12) +
        limb(sh, elb, 11, m) + limb(elb, hand, 9, s) +
        dumbbell(hand[0], hand[1], lerp(0, -60, c)) +
        joint(elb, 4, '#e2e8f0') +
        (guide ? arrow([198, 140], [198, 80]) : '');
    },

    // 16. Preacher Curl Machine
    'preacher-curl'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const seat = `<rect x="86" y="136" width="44" height="10" rx="4" fill="#334155"/><line x1="108" y1="146" x2="108" y2="186" stroke="#334155" stroke-width="7"/>`;
      const pad = `<line x1="138" y1="90" x2="176" y2="132" stroke="#475569" stroke-width="14" stroke-linecap="round"/><line x1="158" y1="122" x2="158" y2="186" stroke="#334155" stroke-width="7"/>`;
      const hip = [108, 130], sh = [126, 86], hd = [124, 62];
      const elb = [166, 122];
      const hand = lerpPt([204, 142], [148, 76], c);
      return floor() + seat + pad +
        limb(hip, [140, 146], 11, '#64748b') + limb([140, 146], [140, 184], 10, '#64748b') +
        limb(hip, sh, 16, '#94a3b8') + head(hd, 12) +
        limb(sh, elb, 11, m) + limb(elb, hand, 9, s) +
        joint(elb, 4, '#e2e8f0') + joint(hand, 5, '#ff6b35') +
        (guide ? arrow([212, 130], [176, 72]) : '');
    },

    // 17. Ab Crunch Machine
    'ab-crunch'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const seat = `<rect x="92" y="136" width="54" height="10" rx="4" fill="#334155"/><rect x="92" y="146" width="8" height="40" fill="#334155"/>` + weightStack(244, 88, c, 24);
      const hip = [118, 128];
      const sh = lerpPt([104, 78], [142, 92], c);
      const hd = lerpPt([100, 56], [156, 74], c);
      const hand = [sh[0] + 18, sh[1] + 10];
      return floor() + seat +
        limb(hip, [158, 136], 12, '#64748b') + limb([158, 136], [158, 184], 10, '#64748b') +
        // Spine curve / crunch torso
        `<path d="M ${hip[0]} ${hip[1]} Q ${lerp(106, 116, c)} ${lerp(104, 114, c)} ${sh[0]} ${sh[1]}" fill="none" stroke="${m}" stroke-width="18" stroke-linecap="round"/>` +
        head(hd, 12) +
        limb(sh, hand, 8, s) +
        joint(hand, 5, '#ff6b35') +
        (guide ? arrow([118, 56], [160, 72]) : '');
    },

    // 18. Forearm Plank (subtle isometric core pulse + breath wave)
    'plank'(c, guide) {
      const m = muscleColor(0.55 + c * 0.4);
      const s = secColor(0.45 + c * 0.4);
      const ft = [66, 148], kn = [118, 140], hip = [160, 128], sh = [218, 122], elb = [218, 154], hand = [250, 154], hd = [244, 112];
      return floor(160) +
        // Alignment guide line
        (guide ? `<line x1="60" y1="146" x2="250" y2="112" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 5" opacity="0.75"/>` : '') +
        limb(ft, kn, 11, '#64748b') + limb(kn, hip, 12, s) +
        limb(hip, sh, 16, '#94a3b8') +
        `<ellipse cx="184" cy="132" rx="22" ry="8" fill="${m}"/>` +
        limb(sh, elb, 9, s) + limb(elb, hand, 9, '#cbd5e1') +
        head(hd, 12) +
        joint(hip, 4, '#38bdf8') + joint(sh, 4, '#38bdf8');
    },

    // 19. Seated Leg Curl (Dual-function leg machine — downward/backward push!)
    'seated-leg-curl'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const seat = `<rect x="78" y="130" width="66" height="11" rx="4" fill="#334155"/><rect x="80" y="68" width="12" height="66" rx="4" fill="#475569"/><rect x="104" y="141" width="10" height="45" fill="#334155"/>` + weightStack(242, 88, c, 24);
      const hip = [108, 122], sh = [96, 78], hd = [98, 56], kn = [148, 126];
      // Starts straight forward (~0.12 rad), curls DOWN & BACK under the seat (~1.72 rad)
      const ang = lerp(0.14, 1.72, c);
      const ft = [kn[0] + Math.cos(ang) * 48, kn[1] + Math.sin(ang) * 48];
      return floor() + seat +
        limb(hip, sh, 16, '#94a3b8') + head(hd) +
        // Thigh with glowing hamstring underneath
        limb(hip, kn, 14, '#94a3b8') +
        `<ellipse cx="128" cy="131" rx="16" ry="6" fill="${m}"/>` +
        // Top thigh lock-down pad
        `<rect x="122" y="109" width="22" height="8" rx="4" fill="#38bdf8"/>` +
        limb(kn, ft, 11, s) +
        `<circle cx="${kn[0]}" cy="${kn[1]}" r="5.5" fill="#94a3b8" stroke="#0d1117" stroke-width="2"/>` +
        // Ankle roller pad behind the calf/heel pushing DOWN
        `<circle cx="${ft[0] - 5}" cy="${ft[1] + 5}" r="7" fill="#ff6b35"/>` +
        (guide ? arrow([214, 134], [156, 178]) : '') +
        `<text x="160" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">雙向腿機（向下壓）：鎖實大腿墊 · 膕繩肌發力勾壓</text>`;
    },

    // 20. Reverse Pec Deck (Rear Delt Fly — facing the chest pad!)
    'reverse-pec-deck'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const cx = 160;
      const spread = lerp(16, 70, c); // starts in front, swings OUT & BACK
      const handY = lerp(82, 92, c);
      const lHand = [cx - spread, handY], rHand = [cx + spread, handY];
      const lSh = [cx - 26, 86], rSh = [cx + 26, 86];
      const scX = lerp(18, 8, c);
      return floor() +
        // Chest pad facing forward
        `<rect x="132" y="142" width="56" height="10" rx="4" fill="#334155"/>` +
        limb([cx - 16, 142], [cx - 22, 184], 12, '#64748b') +
        limb([cx + 16, 142], [cx + 22, 184], 12, '#64748b') +
        // Machine swing arms
        `<line x1="${cx - 18}" y1="62" x2="${lHand[0]}" y2="${lHand[1]}" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>` +
        `<line x1="${cx + 18}" y1="62" x2="${rHand[0]}" y2="${rHand[1]}" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>` +
        // Rear view of torso facing the chest pad
        `<path d="M ${cx - 30} 82 L ${cx + 30} 82 L ${cx + 20} 142 L ${cx - 20} 142 Z" fill="#64748b"/>` +
        // Glowing Rear Delts & Rhomboids
        `<circle cx="${cx - 26}" cy="86" r="11" fill="${m}"/><circle cx="${cx + 26}" cy="86" r="11" fill="${m}"/>` +
        `<ellipse cx="${cx - scX}" cy="100" rx="8" ry="12" fill="${s}"/>` +
        `<ellipse cx="${cx + scX}" cy="100" rx="8" ry="12" fill="${s}"/>` +
        head([cx, 60], 13) +
        limb(lSh, lHand, 9, '#cbd5e1') +
        limb(rSh, rHand, 9, '#cbd5e1') +
        joint(lHand, 5, '#ff6b35') + joint(rHand, 5, '#ff6b35') +
        (guide ? arrow([cx - 26, 70], [cx - 68, 78]) + arrow([cx + 26, 70], [cx + 68, 78]) : '') +
        `<text x="${cx}" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">蝴蝶機反坐（背面視角）：後三角肌向兩側拉開</text>`;
    },

    // 21. Horizontal Seated Leg Press (Life Fitness — sliding seat carriage, fixed footplate)
    'seated-leg-press'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      // Weight stack tower in background (matches photo center-back)
      const tower = `<rect x="112" y="34" width="66" height="118" rx="6" fill="#1e293b" stroke="rgba(148,163,184,0.22)" stroke-width="1.5"/>` +
                    weightStack(130, 74, c, 24);
      // Horizontal floor rail
      const rail = `<line x1="56" y1="176" x2="274" y2="176" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>` +
                   `<line x1="60" y1="176" x2="60" y2="112" stroke="#475569" stroke-width="6" stroke-linecap="round"/>`;
      // Fixed angled black footplate on the left
      const footplate = `<line x1="64" y1="98" x2="88" y2="148" stroke="#0f172a" stroke-width="12" stroke-linecap="round"/>` +
                        `<line x1="64" y1="98" x2="88" y2="148" stroke="#475569" stroke-width="2" stroke-dasharray="4 4"/>`;
      // Sliding seat carriage moves HORIZONTALLY right when knees extend
      const shift = c * 46;
      const seatX = 152 + shift;
      const seat = `<rect x="${seatX.toFixed(1)}" y="132" width="52" height="10" rx="4" fill="#b45309"/>` +
                   `<line x1="${(seatX + 46).toFixed(1)}" y1="136" x2="${(seatX + 60).toFixed(1)}" y2="74" stroke="#b45309" stroke-width="11" stroke-linecap="round"/>` +
                   `<line x1="${(seatX + 26).toFixed(1)}" y1="142" x2="${(seatX + 26).toFixed(1)}" y2="176" stroke="#64748b" stroke-width="8"/>` +
                   // Side grip handle bar
                   `<line x1="${(seatX + 10).toFixed(1)}" y1="144" x2="${(seatX + 48).toFixed(1)}" y2="144" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>`;
      const ft = [82, 126];
      const hip = [seatX + 34, 122];
      const sh = [seatX + 44, 78];
      const hd = [seatX + 42, 56];
      const kn = lerpPt([118, 92], [140, 114], c);
      return floor(184) + tower + rail + footplate + seat +
        // Torso & head
        limb(hip, sh, 16, '#94a3b8') + head(hd, 11) +
        // Hand gripping side handle under seat
        limb(sh, [seatX + 26, 142], 8, '#cbd5e1') +
        // Thigh (glowing quads) + Lower leg (shin/calf)
        limb(hip, kn, 14, m) + limb(kn, ft, 11, s) +
        joint(kn, 4, '#e2e8f0') + joint(hip, 4, '#e2e8f0') +
        (guide ? arrow([184, 48], [244, 48]) : '') +
        `<text x="160" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">坐姿水平腿推機：雙腳踩穩固定踏板 · 座椅水平後推（膝微曲）</text>`;
    }
  };

  // Dedicated Rear View rigs showing scapular retraction, lats, rear delts, glutes, hamstrings & triceps
  const REAR_RIGS = {
    'lat-pulldown'(c, guide, gripWidth = 'wide') {
      const m = muscleColor(c), s = secColor(c);
      const cx = 160;
      const gripMap = {
        wide:   { handX: 58, elbStart: 56, elbEnd: 44, barHalf: 74, caption: '背面視角（寬握）：背闊肌上外側寬度 · 倒三角' },
        medium: { handX: 38, elbStart: 40, elbEnd: 34, barHalf: 62, caption: '背面視角（中握）：背闊肌整體均衡發力' },
        close:  { handX: 14, elbStart: 26, elbEnd: 22, barHalf: 24, caption: '背面視角（窄握/對握）：下背闊肌拉伸 + 厚度' }
      };
      const g = gripMap[gripWidth] || gripMap.wide;
      const barY = lerp(34, 78, c);
      const lHand = [cx - g.handX, barY], rHand = [cx + g.handX, barY];
      const lSh = [cx - 28, 86], rSh = [cx + 28, 86];
      const lElb = lerpPt([cx - g.elbStart, 62], [cx - g.elbEnd, 110], c);
      const rElb = lerpPt([cx + g.elbStart, 62], [cx + g.elbEnd, 110], c);
      // Scapulae pinch inward & slightly downward
      const scX = lerp(16, 8, c);
      const scY = lerp(96, 104, c);
      return floor() +
        `<rect x="130" y="142" width="60" height="10" rx="4" fill="#334155"/>` +
        `<line x1="${cx}" y1="10" x2="${cx}" y2="${barY}" stroke="#cbd5e1" stroke-width="2"/>` +
        `<line x1="${cx - g.barHalf}" y1="${barY}" x2="${cx + g.barHalf}" y2="${barY}" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>` +
        // Legs seated
        limb([cx - 18, 142], [cx - 22, 184], 12, '#64748b') +
        limb([cx + 18, 142], [cx + 22, 184], 12, '#64748b') +
        // Back torso V-taper
        `<path d="M ${cx - 32} 84 L ${cx + 32} 84 L ${cx + 20} 142 L ${cx - 20} 142 Z" fill="#64748b" stroke="#475569" stroke-width="1.5"/>` +
        // Glowing Lats (V shape wings)
        `<path d="M ${cx - 30} 92 Q ${cx - 36} 118 ${cx - 16} 138 L ${cx - 8} 102 Z" fill="${m}"/>` +
        `<path d="M ${cx + 30} 92 Q ${cx + 36} 118 ${cx + 16} 138 L ${cx + 8} 102 Z" fill="${m}"/>` +
        // Rhomboids / Scapulae
        `<ellipse cx="${cx - scX}" cy="${scY}" rx="8" ry="11" fill="${s}"/>` +
        `<ellipse cx="${cx + scX}" cy="${scY}" rx="8" ry="11" fill="${s}"/>` +
        // Spine center line
        `<line x1="${cx}" y1="78" x2="${cx}" y2="140" stroke="rgba(15,23,42,0.45)" stroke-width="2"/>` +
        head([cx, 62], 13) +
        limb(lSh, lElb, 10, s) + limb(lElb, lHand, 9, '#cbd5e1') +
        limb(rSh, rElb, 10, s) + limb(rElb, rHand, 9, '#cbd5e1') +
        joint(lHand, 4.5, '#ff6b35') + joint(rHand, 4.5, '#ff6b35') +
        (guide ? arrow([cx - g.elbStart - 10, 62], [cx - g.elbEnd - 8, 108]) + arrow([cx + g.elbStart + 10, 62], [cx + g.elbEnd + 8, 108]) : '') +
        `<text x="${cx}" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">${g.caption}</text>`;
    },

    'cable-row'(c, guide, gripWidth = 'close') {
      const m = muscleColor(c), s = secColor(c);
      const cx = 160;
      const scX = lerp(20, 7, c); // Scapulae retract toward spine
      const shW = lerp(34, 28, c);
      const gripMap = {
        wide:   { e0: 68, e1: 54, y0: 90, y1: 98, caption: '背面視角（寬握）：菱形肌 · 中斜方肌 · 後肩' },
        medium: { e0: 56, e1: 42, y0: 98, y1: 108, caption: '背面視角（寬對握）：中背與背闊肌均衡夾緊' },
        close:  { e0: 44, e1: 30, y0: 104, y1: 118, caption: '背面視角（窄對握）：手肘貼身 · 集中背闊肌' }
      };
      const g = gripMap[gripWidth] || gripMap.close;
      const elbX = lerp(g.e0, g.e1, c);
      const elbY = lerp(g.y0, g.y1, c);
      return floor() +
        `<rect x="128" y="142" width="64" height="10" rx="4" fill="#334155"/>` +
        limb([cx - 18, 142], [cx - 24, 184], 12, '#64748b') +
        limb([cx + 18, 142], [cx + 24, 184], 12, '#64748b') +
        // Back torso
        `<path d="M ${cx - shW} 82 L ${cx + shW} 82 L ${cx + 21} 142 L ${cx - 21} 142 Z" fill="#64748b"/>` +
        // Mid-back / Rhomboids & Mid Traps highlight
        `<ellipse cx="${cx - scX}" cy="102" rx="11" ry="15" fill="${m}"/>` +
        `<ellipse cx="${cx + scX}" cy="102" rx="11" ry="15" fill="${m}"/>` +
        // Lats secondary
        `<ellipse cx="${cx - 22}" cy="122" rx="7" ry="14" fill="${s}"/>` +
        `<ellipse cx="${cx + 22}" cy="122" rx="7" ry="14" fill="${s}"/>` +
        `<line x1="${cx}" y1="78" x2="${cx}" y2="140" stroke="rgba(15,23,42,0.5)" stroke-width="2"/>` +
        head([cx, 60], 13) +
        limb([cx - shW + 2, 88], [cx - elbX, elbY], 10, s) +
        limb([cx + shW - 2, 88], [cx + elbX, elbY], 10, s) +
        joint([cx - elbX, elbY], 5, '#ff6b35') +
        joint([cx + elbX, elbY], 5, '#ff6b35') +
        (guide ? arrow([cx - 32, 102], [cx - 8, 102]) + arrow([cx + 32, 102], [cx + 8, 102]) : '') +
        `<text x="${cx}" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">${g.caption}</text>`;
    },

    'db-row'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const cx = 160;
      const rElbY = lerp(138, 92, c);
      const rHandY = lerp(164, 120, c);
      return floor() +
        `<rect x="108" y="136" width="56" height="10" rx="4" fill="#475569"/>` +
        `<path d="M ${cx - 28} 82 L ${cx + 28} 82 L ${cx + 22} 138 L ${cx - 22} 138 Z" fill="#64748b"/>` +
        // Right side active lat glowing
        `<ellipse cx="${cx + 16}" cy="108" rx="13" ry="18" fill="${m}"/>` +
        `<ellipse cx="${cx + 10}" cy="92" rx="8" ry="8" fill="${s}"/>` +
        `<line x1="${cx}" y1="78" x2="${cx}" y2="138" stroke="rgba(15,23,42,0.5)" stroke-width="2"/>` +
        head([cx, 62], 12) +
        // Support left arm
        limb([cx - 26, 86], [cx - 34, 136], 9, '#64748b') +
        // Active right arm
        limb([cx + 26, 86], [cx + 42, rElbY], 10, m) +
        limb([cx + 42, rElbY], [cx + 46, rHandY], 9, '#cbd5e1') +
        dumbbell(cx + 46, rHandY, 0) +
        limb([cx - 14, 138], [cx - 16, 178], 11, '#475569') +
        limb([cx + 14, 138], [cx + 26, 182], 11, '#64748b') +
        (guide ? arrow([cx + 66, 158], [cx + 66, 102]) : '') +
        `<text x="${cx}" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">背面視角：單邊背闊肌拉起 · 脊柱唔好旋轉</text>`;
    },

    'face-pull'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const cx = 160;
      const elbX = lerp(42, 64, c), elbY = lerp(88, 86, c);
      const handX = lerp(24, 72, c), handY = lerp(88, 48, c);
      return floor() +
        `<path d="M ${cx - 30} 82 L ${cx + 30} 82 L ${cx + 20} 140 L ${cx - 20} 140 Z" fill="#64748b"/>` +
        // Rear delts + upper back highlight
        `<circle cx="${cx - 26}" cy="84" r="11" fill="${m}"/>` +
        `<circle cx="${cx + 26}" cy="84" r="11" fill="${m}"/>` +
        `<ellipse cx="${cx}" cy="96" rx="18" ry="12" fill="${s}"/>` +
        head([cx, 60], 13) +
        limb([cx - 14, 140], [cx - 18, 184], 12, '#64748b') +
        limb([cx + 14, 140], [cx + 18, 184], 12, '#64748b') +
        limb([cx - 26, 86], [cx - elbX, elbY], 9, m) + limb([cx - elbX, elbY], [cx - handX, handY], 8, '#cbd5e1') +
        limb([cx + 26, 86], [cx + elbX, elbY], 9, m) + limb([cx + elbX, elbY], [cx + handX, handY], 8, '#cbd5e1') +
        joint([cx - handX, handY], 4.5, '#ff6b35') + joint([cx + handX, handY], 4.5, '#ff6b35') +
        (guide ? arrow([cx - 28, 72], [cx - 64, 48]) + arrow([cx + 28, 72], [cx + 64, 48]) : '') +
        `<text x="${cx}" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">背面視角：肩外旋拉向耳側 · 後三角肌收緊</text>`;
    },

    'lateral-raise'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const cx = 160;
      const angle = lerp(0.18, 1.48, c);
      const len = 48;
      const lHand = [cx - 26 - Math.sin(angle) * len, 82 + Math.cos(angle) * len];
      const rHand = [cx + 26 + Math.sin(angle) * len, 82 + Math.cos(angle) * len];
      return floor() +
        `<path d="M ${cx - 28} 80 L ${cx + 28} 80 L ${cx + 20} 134 L ${cx - 20} 134 Z" fill="#64748b"/>` +
        `<circle cx="${cx - 26}" cy="82" r="12" fill="${m}"/><circle cx="${cx + 26}" cy="82" r="12" fill="${m}"/>` +
        `<path d="M ${cx - 16} 76 Q ${cx} 68 ${cx + 16} 76 Z" fill="${s}"/>` +
        head([cx, 56], 13) +
        limb([cx - 12, 134], [cx - 18, 184], 12, '#64748b') + limb([cx + 12, 134], [cx + 18, 184], 12, '#64748b') +
        limb([cx - 26, 82], lHand, 9, '#cbd5e1') + limb([cx + 26, 82], rHand, 9, '#cbd5e1') +
        dumbbell(lHand[0], lHand[1], 10) + dumbbell(rHand[0], rHand[1], -10) +
        (guide ? arrow([cx - 46, 126], [cx - 78, 86]) + arrow([cx + 46, 126], [cx + 78, 86]) : '') +
        `<text x="${cx}" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">背面視角：避免聳肩 · 中後束平衡發力</text>`;
    },

    'shoulder-press'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const cx = 160;
      const elbY = lerp(108, 62, c), handY = lerp(74, 34, c);
      return floor() +
        `<rect x="132" y="140" width="56" height="10" rx="4" fill="#334155"/>` +
        `<path d="M ${cx - 28} 82 L ${cx + 28} 82 L ${cx + 20} 140 L ${cx - 20} 140 Z" fill="#64748b"/>` +
        `<circle cx="${cx - 26}" cy="84" r="11" fill="${m}"/><circle cx="${cx + 26}" cy="84" r="11" fill="${m}"/>` +
        `<ellipse cx="${cx}" cy="98" rx="16" ry="12" fill="${s}"/>` +
        head([cx, 60], 13) +
        limb([cx - 16, 140], [cx - 22, 184], 12, '#64748b') + limb([cx + 16, 140], [cx + 22, 184], 12, '#64748b') +
        limb([cx - 26, 84], [cx - 48, elbY], 9, m) + limb([cx - 48, elbY], [cx - lerp(46, 26, c), handY], 8, '#cbd5e1') +
        limb([cx + 26, 84], [cx + 48, elbY], 9, m) + limb([cx + 48, elbY], [cx + lerp(46, 26, c), handY], 8, '#cbd5e1') +
        (guide ? arrow([cx - 66, 86], [cx - 66, 36]) + arrow([cx + 66, 86], [cx + 66, 36]) : '') +
        `<text x="${cx}" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">背面視角：肩部與上背穩定支撐</text>`;
    },

    'squat'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const cx = 160;
      const hipY = lerp(108, 142, c);
      const shY = lerp(64, 98, c);
      const knOut = lerp(22, 34, c); // Knees track OUT over toes
      const knY = lerp(146, 142, c);
      return floor() +
        `<path d="M ${cx - 24} ${shY} L ${cx + 24} ${shY} L ${cx + 20} ${hipY} L ${cx - 20} ${hipY} Z" fill="#64748b"/>` +
        // Glutes highlight
        `<ellipse cx="${cx - 12}" cy="${hipY + 2}" rx="12" ry="11" fill="${m}"/>` +
        `<ellipse cx="${cx + 12}" cy="${hipY + 2}" rx="12" ry="11" fill="${m}"/>` +
        // Legs tracking outward
        limb([cx - 14, hipY], [cx - knOut, knY], 13, s) + limb([cx - knOut, knY], [cx - 28, 184], 11, '#94a3b8') +
        limb([cx + 14, hipY], [cx + knOut, knY], 13, s) + limb([cx + knOut, knY], [cx + 28, 184], 11, '#94a3b8') +
        head([cx, shY - 22], 12) +
        `<line x1="${cx - 72}" y1="${shY + 4}" x2="${cx + 72}" y2="${shY + 4}" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>` +
        `<rect x="${cx - 78}" y="${shY - 12}" width="10" height="32" rx="3" fill="#334155"/><rect x="${cx + 68}" y="${shY - 12}" width="10" height="32" rx="3" fill="#334155"/>` +
        (guide ? arrow([cx - 32, 134], [cx - 54, 134]) + arrow([cx + 32, 134], [cx + 54, 134]) : '') +
        `<text x="${cx}" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">背面視角：雙膝順腳尖向外打開 · 臀肌發力</text>`;
    },

    'leg-curl'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const cx = 160;
      const ftY = lerp(164, 96, c);
      return floor() +
        `<rect x="112" y="76" width="96" height="92" rx="12" fill="#334155" opacity="0.5"/>` +
        `<ellipse cx="${cx - 18}" cy="92" rx="16" ry="12" fill="${s}"/>` +
        `<ellipse cx="${cx + 18}" cy="92" rx="16" ry="12" fill="${s}"/>` +
        // Hamstrings glowing
        `<ellipse cx="${cx - 18}" cy="118" rx="12" ry="22" fill="${m}"/>` +
        `<ellipse cx="${cx + 18}" cy="118" rx="12" ry="22" fill="${m}"/>` +
        // Lower legs curling up toward glutes
        limb([cx - 18, 136], [cx - 18, ftY], 12, '#cbd5e1') +
        limb([cx + 18, 136], [cx + 18, ftY], 12, '#cbd5e1') +
        `<rect x="${cx - 42}" y="${ftY - 6}" width="84" height="12" rx="6" fill="#ff6b35"/>` +
        (guide ? arrow([cx - 52, 160], [cx - 52, 98]) + arrow([cx + 52, 160], [cx + 52, 98]) : '') +
        `<text x="${cx}" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">背面視角：膕繩肌對稱收縮 · 腳踝保持平直</text>`;
    },

    'triceps-pushdown'(c, guide) {
      const m = muscleColor(c), s = secColor(c);
      const cx = 160;
      const flare = lerp(10, 26, c);
      const handY = lerp(106, 146, c);
      return floor() +
        `<path d="M ${cx - 28} 76 L ${cx + 28} 76 L ${cx + 20} 138 L ${cx - 20} 138 Z" fill="#64748b"/>` +
        head([cx, 54], 12) +
        limb([cx - 14, 138], [cx - 18, 184], 12, '#64748b') + limb([cx + 14, 138], [cx + 18, 184], 12, '#64748b') +
        // Triceps glowing on back of upper arms
        limb([cx - 28, 78], [cx - 32, 108], 13, m) +
        limb([cx + 28, 78], [cx + 32, 108], 13, m) +
        limb([cx - 32, 108], [cx - flare - 20, handY], 9, s) +
        limb([cx + 32, 108], [cx + flare + 20, handY], 9, s) +
        joint([cx - flare - 20, handY], 5, '#ff6b35') + joint([cx + flare + 20, handY], 5, '#ff6b35') +
        (guide ? arrow([cx - 42, 114], [cx - 52, 148]) + arrow([cx + 42, 114], [cx + 52, 148]) : '') +
        `<text x="${cx}" y="196" text-anchor="middle" fill="#94a3b8" font-size="9">背面視角：肱三頭肌外側頭與長頭收縮</text>`;
    }
  };

  window.GymAnimator = {
    hasRearView(animType) {
      return Boolean(REAR_RIGS[animType]);
    },
    render(animType, progress, showGuide = true, angle = 'default', gripWidth = undefined) {
      const state = phaseToContraction(progress);
      const useRear = angle === 'rear' && REAR_RIGS[animType];
      const drawFn = useRear ? REAR_RIGS[animType] : (RIGS[animType] || RIGS['chest-press']);
      const svg = `
        <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="動作姿勢動畫">
          ${gridBg(showGuide)}
          ${drawFn(state.c, showGuide, gripWidth)}
        </svg>
      `;
      return { svg, ...state, isRear: useRear };
    }
  };
})();
