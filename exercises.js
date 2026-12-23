/* GymForm 18 Core Gym Equipment Exercise Library */
window.GYM_MUSCLES = ['全部', '胸', '背', '肩', '腿', '手臂', '核心'];
window.GYM_EQUIPMENTS = ['全部器材', '固定器械', '繩索', '自由重量', '徒手'];

window.GYM_EXERCISES = [
  // ================= 胸 CHEST =================
  {
    id: 'chest-press-machine',
    hasRearView: false,
    youtube: { id: '2y6ntGVg4dw', channel: "PureGym", title: "How To Use The Chest Press Machine" },
    name: '胸部推舉機',
    en: 'Chest Press Machine',
    muscle: '胸',
    equipment: '固定器械',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['胸大肌'],
    secondary: ['前三角肌', '肱三頭肌'],
    breathing: '向前推呼氣 · 慢回吸氣',
    tempo: '2-1-3-0',
    anim: 'chest-press',
    steps: [
      '調校座椅高度，令把手與胸口中線（乳頭連線）大致齊平。',
      '雙腳踩實地面，收緊核心，肩胛骨微微向後下沉貼緊靠背。',
      '呼氣時穩定向前推起把手，手肘保持微曲唔好完全鎖死。',
      '頂峰停頓約 1 秒感受胸肌收縮，吸氣慢速控制還原至胸前兩側。'
    ],
    mistakes: [
      '聳肩推舉，令上斜方肌代償及肩關節受壓。',
      '推到最盡時完全鎖死手肘，令壓力落喺關節而唔係胸肌。',
      '放回時太急太鬆，令配重片直接撞擊。'
    ],
    tip: '想像用「手肘內側互相夾近」而唔係單純用手推，胸肌發力感會明顯得多。',
    variations: [
          {
                "id": "chest-press-std",
                "label": "水平寬握",
                "en": "Standard Wide Grip",
                "focus": "胸大肌中束整體力量",
                "primary": [
                      "胸大肌"
                ],
                "secondary": [
                      "前三角肌",
                      "肱三頭肌"
                ],
                "steps": [
                      "調校座椅，把手對齊胸口中線。",
                      "沉肩貼實背墊，呼氣穩定向前推出，手肘保持微曲。",
                      "頂峰停頓 1 秒，吸氣慢速控回胸前兩側。"
                ],
                "mistakes": [
                      "聳肩推舉。",
                      "推盡時完全鎖死手肘。"
                ],
                "tip": "想像「手肘內側互相夾近」，胸肌發力感最明顯。"
          },
          {
                "id": "chest-press-neutral",
                "label": "窄對握 / 內胸",
                "en": "Neutral / Vertical Grip",
                "focus": "內胸擠壓 + 肱三頭肌參與",
                "primary": [
                      "胸大肌內側",
                      "肱三頭肌"
                ],
                "secondary": [
                      "前三角肌"
                ],
                "steps": [
                      "改握垂直對握把手（掌心相對），手肘貼近身體兩側。",
                      "呼氣時向前推直並專注夾緊胸口中線。",
                      "吸氣慢速還原至雙肘略超過身體側面。"
                ],
                "mistakes": [
                      "手肘大幅向外打開，失去對握優勢。",
                      "回程太急撞擊配重片。"
                ],
                "tip": "對肩關節非常友善，特別適合有肩夾擠感覺嘅朋友！"
          },
          {
                "id": "chest-press-unilateral",
                "label": "單手輪流推",
                "en": "Single-Arm Alternating",
                "focus": "矯正左右力差 + 核心抗旋轉",
                "primary": [
                      "胸大肌",
                      "核心穩定肌"
                ],
                "secondary": [
                      "前三角肌",
                      "肱三頭肌"
                ],
                "steps": [
                      "選擇較輕配重，保持身體中軸完全正面向前唔扭動。",
                      "單手推出並頂峰收縮 1 秒，慢速放回後換另一邊。"
                ],
                "mistakes": [
                      "推嗰邊肩膀離開背墊扭身借力。"
                ],
                "tip": "每邊做相同次數，先從較弱嗰邊開始決定組數同次數！"
          }
    ]
  },
  {
    id: 'pec-deck-fly',
    hasRearView: false,
    youtube: { id: 'H4mVGHaK2f4', channel: "Colossus Fitness", title: "How to PERFECT The Pec Deck (Mistakes & Tips)" },
    name: '蝴蝶機夾胸',
    en: 'Pec Deck Fly',
    muscle: '胸',
    equipment: '固定器械',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['胸大肌內側', '胸大肌'],
    secondary: ['前三角肌'],
    breathing: '夾埋呼氣 · 打開吸氣',
    tempo: '2-1-3-0',
    anim: 'pec-deck',
    steps: [
      '坐穩並貼緊靠背，手肘微微彎曲並保持固定角度。',
      '雙臂打開至身體側面感覺胸肌輕微拉伸（唔好過分拉後）。',
      '呼氣時以弧形軌跡將雙手向胸前中間夾近，頂峰擠壓 1 秒。',
      '吸氣時有控制咁慢慢打開還原。'
    ],
    mistakes: [
      '打開得太後，導致肩膀前側韌帶過度拉扯。',
      '手肘角度不停變動，變咗做推舉而唔係夾胸。',
      '含胸圓肩夾埋，胸肌反而縮埋唔能夠充分收縮。'
    ],
    tip: '保持「挺胸沉肩」，全程當自己抱住一棵大樹咁畫弧線。',
    variations: [
          {
                "id": "pec-deck-chest",
                "label": "向前夾胸",
                "en": "Pec Deck Chest Fly",
                "focus": "胸大肌整體與中縫擠壓",
                "primary": [
                      "胸大肌內側",
                      "胸大肌"
                ],
                "secondary": [
                      "前三角肌"
                ],
                "steps": [
                      "背貼靠墊面向前坐，將搖臂調至身體側面微微拉伸位置。",
                      "手肘微曲固定角度，呼氣時以弧形向胸前夾埋，停頓 1 秒。",
                      "吸氣慢速打開還原。"
                ],
                "mistakes": [
                      "打開得太後拉傷前肩。",
                      "手肘屈伸變咗做推胸。"
                ],
                "tip": "挺胸沉肩，當自己抱住一棵大樹咁畫弧線。"
          },
          {
                "id": "pec-deck-reverse",
                "label": "反向飛鳥（後肩）",
                "en": "Reverse Pec Deck (Rear Delt)",
                "animOverride": "reverse-pec-deck",
                "focus": "後三角肌 · 菱形肌 · 改善圓肩",
                "primary": [
                      "後三角肌"
                ],
                "secondary": [
                      "菱形肌",
                      "中斜方肌"
                ],
                "steps": [
                      "將機器插銷調至最前（靠近靠背），改為**胸口貼住靠墊、面向機器**坐穩。",
                      "雙手握住橫向把手，手肘微曲保持與肩齊平。",
                      "呼氣時由後三角肌帶動將雙臂向兩側後方打開至身體平面，停頓 1 秒。",
                      "吸氣慢速控回，唔好完全放盡卸力。"
                ],
                "mistakes": [
                      "聳肩發力，變成全練上斜方肌。",
                      "過度向後甩背借力。"
                ],
                "tip": "一部蝴蝶機其實可以**正坐練胸、反坐練後肩**！做反向飛鳥記住用較輕重量。"
          }
    ]
  },
  {
    id: 'smith-incline-press',
    hasRearView: false,
    youtube: { id: '8urE8Z8AMQ4', channel: "Renaissance Periodization", title: "Smith Machine Incline Press" },
    name: '史密斯機上斜卧推',
    en: 'Smith Machine Incline Press',
    muscle: '胸',
    equipment: '固定器械',
    difficulty: '中階',
    diffClass: 'medium',
    primary: ['上胸大肌'],
    secondary: ['前三角肌', '肱三頭肌'],
    breathing: '上推呼氣 · 下放吸氣',
    tempo: '2-0-3-0',
    anim: 'smith-incline',
    steps: [
      '斜凳調至約 30–45 度，確保槓鈴垂直下放時會落喺鎖骨下方 2–3cm 處。',
      '雙手握距比肩寬少少，轉動手腕解鎖安全鉤。',
      '吸氣慢速下放槓鈴至接近上胸，前臂全程保持接近垂直。',
      '呼氣穩定推上，手肘微曲唔好鎖死。完成後記得確實掛返安全鉤。'
    ],
    mistakes: [
      '凳嘅角度太斜（超過 45°），變成主要練肩膀。',
      '槓鈴落喺頸部或太近肚臍，軌跡唔啱。',
      '手肘向外開成 90 度，增加肩夾擠風險。'
    ],
    tip: '記得先調好兩側安全限位器（Safety Stops），單人訓練都安全得多。',
    variations: [
          {
                "id": "smith-incline",
                "label": "上斜卧推（上胸）",
                "en": "Smith Incline Press",
                "focus": "上胸大肌",
                "primary": [
                      "上胸大肌"
                ],
                "secondary": [
                      "前三角肌",
                      "肱三頭肌"
                ],
                "steps": [
                      "斜凳調 30–45°，確保槓鈴垂直落喺鎖骨下方 2–3cm。",
                      "轉腕解鎖後吸氣慢落至接近上胸，呼氣穩定推上。"
                ],
                "mistakes": [
                      "凳調太斜變練肩膀。",
                      "手肘向外張開 90°。"
                ],
                "tip": "先設好兩側安全限位器，單人練重重量更安心。"
          },
          {
                "id": "smith-flat",
                "label": "平板卧推（中胸）",
                "en": "Smith Flat Bench Press",
                "focus": "整體胸大肌力量",
                "primary": [
                      "胸大肌中束"
                ],
                "secondary": [
                      "前三角肌",
                      "肱三頭肌"
                ],
                "steps": [
                      "改用平凳對齊槓鈴落點於胸口中線。",
                      "肩胛後收下沉貼凳，慢落 3 秒、穩定推起。"
                ],
                "mistakes": [
                      "槓鈴反彈胸口。",
                      "臀部離凳借力。"
                ],
                "tip": "固定軌跡唔使分心平衡，適合專注衝擊胸肌張力。"
          },
          {
                "id": "smith-squat",
                "label": "史密斯深蹲（腿臀）",
                "en": "Smith Machine Squat",
                "animOverride": "squat",
                "focus": "股四頭肌 · 臀大肌",
                "primary": [
                      "股四頭肌",
                      "臀大肌"
                ],
                "secondary": [
                      "膕繩肌",
                      "核心"
                ],
                "steps": [
                      "雙腳比肩微闊並稍為**向前踏出半步**，槓鈴穩放上斜方肌。",
                      "屈膝屈髖慢落至大腿與地面平行，腳掌踩實蹬起。"
                ],
                "mistakes": [
                      "腳太靠後令腰部過度前傾。",
                      "膝蓋內扣。"
                ],
                "tip": "史密斯深蹲特別適合將重心稍後放，集中炸股四頭肌！"
          },
          {
                "id": "smith-row",
                "label": "史密斯俯身划船（背）",
                "en": "Smith Bent-Over Row",
                "animOverride": "db-row",
                "focus": "背闊肌 · 中背部厚度",
                "primary": [
                      "背闊肌",
                      "中背部"
                ],
                "secondary": [
                      "後三角肌",
                      "肱二頭肌",
                      "豎脊肌"
                ],
                "steps": [
                      "雙手正握略寬於肩，屈髖俯身約 45°，腰背保持平直。",
                      "呼氣時將槓鈴拉向下胸 / 上腹，頂峰夾背 1 秒後慢放。"
                ],
                "mistakes": [
                      "拱背圓腰。",
                      "上身大幅挺直甩槓借力。"
                ],
                "tip": "史密斯機其實係健身室最萬能嘅多用途架之一！"
          }
    ]
  },

  // ================= 背 BACK =================
  {
    id: 'lat-pulldown',
    hasRearView: true,
    youtube: { id: 'CAwf7n6Luuc', channel: "ScottHermanFitness", title: "How To: Lat Pulldown | 3 GOLDEN RULES" },
    name: '高位下拉機',
    en: 'Lat Pulldown',
    muscle: '背',
    equipment: '繩索',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['背闊肌'],
    secondary: ['大圓肌', '肱二頭肌', '斜方肌中下部'],
    breathing: '下拉呼氣 · 上回吸氣',
    tempo: '2-1-3-0',
    anim: 'lat-pulldown',
    steps: [
      '大腿墊壓穩大腿，雙腳踩實，雙手寬握長桿（比肩寬約一拳半）。',
      '挺胸、上半身微微後傾約 10–15 度，視線微望向上。',
      '先做「沉肩」，呼氣時帶動手肘向身體兩側下方拉，將桿拉至上胸鎖骨前。',
      '頂峰停頓夾背 1 秒，吸氣慢速控制讓雙臂完全伸展上去。'
    ],
    mistakes: [
      '成個人大幅度向後搖，用慣性借力拉落嚟。',
      '拉到頸後面（頸後下拉容易傷肩頸關節）。',
      '淨係用手臂死拉，肩膀全程聳起。'
    ],
    tip: '將手掌當成純粹嘅「掛鉤」，專注諗住「用手肘撞落褲袋」。',
    variations: [
      {
        id: 'wide-overhand',
        label: '寬握正手',
        en: 'Wide Overhand Grip',
        gripWidth: 'wide',
        focus: '背闊肌上外側寬度（倒三角）',
        primary: ['背闊肌（上外側）', '大圓肌'],
        secondary: ['中下斜方肌', '菱形肌', '肱二頭肌'],
        steps: [
          '雙手寬握長桿彎角位置（約肩寬 1.5 倍），掌心向前。',
          '挺胸沉肩，上半身微微後傾 10–15 度，視線微望向上。',
          '呼氣時帶動手肘向身體兩側下方拉，將桿拉至上胸鎖骨位置。',
          '頂峰夾背停頓 1 秒，吸氣慢速控回至雙臂完全伸展。'
        ],
        mistakes: [
          '握得太闊（超過 2 倍肩寬），反而縮短動作幅度。',
          '拉到頸後面（容易傷肩頸）。',
          '過度後仰用腰力甩落嚟。'
        ],
        tip: '主力練「背嘅闊度」！想像手肘向下畫一個大弧線插入褲袋。'
      },
      {
        id: 'medium-overhand',
        label: '中握正手',
        en: 'Shoulder-Width Overhand',
        gripWidth: 'medium',
        focus: '背闊肌整體均衡 · 力量輸出最大',
        primary: ['背闊肌（中下部）', '大圓肌'],
        secondary: ['菱形肌', '肱二頭肌', '後三角肌'],
        steps: [
          '雙手握距與肩同寬或略寬少少，掌心向前。',
          '挺胸坐穩、核心收緊，上半身微傾約 10 度。',
          '呼氣時手肘沿身體兩側斜下方拉低至鎖骨 / 上胸前。',
          '吸氣慢速放回至肩胛骨充分拉伸。'
        ],
        mistakes: [
          '肩膀全程聳起，令斜方肌上束過度代償。',
          '頂峰只拉到下巴位置，未充分收縮背肌。',
          '回放時太急令配重片相撞。'
        ],
        tip: '最平衡、力學效率最高嘅握法，做大重量主項必選！'
      },
      {
        id: 'close-underhand',
        label: '窄握反手',
        en: 'Close Underhand (Supinated)',
        gripWidth: 'close',
        focus: '下背闊肌拉伸 + 二頭肌參與',
        primary: ['背闊肌（下部）', '肱二頭肌'],
        secondary: ['菱形肌', '大圓肌', '後三角肌'],
        steps: [
          '掌心向自己（反手）窄握長桿，雙手距離與肩同寬或略窄。',
          '保持腰背挺直、挺胸微後傾。',
          '呼氣時雙肘緊貼身體前側向下拉，拉至上胸位置。',
          '停頓 1 秒擠壓下背闊肌，再慢速伸直雙臂還原。'
        ],
        mistakes: [
          '淨係用二頭肌彎舉發力，完全無沉肩夾背。',
          '手肘向外打開，令手腕及肩膀受壓。',
          '圓背含胸借力拉低。'
        ],
        tip: '因為手肘貼身向前行，可以比寬握拉得更低，對**下背闊肌**拉伸極好！'
      },
      {
        id: 'neutral-vbar',
        label: 'V-Bar 對握',
        en: 'Close Neutral / V-Bar Grip',
        gripWidth: 'close',
        focus: '中下背厚度 · 對肩腕最友善',
        primary: ['背闊肌（中下部）', '中背部'],
        secondary: ['肱肌', '肱二頭肌', '大圓肌'],
        steps: [
          '裝上 V-Bar 窄對握把（雙掌相對），坐穩壓實大腿墊。',
          '挺胸收緊核心，上半身微後傾約 15 度。',
          '呼氣時將手肘向腰兩側下方拉，把 V-Bar 拉至胸骨中段。',
          '頂峰夾緊中背停頓 1 秒，吸氣慢速放回拉伸。'
        ],
        mistakes: [
          '腰部過度後拗，變成拉向肚臍借力。',
          '手腕屈曲死握，令前臂好快攰。',
          '未放夠高（無拉伸）就急住拉下一一下。'
        ],
        tip: '對肩關節同手腕壓力最細，新手或想加強背肌厚度極推薦用呢款。'
      }
    ]
  },
  {
    id: 'seated-cable-row',
    hasRearView: true,
    youtube: { id: 'GZbfZ033f74', channel: "ScottHermanFitness", title: "How To: Seated Low Row" },
    name: '坐姿划船機',
    en: 'Seated Cable Row',
    muscle: '背',
    equipment: '繩索',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['中背部', '菱形肌', '背闊肌'],
    secondary: ['後三角肌', '肱二頭肌'],
    breathing: '向後拉呼氣 · 向前伸吸氣',
    tempo: '2-1-3-0',
    anim: 'cable-row',
    steps: [
      '雙腳踩穩踏板，膝蓋保持微曲，腰背打直挺胸坐穩。',
      '雙手握緊 V-bar 手柄，吸氣讓肩胛骨適度向前延伸。',
      '呼氣時保持上身穩定，手肘貼近身體向後拉至肚臍位置，用力夾緊肩胛骨。',
      '停頓 1 秒後，慢速控回起始位置。'
    ],
    mistakes: [
      '拱背圓肩，令下背部承受不必要壓力。',
      '每次拉都大幅前後晃動上半身借力。',
      '手肘打開太高，變成練斜方肌上束。'
    ],
    tip: '拉到盡頭時想像兩塊肩胛骨中間「夾住一支筆」。',
    variations: [
      {
        id: 'row-vbar',
        label: 'V-Bar 窄對握',
        en: 'Close Neutral V-Bar',
        gripWidth: 'close',
        focus: '背闊肌中下部 + 整體厚度',
        primary: ['背闊肌', '中背部'],
        secondary: ['菱形肌', '肱二頭肌'],
        steps: [
          '裝上 V-Bar 窄手柄，雙腳踩穩踏板，膝蓋微曲。',
          '挺胸打直腰背，手肘緊貼身體兩側向**肚臍方向**後拉。',
          '頂峰停頓夾背 1 秒，吸氣慢速控回讓肩胛適度前伸。'
        ],
        mistakes: [
          '成個人大幅前後擺動借力。',
          '拉得太高去到胸口，失去背闊肌角度。'
        ],
        tip: '手肘越貼身、拉越近肚臍，就越集中刺激**背闊肌**！'
      },
      {
        id: 'row-wide-overhand',
        label: '寬握正手',
        en: 'Wide Overhand Bar',
        gripWidth: 'wide',
        focus: '上背厚度 · 菱形肌 · 後三角肌',
        primary: ['菱形肌', '中斜方肌', '後三角肌'],
        secondary: ['上背闊肌', '肱二頭肌'],
        steps: [
          '裝上長直桿寬握（約肩寬 1.3 倍），掌心向下。',
          '保持腰背穩定，手肘向外打開約 45–60 度，將桿拉向**下胸口**。',
          '用力夾緊兩塊肩胛骨停頓 1 秒，慢速還原。'
        ],
        mistakes: [
          '聳肩拉，變成全部落喺上斜方肌。',
          '手肘拉得太後但無夾緊肩胛骨。'
        ],
        tip: '主力改善寒背圓肩，集中雕刻**上中背厚度**同後肩！'
      },
      {
        id: 'row-wide-neutral',
        label: '寬對握 (MAG)',
        en: 'Wide Neutral Grip',
        gripWidth: 'medium',
        focus: '背闊肌與菱形肌均衡發力',
        primary: ['中背部', '菱形肌', '背闊肌'],
        secondary: ['後三角肌', '肱肌'],
        steps: [
          '使用 MAG 寬握或雙 D 把對握，保持肩部放鬆下沉。',
          '呼氣時手肘呈約 30–45 度向後拉至胸腹交界處。',
          '頂峰擠壓背肌 1 秒，吸氣慢速控回。'
        ],
        mistakes: [
          '圓背拱腰拉重量。',
          '回程太快令背肌失去張力。'
        ],
        tip: '結合窄對握嘅舒適感同寬握嘅上背刺激，極適合做背日主訓練！'
      }
    ]
  },
  {
    id: 'db-single-row',
    hasRearView: true,
    youtube: { id: 'dFzUjzfih7k', channel: "Max Euceda", title: "How to do the SINGLE ARM DUMBBELL ROW! (2 Min Tutorial)" },
    name: '啞鈴單臂划船',
    en: 'Single-Arm Dumbbell Row',
    muscle: '背',
    equipment: '自由重量',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['背闊肌', '中背部'],
    secondary: ['後三角肌', '肱二頭肌', '核心'],
    breathing: '拉起呼氣 · 放下吸氣',
    tempo: '2-1-3-0',
    anim: 'db-row',
    steps: [
      '同側手掌同膝蓋支撐喺平凳上，保持背部平直如桌面。',
      '另一隻腳踩穩地面，持啞鈴嘅手自然垂直下垂。',
      '呼氣時沿住弧線將手肘拉向臀部 / 髖關節方向，啞鈴貼近身體側面。',
      '頂峰停頓 1 秒，再吸氣慢速下放至背闊肌完全拉伸。'
    ],
    mistakes: [
      '將啞鈴垂直拉上心口（容易變成手臂發力）。',
      '用力扭轉身體借力拉起啞鈴。',
      '低頭縮頸，破壞脊椎中立位。'
    ],
    tip: '保持腰部唔旋轉，專注單邊背肌發力，左右兩邊各做相同次數。'
  },

  // ================= 肩 SHOULDERS =================
  {
    id: 'shoulder-press-machine',
    hasRearView: true,
    youtube: { id: '3R14MnZbcpw', channel: "Colossus Fitness", title: "How to PROPERLY Shoulder Machine Press" },
    name: '坐姿肩推機',
    en: 'Shoulder Press Machine',
    muscle: '肩',
    equipment: '固定器械',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['前三角肌', '中三角肌'],
    secondary: ['肱三頭肌', '斜方肌'],
    breathing: '推上呼氣 · 落返吸氣',
    tempo: '2-0-3-0',
    anim: 'shoulder-press',
    steps: [
      '調校座椅，令握把起始位置大約同下巴或耳朵齊平。',
      '背部貼穩靠背，收緊腹肌避免過度拗腰。',
      '呼氣時向上穩定推起，手肘微微內收並唔好完全鎖死。',
      '吸氣時慢速下放返到耳仔側面位置。'
    ],
    mistakes: [
      '下背大幅離開靠背，變成「站姿式上胸推」。',
      '手肘鎖死兼聳肩，容易令頸部痠痛。',
      '放得太低超過個人肩關節活動度。'
    ],
    tip: '全程收緊肚皮同貼實背墊，肩部力量輸出會更集中安全。',
    variations: [
          {
                "id": "shoulder-wide",
                "label": "寬握正手",
                "en": "Wide Overhand Grip",
                "focus": "中三角肌 + 整體肩寬",
                "primary": [
                      "中三角肌",
                      "前三角肌"
                ],
                "secondary": [
                      "肱三頭肌",
                      "斜方肌"
                ],
                "steps": [
                      "把手調齊下巴 / 耳側高度，背部貼實靠墊。",
                      "呼氣推上至手肘微曲唔鎖死，吸氣慢速控回。"
                ],
                "mistakes": [
                      "下背離墊過度拗腰。",
                      "聳肩頂頸。"
                ],
                "tip": "收緊腹肌貼實背墊，肩部力量輸出最直接。"
          },
          {
                "id": "shoulder-neutral",
                "label": "窄握 / 對握",
                "en": "Neutral / Hammer Grip",
                "focus": "前三角肌 · 對肩關節最友善",
                "primary": [
                      "前三角肌",
                      "肱三頭肌"
                ],
                "secondary": [
                      "中三角肌"
                ],
                "steps": [
                      "雙掌相對握住內側對握把手，手肘保持微微向前。",
                      "呼氣向上穩定推直，吸氣慢回至耳側水平。"
                ],
                "mistakes": [
                      "推到最頂完全鎖死關節。",
                      "放得太低令前肩不適。"
                ],
                "tip": "如果做寬握肩膀有「咯咯聲」或不適，改用對握會舒服好多！"
          }
    ]
  },
  {
    id: 'db-lateral-raise',
    hasRearView: true,
    youtube: { id: 'XPPfnSEATJA', channel: "Mind Pump TV", title: "How to do a Dumbbell Lateral Raise" },
    name: '啞鈴側平舉',
    en: 'Dumbbell Lateral Raise',
    muscle: '肩',
    equipment: '自由重量',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['中三角肌'],
    secondary: ['前三角肌', '上斜方肌'],
    breathing: '舉起呼氣 · 放下吸氣',
    tempo: '2-1-3-0',
    anim: 'lateral-raise',
    steps: [
      '站立或坐姿，雙手拎輕重量啞鈴垂喺身體兩側，上身微前傾約 10 度。',
      '手肘保持微曲並固定角度，想像手腕沿「肩胛骨平面」（稍向前 20–30°）抬起。',
      '呼氣時抬起雙臂至與地面大致平行（約肩高），停頓半秒。',
      '吸氣慢速控制落返大腿側面，唔好完全放鬆跌落去。'
    ],
    mistakes: [
      '用太重啞鈴，靠擺腰同聳肩甩上去。',
      '抬得過高（超過耳高），斜方肌會搶晒發力。',
      '刻意過度內旋手腕「倒水」，容易造成肩夾擠。'
    ],
    tip: '揀輕少少嘅重量，想像「用手肘向外推開兩道門」，中三角肌會即刻有灼熱感。'
  },
  {
    id: 'cable-face-pull',
    hasRearView: true,
    youtube: { id: '0Po47vvj9g4', channel: "PureGym", title: "How To Do Cable Face Pulls" },
    name: '繩索面拉',
    en: 'Cable Face Pull',
    muscle: '肩',
    equipment: '繩索',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['後三角肌', '菱形肌'],
    secondary: ['外旋肌群', '中斜方肌'],
    breathing: '拉向面呼氣 · 放回吸氣',
    tempo: '2-1-3-0',
    anim: 'face-pull',
    steps: [
      '將滑輪調到約額頭或眼睛高度，裝上繩索配件（Rope Attachment）。',
      '雙手握住繩頭退後一步拉緊繩索，企穩收緊核心。',
      '呼氣時將繩索拉向眉心兩側，同時向外拉開繩尾並做肩外旋（拇指指後）。',
      '停頓 1–2 秒夾緊後肩同上背，吸氣慢速放回。'
    ],
    mistakes: [
      '拉到下巴以下或胸口（變成划船）。',
      '重量太重，令成個人向前被扯或腰向後拗。',
      '只拉直唔外旋，失去改善圓肩嘅效果。'
    ],
    tip: '圓肩低頭族必練動作！頂峰動作好似喺度擺「雙手展示二頭肌」姿勢就啱。',
    variations: [
          {
                "id": "fp-standard",
                "label": "繩索面拉（外旋）",
                "en": "Cable Face Pull",
                "focus": "後三角肌 + 肩外旋改善圓肩",
                "primary": [
                      "後三角肌",
                      "外旋肌群"
                ],
                "secondary": [
                      "菱形肌",
                      "中斜方肌"
                ],
                "steps": [
                      "滑輪調齊額頭高度，裝繩索。",
                      "呼氣拉向眉心兩側同時**向外拉開並做肩外旋（拇指指後）**。"
                ],
                "mistakes": [
                      "拉到胸口變划船。",
                      "無做肩外旋動作。"
                ],
                "tip": "頂峰擺出「雙手展示二頭肌」姿勢就最標準！"
          },
          {
                "id": "fp-rear-fly",
                "label": "高位反向飛鳥",
                "en": "High-Cable Rear Delt Fly",
                "animOverride": "reverse-pec-deck",
                "focus": "孤立後三角肌後束",
                "primary": [
                      "後三角肌"
                ],
                "secondary": [
                      "菱形肌",
                      "斜方肌"
                ],
                "steps": [
                      "滑輪調至肩高，交叉雙手握住左右兩邊繩索 / D 把（唔用手柄亦可以直接握繩頭）。",
                      "手肘微曲固定角度，呼氣向身體兩側後方拉開畫弧線。"
                ],
                "mistakes": [
                      "手肘不停屈伸變成划船。",
                      "聳肩發力。"
                ],
                "tip": "重量唔需要大，追求 12–15 下極緻灼熱感就啱晒。"
          }
    ]
  },

  // ================= 腿 LEGS =================
  {
    id: 'leg-press-machine',
    hasRearView: false,
    youtube: { id: '8vk6rWMSxOk', channel: "Renaissance Periodization", title: "7 Leg Press Mistakes and How to Fix Them" },
    name: '腿推機',
    en: 'Leg Press Machine',
    muscle: '腿',
    equipment: '固定器械',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['股四頭肌', '臀大肌'],
    secondary: ['膕繩肌'],
    breathing: '蹬出呼氣 · 屈膝吸氣',
    tempo: '2-0-3-0',
    anim: 'leg-press',
    steps: [
      '臀部同下背緊貼靠背，雙腳踩喺踏板中間位置，與肩同寬，腳尖微向外 15°。',
      '先蹬高並打開安全卡扣，吸氣慢速屈膝落返至大腿接近胸口（約 90°）。',
      '呼氣時用腳掌中心及腳跟發力蹬起踏板。',
      '推到最盡時膝蓋**必須保持微曲**，切勿完全鎖死！'
    ],
    mistakes: [
      '膝蓋完全鎖死（hyperextension），極高受傷風險。',
      '放得太低令盆骨捲起、尾龍骨離開靠墊，容易傷腰。',
      '膝蓋內扣（內八字），增加半月板壓力。'
    ],
    tip: '記住全程「屁股唔好離開凳面」，如果一落就離凳即係落得太低。',
    variations: [
          {
                "id": "lp-mid",
                "label": "標準中腳位",
                "en": "Standard Mid Foot",
                "focus": "股四頭肌 + 臀大肌均衡發展",
                "primary": [
                      "股四頭肌",
                      "臀大肌"
                ],
                "secondary": [
                      "膕繩肌"
                ],
                "steps": [
                      "雙腳踩喺踏板正中，與肩同寬，腳尖微向外 15°。",
                      "下放至大腿接近胸口（屁股唔離凳），全腳掌蹬起，膝蓋微曲唔鎖死。"
                ],
                "mistakes": [
                      "膝蓋完全鎖死。",
                      "尾龍骨捲起離墊。"
                ],
                "tip": "新手主訓練用標準中腳位就最平衡安全。"
          },
          {
                "id": "lp-high",
                "label": "高腳位（臀腿後）",
                "en": "High Foot Placement",
                "focus": "集中臀大肌 + 膕繩肌",
                "primary": [
                      "臀大肌",
                      "膕繩肌"
                ],
                "secondary": [
                      "股四頭肌"
                ],
                "steps": [
                      "雙腳踩喺踏板偏上方，腳跟發力為主。",
                      "控制慢落至髖部充分折疊（保持腰背貼墊），呼氣用腳跟蹬起。"
                ],
                "mistakes": [
                      "放得太深令盤骨捲起傷腰。"
                ],
                "tip": "腳位越高、髖關節活動度越大，臀部感受就越強！"
          },
          {
                "id": "lp-low",
                "label": "低腳位（股四頭）",
                "en": "Low Foot Placement",
                "focus": "最大程度刺激股四頭肌",
                "primary": [
                      "股四頭肌"
                ],
                "secondary": [
                      "臀大肌"
                ],
                "steps": [
                      "雙腳踩踏板偏下方（確保腳跟唔會離板）。",
                      "屈膝角度較大，慢放感受大腿前側拉伸後穩定蹬出。"
                ],
                "mistakes": [
                      "腳跟懸空離板，令膝蓋受壓。",
                      "用太重重量衝撞。"
                ],
                "tip": "如腳踝柔韌度較差令腳跟浮起，稍為踩返高少少即可。"
          },
          {
                "id": "lp-calf",
                "label": "提踵（練小腿）",
                "en": "Leg Press Calf Raise",
                "focus": "小腿腓腸肌 · 腳踝穩定",
                "primary": [
                      "小腿腓腸肌"
                ],
                "secondary": [
                      "比目魚肌"
                ],
                "steps": [
                      "雙腿保持近乎伸直（膝蓋微曲鎖實唔亂彎），只用**前腳掌邊緣**踩住踏板最下緣。",
                      "呼氣時腳踝盡量向前蹬出踮腳，頂峰停頓 1 秒。",
                      "吸氣時慢速將腳跟拉返向自己，充分拉伸小腿後側。"
                ],
                "mistakes": [
                      "記住一定要留返**安全卡扣**做保險，避免踩甩踏板！",
                      "膝蓋屈伸代償。"
                ],
                "tip": "腿推機最容易被忽略嘅隱藏動作——順手練埋小腿超方便。"
          }
    ]
  },
  {
    id: 'seated-leg-press',
    hasRearView: false,
    youtube: { id: '30N6fKpuTNo', channel: "Life Fitness / Hammer Strength", title: "Life Fitness Pro2 Seated Leg Press Instructions" },
    name: '坐姿水平腿推機（Life Fitness）',
    en: 'Seated Horizontal Leg Press (Pin-Loaded)',
    muscle: '腿',
    equipment: '固定器械',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['股四頭肌', '臀大肌'],
    secondary: ['膕繩肌', '小腿腓腸肌'],
    breathing: '後蹬呼氣 · 屈膝慢回吸氣',
    tempo: '2-0-3-0',
    anim: 'seated-leg-press',
    steps: [
      '坐穩後拉起座椅下側嘅**黃/黑色調校桿**，令雙腳平踩於踏板時膝蓋大致呈 **90 度**（唔好太近迫到腰背捲起）。',
      '雙手握實座椅兩旁黑色扶手，臀部同下背全程緊貼棕墊靠背。',
      '呼氣時用全腳掌及腳跟發力，將**座椅水平向後推開**，膝蓋順住腳尖方向。',
      '蹬至雙腿接近伸直（**膝蓋必須保持微曲**唔好鎖死），吸氣慢速控回起始位置。'
    ],
    mistakes: [
      '蹬到底時完全鎖死膝蓋關節。',
      '座椅調得太前，回程時尾龍骨離開背墊傷腰。',
      '腳跟離板只用腳尖推，或者膝蓋向內扣。'
    ],
    tip: '呢款 Life Fitness 插銷式水平腿推機係**踏板固定、座椅向後滑**，比 45° 槓片式更容易上手亦對下背更友善！',
    variations: [
      {
        id: 'slp-standard',
        label: '標準雙腿蹬出',
        en: 'Standard Bilateral Press',
        focus: '股四頭肌 + 臀大肌均衡發展',
        primary: ['股四頭肌', '臀大肌'],
        secondary: ['膕繩肌'],
        steps: [
          '雙腳平踩喺**左右兩塊黑色踏板**中間，約與肩同寬，腳尖微向外 15°。',
          '捉實座椅兩側黑色扶手，呼氣時水平推開座椅，膝蓋微曲唔鎖死。',
          '吸氣慢速控制回程，避免配重片直接撞底卸力。'
        ],
        mistakes: ['膝蓋完全鎖死。', '回程太快令配重片撞擊。'],
        tip: '保持腰背全程貼緊背墊，新手主項最安全！'
      },
      {
        id: 'slp-high',
        label: '高腳位（臀腿後）',
        en: 'High Foot Placement',
        focus: '集中刺激臀大肌 + 膕繩肌',
        primary: ['臀大肌', '膕繩肌'],
        secondary: ['股四頭肌'],
        steps: [
          '雙腳踩喺踏板較上方位置，腳跟踩實發力為主。',
          '回程時確保臀部唔離墊，呼氣以腳跟水平蹬出座椅。'
        ],
        mistakes: ['座椅調太近令盤骨捲起離開靠墊。'],
        tip: '腳踩越高、用腳跟蹬，臀部發力感就越明顯。'
      },
      {
        id: 'slp-single',
        label: '單腿輪流蹬',
        en: 'Single-Leg Horizontal Press',
        focus: '矯正左右腿力差（配合獨立雙踏板）',
        primary: ['股四頭肌（單側）', '臀大肌'],
        secondary: ['膕繩肌', '核心穩定'],
        steps: [
          '將插銷配重調至約雙腿重量嘅 **40–50%**。',
          '一隻腳踩實對應踏板中央，另一隻腳放鬆放於地面或踏板外側（注意唔好頂住滑軌）。',
          '專注單腿發力水平推開座椅並慢速控回，左右兩邊做相同次數。'
        ],
        mistakes: ['單邊發力時盤骨明顯左右傾斜或聳臀。'],
        tip: '呢部機左右踏板分開獨立設計，練單腿特別穩陣順手！'
      },
      {
        id: 'slp-calf',
        label: '提踵踮腳（小腿）',
        en: 'Seated Horizontal Calf Press',
        focus: '小腿腓腸肌 · 腳踝穩定',
        primary: ['小腿腓腸肌'],
        secondary: ['比目魚肌'],
        steps: [
          '先將座椅調後一至兩格，雙腿保持接近伸直（微曲唔鎖死）。',
          '只用**前腳掌邊緣**踩住黑色踏板最下緣。',
          '呼氣時腳掌向前踮起推開座椅，頂峰停頓 1 秒；吸氣慢速拉返腳跟拉伸小腿。'
        ],
        mistakes: ['用屈膝動作代償，而唔係純粹轉動腳踝。', '前腳掌踩太少令腳掌滑甩（務必踩穩防滑紋）。'],
        tip: '完成腿推之後順手減輕少少重量即刻做 3 組小腿提踵，慳時間又有效！'
      }
    ]
  },
  {
    id: 'leg-extension',
    hasRearView: false,
    youtube: { id: 'YyvSfVjQeL0', channel: "ScottHermanFitness", title: "How To: Leg Extension (3M views)" },
    name: '坐姿腿屈伸',
    en: 'Leg Extension Machine',
    muscle: '腿',
    equipment: '固定器械',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['股四頭肌'],
    secondary: ['大腿前側內外側'],
    breathing: '踢直呼氣 · 下放吸氣',
    tempo: '2-1-3-0',
    anim: 'leg-extension',
    steps: [
      '調校背墊，令膝關節窩對齊機器轉軸圓點。',
      '腳踝前側頂穩海綿滾筒（唔好壓喺腳背）。',
      '雙手握實兩側扶手固定臀部，呼氣時大腿前側發力踢直雙腿。',
      '頂峰停頓 1 秒擠壓股四頭肌，吸氣慢速放回。'
    ],
    mistakes: [
      '踢上時臀部離座借力。',
      '機器轉軸同膝蓋唔對位，增加膝關節剪力。',
      '用爆發力甩上去兼急速跌落嚟。'
    ],
    tip: '腳趾輕輕向自己勾起（dorsiflexion），可以更加清晰鎖定大腿前側發力。',
    variations: [
          {
                "id": "leg-ext-up",
                "label": "向上踢（腿屈伸）",
                "en": "Leg Extension (Quads)",
                "focus": "孤立刺激股四頭肌（大腿前側）",
                "primary": [
                      "股四頭肌"
                ],
                "secondary": [
                      "大腿前側內外側"
                ],
                "steps": [
                      "背墊調至膝蓋窩對齊機器轉軸，腳踝**前側**頂實海綿滾筒。",
                      "雙手捉實扶手固定臀部，呼氣時大腿前側發力**向上踢直**雙腿。",
                      "頂峰停頓 1 秒擠壓股四頭肌，吸氣慢速放回。"
                ],
                "mistakes": [
                      "踢上時臀部離座。",
                      "用爆發力甩上去兼急速跌落。"
                ],
                "tip": "腳趾輕輕向自己勾起（dorsiflexion），股四頭肌收縮感即刻翻倍！"
          },
          {
                "id": "leg-curl-down",
                "label": "向下壓（坐姿腿彎舉）",
                "en": "Seated Leg Curl (Hamstrings)",
                "animOverride": "seated-leg-curl",
                "focus": "孤立刺激膕繩肌（大腿後側）",
                "primary": [
                      "膕繩肌（大腿後側）"
                ],
                "secondary": [
                      "小腿腓腸肌"
                ],
                "steps": [
                      "如屬**雙向腿機（Extension / Curl Combo）**，將插銷調至高位（腿伸直起始角度），將壓腿墊扣實喺**大腿上方**固定。",
                      "將小腿滾筒貼緊**腳跟上方 / 阿基里斯腱後側**。",
                      "呼氣時大腿後側發力**向下向後勾壓**到底，頂峰停頓 1 秒。",
                      "吸氣慢速控回至雙腿伸直（保持膝蓋微曲拉伸膕繩肌）。"
                ],
                "mistakes": [
                      "無扣實大腿固定墊，勾起時成條大腿浮起借力。",
                      "放返上去太快撞機卸力。"
                ],
                "tip": "呢款雙向腿機好多香港 24 小時健身室都有：**腳前向上踢練前側、腳後向下壓練後側**，一機練勻成對大腿！"
          }
    ]
  },
  {
    id: 'lying-leg-curl',
    hasRearView: true,
    youtube: { id: 'i6m3Vp9H40Y', channel: "Gym Machine Guide", title: "Lying Hamstring Curl Tutorial" },
    name: '俯卧腿彎舉',
    en: 'Lying Leg Curl Machine',
    muscle: '腿',
    equipment: '固定器械',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['膕繩肌（大腿後側）'],
    secondary: ['小腿腓腸肌'],
    breathing: '勾起呼氣 · 伸直吸氣',
    tempo: '2-1-3-0',
    anim: 'leg-curl',
    steps: [
      '俯卧喺長墊上，膝蓋剛好落喺墊邊緣並對齊機器轉軸。',
      '腳跟上方海綿滾筒貼於阿基里斯腱位置，雙手握實扶手。',
      '保持髖部壓實墊面，呼氣時屈膝將滾筒向臀部方向勾起。',
      '停頓 1 秒後，吸氣慢速控制還原至雙腿接近伸直（保持微曲）。'
    ],
    mistakes: [
      '勾起時屁股翹高離墊，令下背代償。',
      '落到最底完全放鬆撞機，令肌肉失去張力。',
      '轉軸太前或太後，拉扯唔順。'
    ],
    tip: '想像「用恥骨輕輕壓實墊面」，咁就唔會借腰力啦！',
    variations: [
          {
                "id": "lying-curl-both",
                "label": "雙腿同步勾起",
                "en": "Bilateral Lying Curl",
                "focus": "膕繩肌整體圍度與力量",
                "primary": [
                      "膕繩肌（大腿後側）"
                ],
                "secondary": [
                      "小腿腓腸肌"
                ],
                "steps": [
                      "俯卧貼穩長墊，膝蓋對齊轉軸，滾筒貼腳跟上方。",
                      "恥骨輕壓墊面，呼氣將雙腳勾向臀部，停頓 1 秒後慢放。"
                ],
                "mistakes": [
                      "勾起時翹起屁股借下背力。",
                      "底端完全放鬆撞機。"
                ],
                "tip": "全程保持腳尖微勾向膝蓋，後大腿會更加緊實有感。"
          },
          {
                "id": "lying-curl-single",
                "label": "單腿交替勾起",
                "en": "Single-Leg Lying Curl",
                "focus": "矯正左右大腿後側力差",
                "primary": [
                      "膕繩肌（單側孤立）"
                ],
                "secondary": [
                      "小腿腓腸肌"
                ],
                "steps": [
                      "配重減至約雙腿重量嘅 40–50%。",
                      "另一隻腳自然放側旁或輕靠墊面，專注單邊控制勾起及慢速還原。"
                ],
                "mistakes": [
                      "單邊發力時骨盆明顯歪斜離墊。"
                ],
                "tip": "先練較弱嗰邊腳，兩邊做相同次數！"
          }
    ]
  },
  {
    id: 'barbell-back-squat',
    hasRearView: true,
    youtube: { id: 'SW_C1A-rejs', channel: "ScottHermanFitness", title: "How To: Deep Barbell Back Squat (2.3M views)" },
    name: '槓鈴深蹲',
    en: 'Barbell Back Squat',
    muscle: '腿',
    equipment: '自由重量',
    difficulty: '中階',
    diffClass: 'medium',
    primary: ['股四頭肌', '臀大肌'],
    secondary: ['膕繩肌', '豎脊肌', '核心'],
    breathing: '吸氣憋氣穩定核心 · 站起呼氣',
    tempo: '2-0-3-0',
    anim: 'squat',
    steps: [
      '雙脚約與肩同寬或稍寬，腳尖微向外 15–30°。槓鈴穩放喺上斜方肌上（唔好壓頸骨）。',
      '吸一口氣撐緊核心，同時屈髖與屈膝向下坐，膝蓋順住腳尖方向打開。',
      '下蹲至大腿至少與地面平行（按個人柔韌度保持腰背平直）。',
      '全腳掌均勻踩地發力向上站起，過咗最難位置後呼氣。'
    ],
    mistakes: [
      '膝蓋嚴重內扣（Valgus），好易傷膝韌帶。',
      '下蹲時腳跟離地或重心太靠前。',
      '落到底明顯拱腰（Butt Wink）或上身大幅向前趴。'
    ],
    tip: '先用空槓或輕重量熟習動作軌跡，並確認深蹲架兩側有裝安全保護桿（Safety Bars）。'
  },

  // ================= 手臂 ARMS =================
  {
    id: 'cable-triceps-pushdown',
    hasRearView: true,
    youtube: { id: 'REWv05om0ho', channel: "ATHLEAN-X", title: "Stop Doing Tricep Pushdowns Like This!" },
    name: '繩索三頭肌下壓',
    en: 'Cable Triceps Pushdown',
    muscle: '手臂',
    equipment: '繩索',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['肱三頭肌'],
    secondary: ['前臂穩定肌'],
    breathing: '下壓呼氣 · 屈肘吸氣',
    tempo: '2-1-3-0',
    anim: 'triceps-pushdown',
    steps: [
      '高滑輪裝上繩索或直桿，企於滑輪前上半身微前傾約 10°。',
      '雙臂上臂夾緊身體兩側並固定位置（當佢哋係鎖實嘅鉸鏈）。',
      '呼氣時只動前臂向下壓直，如用繩索可在底部向外輕微撐開。',
      '停頓 1 秒夾緊手臂後側，吸氣慢速屈肘返到約 90°。'
    ],
    mistakes: [
      '手肘前後搖擺，變咗用背部或肩部壓。',
      '太重導致成個人壓住繩索借體重推。',
      '縮短動作幅度，未壓到盡或未屈返上去。'
    ],
    tip: '想像上臂同身體之間夾住兩張紙，全程唔可以跌落嚟。',
    variations: [
          {
                "id": "tri-pushdown",
                "label": "繩索下壓（三頭外側）",
                "en": "Cable Triceps Pushdown",
                "focus": "肱三頭肌外側頭與馬蹄形線條",
                "primary": [
                      "肱三頭肌（外側頭）"
                ],
                "secondary": [
                      "肱三頭肌（長頭）",
                      "前臂"
                ],
                "steps": [
                      "高滑輪裝繩索或直桿，上臂夾緊身體兩側固定。",
                      "呼氣只動前臂向下壓直並向外撐開繩尾，停頓 1 秒後慢回至 90°。"
                ],
                "mistakes": [
                      "手肘前後晃動用背借力。",
                      "成個人壓落繩索借體重。"
                ],
                "tip": "上臂似被釘實喺肋骨兩邊咁，只容許前臂做鉸鏈動作。"
          },
          {
                "id": "tri-overhead",
                "label": "過頭臂屈伸（三頭長頭）",
                "en": "Overhead Cable Triceps Extension",
                "focus": "肱三頭肌長頭拉伸 · 手臂圍度",
                "primary": [
                      "肱三頭肌（長頭）"
                ],
                "secondary": [
                      "肱三頭肌（外側頭）",
                      "核心穩定"
                ],
                "steps": [
                      "滑輪調至約腰或胸高，**背對滑輪站立**，前後腳企穩微前傾。",
                      "雙手拎住繩索舉過頭頂，手肘指向前方微夾。",
                      "呼氣時伸直手肘將繩索向前上方推直，吸氣慢回至手臂後側充分拉伸。"
                ],
                "mistakes": [
                      "過度拗腰拱背。",
                      "手肘嚴重向外撇開。"
                ],
                "tip": "想手臂望落更粗壯，一定要練到**過頭伸展角度**嘅三頭長頭！"
          },
          {
                "id": "cable-curl-mode",
                "label": "低滑輪二頭彎舉",
                "en": "Low-Cable Bicep Curl",
                "animOverride": "bicep-curl",
                "focus": "低滑輪持續張力刺激二頭肌",
                "primary": [
                      "肱二頭肌"
                ],
                "secondary": [
                      "肱肌",
                      "前臂"
                ],
                "steps": [
                      "將同一條龍門架滑輪調到**最低位置**，裝上直桿或繩索。",
                      "上臂貼緊身體，呼氣時彎舉向上拉，頂峰收緊 1 秒後慢放。"
                ],
                "mistakes": [
                      "借腰力向後擺動甩起。"
                ],
                "tip": "龍門架繩索唔止向下壓三頭，調低就可以即刻練二頭肌，全程張力比啞鈴更平均！"
          }
    ]
  },
  {
    id: 'db-bicep-curl',
    hasRearView: false,
    youtube: { id: 'MtXdEcW3Eog', channel: "PureGym", title: "How To Double Arm Curl (Dumbbell Bicep Curl)" },
    name: '啞鈴二頭肌彎舉',
    en: 'Dumbbell Bicep Curl',
    muscle: '手臂',
    equipment: '自由重量',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['肱二頭肌'],
    secondary: ['肱肌', '前臂'],
    breathing: '舉起呼氣 · 放下吸氣',
    tempo: '2-1-3-0',
    anim: 'bicep-curl',
    steps: [
      '雙手自然持啞鈴站立，肩胛微收下沉，核心收緊。',
      '上臂固定喺身體側面，手肘唔好向前推得太多。',
      '呼氣時彎舉前臂，同時手掌微微外旋（掌心向上朝肩）。',
      '頂峰停頓 1 秒感受二頭肌收緊，吸氣慢速下放至接近伸直。'
    ],
    mistakes: [
      '擺動腰部借慣性甩上肩。',
      '手肘大幅向前衝，變成前三角肌發力。',
      '放下時太快「自由落體」。'
    ],
    tip: '放低果 3 秒其實對二頭肌刺激好大，千祈唔好趕住跌返落嚟。'
  },
  {
    id: 'preacher-curl-machine',
    hasRearView: false,
    youtube: { id: 'R-8Sa0_qiws', channel: "Men's Health Muscle", title: "How to PROPERLY Do The Machine Preacher Curl" },
    name: '牧師椅彎舉機',
    en: 'Preacher Curl Machine',
    muscle: '手臂',
    equipment: '固定器械',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['肱二頭肌（長頭與短頭）'],
    secondary: ['肱肌'],
    breathing: '彎起呼氣 · 伸展吸氣',
    tempo: '2-1-3-0',
    anim: 'preacher-curl',
    steps: [
      '調校座椅，令腋下緊貼斜墊上緣，整個上臂平貼喺墊面上。',
      '雙手握緊手把，手腕保持中立唔好過度後屈。',
      '呼氣時彎曲手肘將手把拉向肩部，頂峰收緊 1 秒。',
      '吸氣時慢速放回至手肘微曲（唔好完全砸到底鎖死）。'
    ],
    mistakes: [
      '座椅太低或太高，令手臂懸空無支撐。',
      '底端過度拉直鎖死手肘，增加二頭肌肌腱壓力。',
      '手腕用力內勾借前臂力。'
    ],
    tip: '呢部機可以完全鎖定上臂防止借力，特別適合用輕中重量雕琢二頭肌線條。',
    variations: [
          {
                "id": "preacher-sup",
                "label": "反手彎舉（二頭肌）",
                "en": "Supinated Preacher Curl",
                "focus": "集中雕刻肱二頭肌長短頭",
                "primary": [
                      "肱二頭肌"
                ],
                "secondary": [
                      "肱肌"
                ],
                "steps": [
                      "掌心向上握把手，腋下貼緊斜墊上緣。",
                      "呼氣彎起至頂峰收緊 1 秒，吸氣慢放至手肘微曲（唔好完全砸底）。"
                ],
                "mistakes": [
                      "底端鎖死砸落去傷肌腱。",
                      "手腕內勾借力。"
                ],
                "tip": "上臂被鎖定無得甩腰借力，特別適合慢速離心控制。"
          },
          {
                "id": "preacher-hammer",
                "label": "對握 / 錘式彎舉",
                "en": "Neutral / Hammer Grip Curl",
                "focus": "肱肌 + 前臂厚度",
                "primary": [
                      "肱肌",
                      "前臂肱橈肌"
                ],
                "secondary": [
                      "肱二頭肌"
                ],
                "steps": [
                      "如果機器有對握把手，改用雙掌相對姿勢握實。",
                      "保持上臂貼實斜墊，呼氣穩定彎起，慢速放回。"
                ],
                "mistakes": [
                      "離墊借身體重量拉。"
                ],
                "tip": "練強肱肌可以將二頭肌「墊得更立體」！"
          }
    ]
  },

  // ================= 核心 CORE =================
  {
    id: 'ab-crunch-machine',
    hasRearView: false,
    youtube: { id: 'fl9FSpCpvq0', channel: "Colossus Fitness", title: "How To Ab Crunch Machine For A Six Pack" },
    name: '卷腹機',
    en: 'Ab Crunch Machine',
    muscle: '核心',
    equipment: '固定器械',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['腹直肌'],
    secondary: ['腹斜肌'],
    breathing: '捲起呼氣 · 展開吸氣',
    tempo: '2-1-3-0',
    anim: 'ab-crunch',
    steps: [
      '坐穩並固定雙腳，選擇適當配重（唔好太重以免腿部借力）。',
      '雙手輕扶把手或肩墊，保持頸部放鬆唔好低頭死拉。',
      '呼氣時靠腹部發力將「肋骨捲向盤骨」方向（而唔係純粹彎腰）。',
      '頂峰用力吐盡空氣收緊 1 秒，吸氣慢速打開還原。'
    ],
    mistakes: [
      '淨係用手臂向下拉把手，腹部幾乎無出過力。',
      '髖部屈肌代償，成個人好似做機械式鞠躬。',
      '配重太重令下背部反弓受傷。'
    ],
    tip: '想像要將「胸骨貼近肚臍」，動作幅度唔需要好大但要慢而準。',
    variations: [
          {
                "id": "crunch-front",
                "label": "正向卷腹（腹直肌）",
                "en": "Standard Ab Crunch",
                "focus": "腹直肌（六舊腹肌）",
                "primary": [
                      "腹直肌"
                ],
                "secondary": [
                      "腹斜肌"
                ],
                "steps": [
                      "坐穩固定雙腳，呼氣時將「肋骨捲向盤骨」，頂峰吐氣收緊 1 秒。",
                      "吸氣慢速打開還原。"
                ],
                "mistakes": [
                      "純粹用手臂向下拉。",
                      "配重太重用腰代償。"
                ],
                "tip": "幅度唔需要好大，但要慢而準感受到腹部摺埋。"
          },
          {
                "id": "crunch-oblique",
                "label": "側向扭轉（腹斜肌）",
                "en": "Oblique Twist Crunch",
                "focus": "腹斜肌 · 側腹人魚線",
                "primary": [
                      "腹斜肌"
                ],
                "secondary": [
                      "腹直肌"
                ],
                "steps": [
                      "配重調輕，坐姿微微向左或右側斜轉（或如有旋轉底盤則先鎖至側邊角度）。",
                      "呼氣時集中用**側邊腹部**向同側盆骨方向捲縮，完成一邊後換另一邊。"
                ],
                "mistakes": [
                      "扭得太快用慣性轉腰。",
                      "重量過大令椎間盤受壓。"
                ],
                "tip": "慢速穩定收縮側腹，切忌用大重量急劇扭腰！"
          }
    ]
  },
  {
    id: 'plank',
    hasRearView: false,
    youtube: { id: 'pSHjTRCQxIw', channel: "ScottHermanFitness", title: "How To: Plank" },
    name: '平板支撐',
    en: 'Forearm Plank',
    muscle: '核心',
    equipment: '徒手',
    difficulty: '新手友善',
    diffClass: 'easy',
    primary: ['腹橫肌', '腹直肌'],
    secondary: ['臀大肌', '前鋸肌', '肩穩定肌'],
    breathing: '均勻深呼吸，切勿憋氣',
    tempo: '等長維持 30–60 秒',
    anim: 'plank',
    steps: [
      '前臂貼地，手肘正對肩膀正下方，雙腳與髖同寬腳尖踩地。',
      '收緊臀部同腹肌，微收下巴，從頭頂、背、臀到腳跟形成一條直線。',
      '雙肩輕輕推開地面（微撐起上背），避免肩胛塌陷。',
      '保持均勻呼吸，專注質素維持 30–60 秒。'
    ],
    mistakes: [
      '塌腰拗背，令壓力全部壓喺腰椎上。',
      '屁股翹太高變成倒 V 字，大幅減少核心負荷。',
      '過度憋氣或抬頭望前頸部緊張。'
    ],
    tip: '與其死撐 3 分鐘但動作變形，不如紮實收緊核心同臀肌做 3 組 × 45 秒。'
  }
];
