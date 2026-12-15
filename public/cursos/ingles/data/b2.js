/* B2 content. Explanations fully in English. */
window.COURSE_CONTENT = window.COURSE_CONTENT || {};
window.COURSE_CONTENT.b2 = {
  lessons: [
    /* ===================== B2.1 FUTURE CONTINUOUS & FUTURE PERFECT ===================== */
    {
      title: "Future continuous and future perfect",
      goal: "Talk precisely about the future: what you will be doing at a certain time and what you will have done by a deadline. \"This time next year I'll be working in Cork. By June I'll have finished my course.\"",
      grammar:
        "<h2>Future continuous: will be + -ing</h2>" +
        "<p>An action <b>in progress</b> at a moment in the future.</p><ul>" +
        "<li><i>This time tomorrow I<b>'ll be flying</b> to Dublin.</i></li>" +
        "<li><i>Don't call at eight. We<b>'ll be having</b> dinner.</i></li>" +
        "<li>Polite questions about plans: <i><b>Will you be using</b> the car tonight?</i> (softer than “Will you use...?”)</li>" +
        "<li>Things that will happen as a matter of course: <i>I<b>'ll be seeing</b> Tom at work anyway, so I'll give it to him.</i></li></ul>" +
        "<h2>Future perfect: will have + past participle</h2>" +
        "<p>An action that will be <b>completed before</b> a time in the future. Very common with <b>by</b> (= not later than).</p><ul>" +
        "<li><i><b>By</b> June, I<b>'ll have finished</b> my course.</i></li>" +
        "<li><i>The report <b>won't have been</b> approved by Friday.</i></li>" +
        "<li><i>Next month I<b>'ll have lived</b> here for a year.</i></li></ul>" +
        "<h3>Future perfect continuous (duration up to a future point)</h3>" +
        "<p><i>By December I<b>'ll have been working</b> here for two years.</i></p>" +
        '<div class="tip"><b>by</b> + time = at or before that time. <b>by the time</b> + present: <i>By the time you arrive, I\'ll have cooked dinner.</i> (not “by the time you will arrive”)</div>',
      examples: [
        "This time next week I'll be lying on a beach in Spain.",
        "Will you be using the meeting room this afternoon?",
        "By the end of the year, I'll have saved enough for a car.",
        "By the time you get here, the film will have started.",
        "In May I'll have been living in Ireland for two years.",
        "Don't ring after ten. I'll be sleeping."
      ],
      pronunciation: "Contract naturally: <b>I'll be</b> = “ail-bi”, <b>I'll have</b> = “ail-âv” (often sounds like “I'll of”), <b>won't have</b> = “wount-âv”. Stress the main verb: <i>I'll have FINished.</i>",
      phrases: [
        ["This time next year...", "Daqui a um ano, nesse horário/época..."],
        ["By the end of the month...", "Até o fim do mês..."],
        ["Will you be needing anything else?", "Vai precisar de mais alguma coisa?"],
        ["I'll have done it by then.", "Até lá eu já terei feito."]
      ],
      vocab: [
        ["by (+ time)", "até (no máximo)", "Send it by Friday."],
        ["deadline", "prazo final", "The deadline is Monday."],
        ["milestone", "marco", "Finishing B1 was a milestone."],
        ["in due course", "no tempo certo", "You'll be informed in due course."],
        ["schedule", "cronograma", "We're behind schedule."],
        ["on track", "dentro do previsto", "The project is on track."],
        ["complete", "concluir", "We'll have completed it by May."],
        ["settle in", "se adaptar", "By then I'll have settled in."],
        ["qualify", "se formar, obter qualificação", "She'll have qualified by 2028."],
        ["anniversary", "aniversário (de evento)", "It'll be our tenth anniversary."],
        ["long-term", "de longo prazo", "my long-term plans"],
        ["foreseeable future", "futuro próximo", "for the foreseeable future"]
      ],
      dialogue: {
        title: "Planning the next year",
        lines: [
          ["Aoife", "So, where do you see yourself this time next year?"],
          ["Luan", "Hopefully I'll be working in sales here in Cork, not in the hotel."],
          ["Aoife", "And your English course?"],
          ["Luan", "By June I'll have finished B2, and by the summer I'll have taken the IELTS exam."],
          ["Aoife", "Ambitious! In September you'll have been living here for over a year, won't you?"],
          ["Luan", "Exactly. By then I'll have settled in properly."],
          ["Aoife", "Will you be staying in the same flat?"],
          ["Luan", "Probably not. By the time the lease ends, I'll have saved enough for a nicer place."]
        ],
        questions: [
          ["What will Luan be doing this time next year, he hopes?", ["Working in sales in Cork", "Working in the hotel", "Studying in Dublin"], 0],
          ["What will he have done by June?", ["Finished B2", "Taken the IELTS exam", "Moved flat"], 0],
          ["How long will he have been living in Ireland in September?", ["Over a year", "Six months", "Two years"], 0],
          ["Why will he probably move?", ["He'll have saved enough for a nicer place.", "The landlord is selling.", "He's moving to Dublin."], 0]
        ]
      },
      practice: [
        { t: "fill", q: "This time tomorrow I'll ___ flying to Madrid.", a: ["be"], tag: "fut-cont" },
        { t: "fill", q: "By Friday we'll have ___ the report. (finish)", a: ["finished"], tag: "fut-perf" },
        { t: "fill", q: "Don't call at nine. I'll be ___ the kids to bed. (put)", a: ["putting"], tag: "fut-cont" },
        { t: "fill", q: "By December she'll have been ___ here for five years. (work)", a: ["working"], tag: "fut-perf" },
        { t: "mc", q: "By the time you arrive, we ___ dinner.", o: ["will have eaten", "will be eat", "have eaten will"], a: 0, tag: "fut-perf" },
        { t: "mc", q: "___ the car tonight? I'd like to borrow it. (polite)", o: ["Will you be using", "Will you have used", "Are you use"], a: 0, tag: "fut-cont" },
        { t: "mc", q: "At 3 p.m. tomorrow I ___ my driving test.", o: ["'ll be doing", "'ll have done", "do"], a: 0, tag: "fut-cont" },
        { t: "mc", q: "By 2030 I ___ my mortgage.", o: ["'ll have paid off", "'ll be paying off now", "pay off"], a: 0, tag: "fut-perf" },
        { t: "mc", q: "By the time she ___, the meeting will have ended.", o: ["arrives", "will arrive", "arrived will"], a: 0, tag: "fut-perf" },
        { t: "fix", q: "By the time you will get home, I will have cooked.", a: ["By the time you get home, I will have cooked.", "By the time you get home, I'll have cooked."], tag: "fut-perf" },
        { t: "fix", q: "Next month I will live here for a year.", a: ["Next month I will have lived here for a year.", "Next month I'll have lived here for a year.", "Next month I will have been living here for a year.", "Next month I'll have been living here for a year."], tag: "fut-perf" },
        { t: "order", w: ["This", "time", "next", "week", "I'll", "be", "working."], tag: "fut-cont" },
        { t: "lmc", say: "Sorry, I won't be able to join the call at four. I'll be driving back from Limerick, but I'll have read the proposal by then.", q: "What will she have done by four?", o: ["Read the proposal", "Arrived in Limerick", "Joined the call"], a: 0, tag: "listen" },
        { t: "dict", say: "By the end of the year, I'll have saved enough.", a: ["By the end of the year, I will have saved enough."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "This time next year I'll be working in Cork.",
          "By June I'll have finished my course.",
          "Will you be using the car tonight?",
          "By the time you arrive, the film will have started.",
          "In May I'll have been living here for two years.",
          "Don't call after ten. I'll be sleeping."
        ],
        task: "Talk for 2 minutes about your life in five years: what you'll be doing on a normal day (future continuous) and what you'll have achieved by then (future perfect)."
      },
      writing: {
        prompt: "Write a paragraph (7+ sentences) called \"My life in five years' time\". Use the future continuous, the future perfect (with by / by the time) and at least one future perfect continuous.",
        min: 7,
        checks: [["Future continuous (will be / 'll be + -ing)", "\\b(will|'ll|won't) be \\w+ing\\b"], ["Future perfect (will have / 'll have + participle)", "\\b(will|'ll|won't) have (?!been \\w+ing)\\w+"], ["by / by the time", "\\bby (the time|then|the end|\\d|next|june|july|december|january|2\\d)\\b"], ["Future perfect continuous (will have been + -ing)", "\\b(will|'ll) have been \\w+ing\\b"]],
        avoid: [["No will after by the time / when", "\\b(by the time|when|as soon as) (I|you|we|they|he|she|it) (will|'ll)\\b"]],
        model: "In five years' time I'll be living in a small house near Kinsale. On a normal morning I'll be driving to work while most people are still asleep. By then I'll have become a sales manager, and I'll have bought my first car in Ireland. By the time I'm 45, I'll have paid off most of my debts. I'll have been working for the same company for four years. I won't be speaking Portuguese at work anymore. By then, I'll have forgotten what summer in Rio feels like!"
      },
      test: [
        { t: "fill", q: "At midnight I'll ___ dancing at the party.", a: ["be"], tag: "fut-cont" },
        { t: "fill", q: "By the end of the week I'll have ___ all the emails. (answer)", a: ["answered"], tag: "fut-perf" },
        { t: "fill", q: "They ___ have finished the road by Christmas. (negative)", a: [["won't", "will not"]], tag: "fut-perf" },
        { t: "fill", q: "By 2027 he'll have been ___ English for three years. (study)", a: ["studying"], tag: "fut-perf" },
        { t: "mc", q: "When you land, I ___ for you at arrivals.", o: ["'ll be waiting", "'ll have waited", "wait"], a: 0, tag: "fut-cont" },
        { t: "mc", q: "By the time the guests ___, we'll have cleaned the house.", o: ["come", "will come", "came will"], a: 0, tag: "fut-perf" },
        { t: "mc", q: "\"By Friday\" means:", o: ["on Friday or before", "only after Friday", "every Friday"], a: 0, tag: "fut-perf" },
        { t: "mc", q: "___ staying for dinner? (polite question about plans)", o: ["Will you be", "Will you have", "Are you will"], a: 0, tag: "fut-cont" },
        { t: "mc", q: "Next year we ___ married for ten years.", o: ["'ll have been", "'ll be being", "are"], a: 0, tag: "fut-perf" },
        { t: "fix", q: "This time tomorrow I will lie on the beach.", a: ["This time tomorrow I will be lying on the beach.", "This time tomorrow I'll be lying on the beach."], tag: "fut-cont" },
        { t: "fix", q: "By next week I will finish the project.", a: ["By next week I will have finished the project.", "By next week I'll have finished the project."], tag: "fut-perf" },
        { t: "order", w: ["By", "then", "I'll", "have", "settled", "in."], tag: "fut-perf" },
        { t: "lmc", say: "The new bridge won't have been finished by the summer, so traffic will still be going through the city centre.", q: "Will the bridge be ready by the summer?", o: ["No", "Yes", "Only partly"], a: 0, tag: "listen" },
        { t: "lmc", say: "By the time you read this email, I'll have left the company. Thanks for everything!", q: "What will have happened?", o: ["The writer will have left the company.", "The writer will start at the company.", "The writer is on holiday."], a: 0, tag: "listen" },
        { t: "dict", say: "This time next year I'll be working in Cork.", a: ["This time next year I will be working in Cork."], tag: "listen" }
      ]
    },

    /* ===================== B2.2 WOULD, USED TO, PAST PERFECT CONTINUOUS ===================== */
    {
      title: "Past habits and narrative: would, used to, past perfect continuous",
      goal: "Tell richer stories about your past: repeated habits (would / used to), states, and actions that had been going on before something happened.",
      grammar:
        "<h2>Past habits: used to and would</h2>" +
        '<div class="table-wrap"><table><tr><th></th><th>used to</th><th>would</th></tr>' +
        "<tr><td>repeated actions</td><td>✓ <i>We <b>used to</b> go to the beach every Sunday.</i></td><td>✓ <i>We<b>'d</b> go to the beach every Sunday.</i></td></tr>" +
        "<tr><td>states (be, have, live, like, know)</td><td>✓ <i>I <b>used to</b> have long hair.</i></td><td>✗ <s>I'd have long hair.</s></td></tr></table></div>" +
        "<p><b>would</b> is typical in nostalgic stories, usually after the scene has been set with <b>used to</b> or a past time: <i>When I was a kid, my grandmother <b>used to</b> live by the sea. Every summer we<b>'d</b> stay with her, and she<b>'d</b> cook fish for us.</i></p>" +
        "<h3>be used to / get used to (+ -ing) — review</h3><p><i>I'm used to <b>driving</b> on the left now. It took months to get used to <b>it</b>.</i></p>" +
        "<h2>Past perfect continuous: had been + -ing</h2>" +
        "<p>An action that was <b>in progress up to</b> a moment in the past, often explaining a result:</p><ul>" +
        "<li><i>Her eyes were red because she<b>'d been crying</b>.</i></li>" +
        "<li><i>I<b>'d been waiting</b> for an hour when the bus finally came.</i></li>" +
        "<li><i>How long <b>had</b> you <b>been living</b> there before you moved?</i></li></ul>" +
        '<div class="tip">Past perfect simple = completed / how many: <i>I\'d written five emails.</i> Past perfect continuous = activity / how long: <i>I\'d been writing emails all morning.</i></div>',
      examples: [
        "When I was a child, we used to live near the beach.",
        "Every Sunday my dad would make a huge barbecue.",
        "I didn't use to like coffee, but now I drink four a day.",
        "I'd been working there for ten years when the company closed.",
        "She was exhausted because she'd been studying all night.",
        "I'm finally used to the Irish weather."
      ],
      pronunciation: "<b>we'd</b> = “uid”, <b>she'd been</b> = “shid-bin”. <b>used to</b> = “iús-tâ”. In stories, slow down a little on time expressions: <i>Every summer... / Back then...</i>",
      phrases: [
        ["Back in the day...", "Antigamente..."],
        ["When I was growing up...", "Quando eu era criança/jovem..."],
        ["I'd been meaning to...", "Eu estava querendo..."],
        ["Those were the days!", "Bons tempos!"]
      ],
      vocab: [
        ["back then", "naquela época", "Back then, there were no smartphones."],
        ["nostalgic", "nostálgico", "I feel nostalgic about Rio."],
        ["childhood", "infância", "a happy childhood"],
        ["grow up", "crescer, ser criado", "I grew up in Niterói."],
        ["routine", "rotina", "our Sunday routine"],
        ["wear off", "passar (efeito)", "The excitement wore off."],
        ["exhausted", "exausto", "She'd been working all day."],
        ["out of breath", "ofegante", "He'd been running."],
        ["soaked", "encharcado", "We were soaked: it had been raining."],
        ["make redundant", "demitir (por corte)", "She was made redundant."],
        ["struggle", "ter dificuldade", "I'd been struggling for months."],
        ["fond memories", "boas lembranças", "I have fond memories of it."]
      ],
      dialogue: {
        title: "Growing up in Rio",
        lines: [
          ["Aoife", "What was your childhood like?"],
          ["Luan", "Great. We used to live five minutes from the beach. Every Saturday my dad would wake us up at six and we'd go surfing."],
          ["Aoife", "At six? Wow. Did you use to like it?"],
          ["Luan", "Not at first! But I got used to it. Then I'd spend the afternoon playing football."],
          ["Aoife", "And why did you decide to leave Brazil?"],
          ["Luan", "I'd been working in the same company for twelve years, and I'd been thinking about living abroad for ages."],
          ["Aoife", "So something just clicked?"],
          ["Luan", "Yeah. When my contract ended, I'd already been saving for two years, so I went for it."]
        ],
        questions: [
          ["What would Luan's dad do every Saturday?", ["Wake them up at six to go surfing", "Make a barbecue", "Play football"], 0],
          ["Did Luan like surfing at first?", ["No, but he got used to it.", "Yes, a lot.", "He never went."], 0],
          ["How long had he been working in the same company?", ["Twelve years", "Two years", "Five years"], 0],
          ["What had he been doing for two years?", ["Saving", "Surfing", "Studying English"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "When I was young, I ___ long hair. (state)", o: ["used to have", "would have", "was having"], a: 0, tag: "would-used", ex: "States (have, be, live, like) → <b>used to</b>, not would." },
        { t: "mc", q: "Every summer, my grandmother ___ us cakes. (repeated action)", o: ["would bake", "had been baking", "was bake"], a: 0, tag: "would-used" },
        { t: "mc", q: "She was out of breath because she ___.", o: ["had been running", "has run", "would run"], a: 0, tag: "past-perf-cont" },
        { t: "mc", q: "I ___ ten emails by lunchtime. (how many)", o: ["had written", "had been writing", "would write"], a: 0, tag: "past-perf-cont" },
        { t: "mc", q: "It took me months to get used to ___ on the left.", o: ["driving", "drive", "drove"], a: 0, tag: "would-used" },
        { t: "fill", q: "I had ___ waiting for an hour when the doctor called me. (be)", a: ["been"], tag: "past-perf-cont" },
        { t: "fill", q: "We didn't ___ to have a car.", a: ["use"], tag: "would-used" },
        { t: "fill", q: "How long had you been ___ there before you moved? (live)", a: ["living"], tag: "past-perf-cont" },
        { t: "fill", q: "On Sundays we ___ always visit my aunt. (habit, contraction-free)", a: ["would"], tag: "would-used" },
        { t: "fix", q: "When I was a kid, I would be very shy.", a: ["When I was a kid, I used to be very shy.", "When I was a kid, I was very shy."], tag: "would-used" },
        { t: "fix", q: "The ground was wet because it has been raining.", a: ["The ground was wet because it had been raining."], tag: "past-perf-cont" },
        { t: "order", w: ["I'd", "been", "working", "there", "for", "ten", "years."], tag: "past-perf-cont" },
        { t: "lmc", say: "We used to spend every Christmas at my uncle's farm. He'd let us feed the animals, and we'd stay up late playing cards.", q: "What would the children do?", o: ["Feed the animals and play cards", "Work on the farm all day", "Go to the beach"], a: 0, tag: "listen" },
        { t: "dict", say: "She'd been studying all night.", a: ["She had been studying all night."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "We used to live five minutes from the beach.",
          "Every Saturday my dad would wake us up at six.",
          "I didn't use to like coffee.",
          "I'd been working there for ten years when it closed.",
          "She was exhausted because she'd been studying all night.",
          "I'm finally used to the Irish weather."
        ],
        task: "Describe your childhood for 2 minutes: where you used to live, what you would do on weekends and holidays, and one moment when something changed (what had been happening before)."
      },
      writing: {
        prompt: "Write a nostalgic paragraph (7+ sentences) about a place from your childhood. Use used to for states, would for repeated actions, and the past perfect continuous to explain one event.",
        min: 7,
        checks: [["used to", "\\bused to \\w+"], ["would / 'd for repeated actions", "\\b(would|we'd|she'd|he'd|they'd|I'd) (go|make|play|spend|take|cook|sit|stay|wake|visit|walk|swim|watch|tell|let|bring|buy|eat)\\b"], ["Past perfect continuous (had been + -ing)", "\\b(had|'d) been \\w+ing\\b"]],
        avoid: [["No would with state verbs (would be / would have / would live / would like)", "\\b(would|'d) (be|have|live|like|know|own)\\b"]],
        model: "When I was a child, my grandparents used to have a small house in Petrópolis. It used to be cold up there, even in summer. Every July we would drive up the mountain, and my grandmother would make hot chocolate for everyone. My grandfather would take us for long walks in the forest. In the evenings we'd sit by the fire and he'd tell us stories. One winter the house was empty when we arrived, because my grandmother had been feeling ill for weeks. Those were the days!"
      },
      test: [
        { t: "mc", q: "I ___ in a small flat before I moved here. (state)", o: ["used to live", "would live", "had been live"], a: 0, tag: "would-used" },
        { t: "mc", q: "Every night my mum ___ us a story.", o: ["would read", "had been reading", "was read"], a: 0, tag: "would-used" },
        { t: "mc", q: "His hands were dirty because he ___ in the garden.", o: ["had been working", "would work", "has worked"], a: 0, tag: "past-perf-cont" },
        { t: "mc", q: "She ___ for the company for 20 years when she was made redundant.", o: ["had been working", "would work", "used to working"], a: 0, tag: "past-perf-cont" },
        { t: "mc", q: "Are you used to ___ up early?", o: ["getting", "get", "got"], a: 0, tag: "would-used" },
        { t: "fill", q: "Did you ___ to play any sports?", a: ["use"], tag: "would-used" },
        { t: "fill", q: "We'd ___ walking for hours when we finally found the hotel. (be)", a: ["been"], tag: "past-perf-cont" },
        { t: "fill", q: "I had ___ my keys three times that week. (lose)", a: ["lost"], tag: "past-perf-cont" },
        { t: "fix", q: "When I was young I would have a dog.", a: ["When I was young I used to have a dog.", "When I was young I had a dog.", "When I was young, I used to have a dog."], tag: "would-used" },
        { t: "fix", q: "I was tired because I have been driving all day.", a: ["I was tired because I had been driving all day.", "I was tired because I'd been driving all day."], tag: "past-perf-cont" },
        { t: "fix", q: "I'm not used to work at night.", a: ["I'm not used to working at night.", "I am not used to working at night."], tag: "would-used" },
        { t: "order", w: ["We'd", "go", "surfing", "every", "Saturday."], tag: "would-used" },
        { t: "lmc", say: "By the time the ambulance arrived, we'd been waiting for forty minutes. Luckily, a nurse who'd been sitting nearby helped us.", q: "Who helped them?", o: ["A nurse who'd been sitting nearby", "The ambulance driver", "Nobody"], a: 0, tag: "listen" },
        { t: "lmc", say: "I didn't use to enjoy reading, but my teacher would bring a new book every week, and slowly I got hooked.", q: "What changed the speaker's opinion?", o: ["The teacher bringing books every week", "A film", "Moving abroad"], a: 0, tag: "listen" },
        { t: "dict", say: "We used to live near the beach.", tag: "listen" }
      ]
    },

    /* ===================== B2.3 MIXED CONDITIONALS ===================== */
    {
      title: "Mixed conditionals and alternatives to if",
      goal: "Connect past causes with present results (and the reverse), and use unless, as long as, provided that, otherwise, supposing and in case naturally.",
      grammar:
        "<h2>Mixed conditionals</h2>" +
        '<div class="table-wrap"><table><tr><th>Type</th><th>Form</th><th>Example</th></tr>' +
        "<tr><td>Past condition → present result</td><td>If + past perfect, would + verb</td><td><i>If I <b>had studied</b> English as a kid, I <b>would be</b> fluent now.</i></td></tr>" +
        "<tr><td>Present condition → past result</td><td>If + past simple, would have + participle</td><td><i>If I <b>were</b> more organised, I <b>wouldn't have missed</b> the deadline.</i></td></tr></table></div>" +
        "<p>Ask yourself: <b>when</b> is the condition? <b>when</b> is the result? Then choose each half separately.</p>" +
        "<h2>Alternatives to if</h2><ul>" +
        "<li><b>unless</b> = if... not: <i>You can't come in <b>unless</b> you have a ticket.</i></li>" +
        "<li><b>as long as / provided (that) / providing</b> = only if: <i>You can borrow it <b>as long as</b> you bring it back.</i></li>" +
        "<li><b>otherwise</b> = if not, then: <i>Book now, <b>otherwise</b> there won't be any seats.</i></li>" +
        "<li><b>supposing / suppose / what if</b> = imagine: <i><b>Supposing</b> you lost your job, what would you do?</i></li>" +
        "<li><b>in case</b> = as a precaution (≠ if): <i>Take an umbrella <b>in case</b> it rains.</i> (take it anyway)</li>" +
        "<li><b>even if</b> = it doesn't matter whether: <i>I'll go <b>even if</b> it rains.</i></li>" +
        "<li><b>but for / without</b> + noun: <i><b>Without</b> your help, I'd have failed.</i></li></ul>" +
        '<div class="tip">Formal inversion (no if): <i><b>Had I known</b>, I would have called. <b>Should you need</b> help, contact us. <b>Were I</b> in your position, I\'d accept.</i> Common in emails and contracts.</div>',
      examples: [
        "If I had studied English as a kid, I'd be fluent now.",
        "If she weren't so stubborn, she would have apologised.",
        "You can work from home as long as you're online by nine.",
        "Take some cash in case the card machine isn't working.",
        "I'll finish it tonight even if I have to stay up late.",
        "Should you have any questions, please contact me."
      ],
      pronunciation: "Mixed conditionals often have two contractions: “If I'd known, I'd be...” = “if-aid-nóun-aid-bi”. Listen for <b>had</b> (past) vs <b>would</b> (result): both can be <b>'d</b>. The verb after tells you: <i>'d known</i> = had; <i>'d be</i> = would.",
      phrases: [
        ["As long as...", "Desde que..."],
        ["Otherwise...", "Senão..."],
        ["Just in case.", "Só por precaução."],
        ["Should you need anything, ...", "Caso precise de algo, ..."]
      ],
      vocab: [
        ["as long as", "desde que", "Fine, as long as you pay."],
        ["provided that", "contanto que", "provided that it's legal"],
        ["otherwise", "caso contrário", "Hurry, otherwise we'll miss it."],
        ["supposing", "supondo que", "Supposing it fails?"],
        ["even if", "mesmo que", "even if it costs more"],
        ["in case", "caso, por precaução", "in case of fire"],
        ["but for", "não fosse por", "But for you, I'd be lost."],
        ["stubborn", "teimoso", "Don't be so stubborn."],
        ["regret", "arrependimento", "I have no regrets."],
        ["turning point", "ponto de virada", "It was a turning point."],
        ["fluent", "fluente", "I'd be fluent by now."],
        ["take the plunge", "arriscar, tomar coragem", "I finally took the plunge."]
      ],
      dialogue: {
        title: "What if?",
        lines: [
          ["Aoife", "Do you ever think about what your life would be like if you hadn't come to Ireland?"],
          ["Luan", "All the time! If I hadn't taken the plunge, I'd still be working in the same office in Rio."],
          ["Aoife", "Would you be happier?"],
          ["Luan", "Honestly, no. But if I were braver, I would have come ten years ago."],
          ["Aoife", "Supposing you'd come at twenty-five, what would be different?"],
          ["Luan", "I'd probably speak English perfectly now! But I wouldn't change anything, as long as I keep improving."],
          ["Aoife", "And would you ever go back?"],
          ["Luan", "Only for holidays, unless something serious happens with my family."]
        ],
        questions: [
          ["What would Luan be doing if he hadn't come?", ["Working in the same office in Rio", "Studying in Dublin", "Surfing every day"], 0],
          ["What does he think about coming earlier?", ["If he were braver, he'd have come ten years ago.", "He's glad he waited.", "He would never come."], 0],
          ["What would be different if he'd come at 25?", ["He'd probably speak English perfectly.", "He'd be married.", "Nothing."], 0],
          ["When would he go back to Brazil, apart from holidays?", ["If something serious happened with his family", "If he lost his job", "Never"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "If I had saved more last year, I ___ a car now.", o: ["would have", "would have had", "will have"], a: 0, tag: "mixed-cond", ex: "Past condition → <b>present</b> result: would + verb." },
        { t: "mc", q: "If she spoke English, she ___ the job last month.", o: ["would have got", "would get", "will get"], a: 0, tag: "mixed-cond", ex: "Present condition → <b>past</b> result: would have + participle." },
        { t: "mc", q: "You can't park here ___ you're a resident.", o: ["unless", "as long as", "in case"], a: 0, tag: "if-alt" },
        { t: "mc", q: "I'll lend you my bike ___ you look after it.", o: ["as long as", "unless", "otherwise"], a: 0, tag: "if-alt" },
        { t: "mc", q: "Write down the address ___ you forget it.", o: ["in case", "unless", "even if"], a: 0, tag: "if-alt" },
        { t: "mc", q: "Leave now, ___ you'll be late.", o: ["otherwise", "unless", "provided"], a: 0, tag: "if-alt" },
        { t: "fill", q: "If I hadn't missed the flight, I ___ be in Lisbon now.", a: [["would", "'d"]], tag: "mixed-cond" },
        { t: "fill", q: "I'll go to the match even ___ it rains.", a: ["if"], tag: "if-alt" },
        { t: "fill", q: "___ I known, I would have called you. (formal, no if)", a: ["Had"], tag: "if-alt" },
        { t: "fix", q: "If I would have studied medicine, I would be a doctor now.", a: ["If I had studied medicine, I would be a doctor now.", "If I'd studied medicine, I'd be a doctor now.", "If I had studied medicine, I'd be a doctor now."], tag: "mixed-cond" },
        { t: "fix", q: "Unless you don't hurry, we'll miss the bus.", a: ["Unless you hurry, we'll miss the bus.", "If you don't hurry, we'll miss the bus.", "Unless you hurry, we will miss the bus."], tag: "if-alt" },
        { t: "order", w: ["Should", "you", "need", "help,", "call", "me."], tag: "if-alt" },
        { t: "lmc", say: "If I hadn't met Aoife at that party, I wouldn't be working here now. She told me about the job.", q: "Why is the speaker working there now?", o: ["Aoife told him about the job.", "He applied online.", "His boss called him."], a: 0, tag: "listen" },
        { t: "dict", say: "You can come, as long as you're on time.", a: ["You can come, as long as you are on time."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "If I'd studied English as a kid, I'd be fluent now.",
          "If I were braver, I would have come years ago.",
          "You can borrow it as long as you bring it back.",
          "Take an umbrella in case it rains.",
          "Book now, otherwise there won't be any seats.",
          "Should you need anything, just call me."
        ],
        task: "Talk for 2 minutes about three decisions in your life: how your life would be different now if you'd decided otherwise (mixed conditionals). Then explain your rules for lending money to friends (as long as, unless, provided that)."
      },
      writing: {
        prompt: "Write 7+ sentences: \"A decision that changed my life\". Use at least two mixed conditionals and three alternatives to if (unless, as long as, provided that, otherwise, in case, even if, supposing).",
        min: 7,
        checks: [["Mixed: if + had + participle → would + verb (present result)", "\\bif (I|you|we|they|he|she|it)('d| had| hadn't) \\w+[^.]*\\b(would|'d|wouldn't) (?!have\\b)\\w+"], ["Alternative to if (1)", "\\b(unless|as long as|provided|providing|otherwise|in case|even if|supposing|suppose|what if)\\b"], ["Alternative to if (2, a different one)", "\\b(unless|as long as|provided|providing|otherwise|in case|even if|supposing|suppose|what if)\\b[^]*\\b(unless|as long as|provided|providing|otherwise|in case|even if|supposing|suppose|what if)\\b"]],
        avoid: [["No would in the if-clause", "\\bif (I|you|we|they|he|she|it) would\\b"], ["unless + negative (unless you don't)", "\\bunless \\w+ (don't|doesn't|didn't|won't|isn't|aren't)\\b"]],
        model: "Five years ago I decided to start learning English seriously. If I hadn't made that decision, I wouldn't be living in Ireland now. If I had started earlier, my accent would be much better today. I never miss a lesson unless I'm sick. My family supports me as long as I don't study at the dinner table! I always carry a small notebook in case I hear a new expression. Even if it takes years, I'm going to reach C1."
      },
      test: [
        { t: "mc", q: "If I hadn't eaten so much, I ___ sick now.", o: ["wouldn't feel", "wouldn't have felt", "won't feel"], a: 0, tag: "mixed-cond" },
        { t: "mc", q: "If he were more careful, he ___ the car last week.", o: ["wouldn't have crashed", "wouldn't crash", "didn't crash"], a: 0, tag: "mixed-cond" },
        { t: "mc", q: "I'll take the job ___ they pay my relocation costs.", o: ["provided that", "unless", "in case"], a: 0, tag: "if-alt" },
        { t: "mc", q: "Keep the receipt ___ you need to return it.", o: ["in case", "unless", "otherwise"], a: 0, tag: "if-alt" },
        { t: "mc", q: "___ you won the Lotto, would you stop working?", o: ["Supposing", "Unless", "Otherwise"], a: 0, tag: "if-alt" },
        { t: "mc", q: "___ your help, I would never have finished.", o: ["Without", "Unless", "Provided"], a: 0, tag: "if-alt" },
        { t: "fill", q: "If I had taken that job in London, I ___ be rich now. (would)", a: [["would", "'d", "might"]], tag: "mixed-cond" },
        { t: "fill", q: "We'll have the barbecue ___ if it rains. (mesmo que)", a: ["even"], tag: "if-alt" },
        { t: "fill", q: "Hurry up, ___ we'll miss the start. (senão)", a: ["otherwise"], tag: "if-alt" },
        { t: "fix", q: "If I would know her number, I would have called her yesterday.", a: ["If I knew her number, I would have called her yesterday.", "If I knew her number, I'd have called her yesterday."], tag: "mixed-cond" },
        { t: "fix", q: "Take a map if you get lost. (as a precaution)", a: ["Take a map in case you get lost."], tag: "if-alt" },
        { t: "order", w: ["Had", "I", "known,", "I", "would", "have", "helped."], tag: "if-alt" },
        { t: "lmc", say: "You're welcome to stay with us for a few weeks, provided you help with the cooking and cleaning.", q: "What's the condition?", o: ["Helping with cooking and cleaning", "Paying rent", "Staying only one week"], a: 0, tag: "listen" },
        { t: "lmc", say: "If I were a morning person, I wouldn't have missed my flight. I slept through three alarms!", q: "Why did he miss the flight?", o: ["He overslept.", "Traffic", "The flight was cancelled."], a: 0, tag: "listen" },
        { t: "dict", say: "If I'd studied harder, I'd be a doctor now.", a: ["If I had studied harder, I would be a doctor now.", "If I'd studied harder, I would be a doctor now."], tag: "listen" }
      ]
    },

    /* ===================== B2.4 ADVANCED PASSIVE ===================== */
    {
      title: "Advanced passive: it is said that, have something done",
      goal: "Report opinions and news impersonally (\"It is said that...\", \"He is believed to...\") and talk about services (\"I had my car serviced\").",
      grammar:
        "<h2>Passive with reporting verbs</h2>" +
        "<p>Used in news, reports and formal English when we don't say <b>who</b> thinks/says something. Verbs: <b>say, believe, think, report, expect, know, consider, claim, estimate</b>.</p>" +
        '<div class="table-wrap"><table><tr><th>Structure</th><th>Example</th></tr>' +
        "<tr><td><b>It is said / believed / reported that</b> + clause</td><td><i><b>It is believed that</b> the fire started in the kitchen.</i></td></tr>" +
        "<tr><td>Subject + <b>is said / believed to</b> + verb (present)</td><td><i>Cork <b>is said to be</b> the friendliest city in Ireland.</i></td></tr>" +
        "<tr><td>Subject + <b>is said / believed to have</b> + participle (past)</td><td><i>The thief <b>is thought to have left</b> the country.</i></td></tr>" +
        "<tr><td>Subject + <b>is said to be</b> + -ing (in progress)</td><td><i>The company <b>is reported to be planning</b> 200 new jobs.</i></td></tr></table></div>" +
        "<h2>Causative: have / get something done</h2>" +
        "<p>Someone else does a service for you: <b>have/get + object + past participle</b>.</p><ul>" +
        "<li><i>I <b>had my hair cut</b> yesterday.</i> · <i>We're <b>getting the boiler fixed</b> tomorrow.</i></li>" +
        "<li>Bad experiences too: <i>She <b>had her bag stolen</b> on the bus.</i></li>" +
        "<li><b>get</b> is more informal; <b>have</b> is neutral.</li></ul>" +
        "<h3>Other passive forms</h3><ul>" +
        "<li>Passive infinitive / gerund: <i>I hate <b>being interrupted</b>. The form needs <b>to be signed</b>.</i></li>" +
        "<li><b>need + -ing</b> = needs to be done: <i>The windows <b>need cleaning</b>.</i></li></ul>",
      examples: [
        "It is said that the economy will grow next year.",
        "The new hospital is expected to open in 2028.",
        "The suspect is believed to have fled to the UK.",
        "I'm getting my car serviced on Friday.",
        "She had her phone stolen at the festival.",
        "This form needs to be signed by your manager."
      ],
      pronunciation: "News style is calm and clear: “It is BElieved that...”, “is SAID to have...”. <b>had my hair cut</b> = “had-mai-hér-kât”, stress on <b>cut</b>.",
      phrases: [
        ["It is widely believed that...", "Acredita-se amplamente que..."],
        ["... is expected to...", "... deve (está previsto que)..."],
        ["I need to get it fixed.", "Preciso mandar consertar."],
        ["I had it done professionally.", "Mandei fazer com um profissional."]
      ],
      vocab: [
        ["allegedly", "supostamente", "He allegedly stole €2m."],
        ["suspect", "suspeito", "The suspect was arrested."],
        ["estimate", "estimar", "It is estimated that..."],
        ["claim", "alegar", "He is claimed to be innocent."],
        ["flee (fled)", "fugir", "He fled the country."],
        ["service (a car)", "fazer revisão", "I had the car serviced."],
        ["boiler", "aquecedor central", "The boiler needs fixing."],
        ["refurbish", "reformar", "The office is being refurbished."],
        ["widely", "amplamente", "It is widely known."],
        ["outcome", "resultado", "The outcome is expected soon."],
        ["survey", "pesquisa", "A survey was carried out."],
        ["carry out", "realizar", "Repairs will be carried out."]
      ],
      dialogue: {
        title: "Local news and a busy weekend",
        lines: [
          ["Aoife", "Did you hear? A big tech company is reported to be opening an office in Cork."],
          ["Luan", "Really? How many jobs?"],
          ["Aoife", "It's estimated that around 500 people will be hired. It's expected to open next year."],
          ["Luan", "That's brilliant. I should get my CV checked by a professional."],
          ["Aoife", "Good idea. What are you up to this weekend?"],
          ["Luan", "Boring stuff. I'm having the car serviced and getting my hair cut."],
          ["Aoife", "Ha! Last time I got my hair cut, I had my wallet stolen at the barber's!"],
          ["Luan", "No way! The barber is said to be the best in town, though."]
        ],
        questions: [
          ["What is the tech company reported to be doing?", ["Opening an office in Cork", "Closing its Cork office", "Moving to Dublin"], 0],
          ["How many people are estimated to be hired?", ["Around 500", "Around 50", "Around 5,000"], 0],
          ["What is Luan doing this weekend?", ["Having the car serviced and getting a haircut", "Moving flat", "Going to Dublin"], 0],
          ["What happened to Aoife at the barber's?", ["She had her wallet stolen.", "She got a bad haircut.", "She lost her car keys."], 0]
        ]
      },
      practice: [
        { t: "mc", q: "It ___ that the strike will end soon.", o: ["is believed", "believes", "is believing"], a: 0, tag: "passive-adv" },
        { t: "mc", q: "The castle is said ___ over 800 years old.", o: ["to be", "being", "that is"], a: 0, tag: "passive-adv" },
        { t: "mc", q: "The robbers are thought ___ through the back door. (past)", o: ["to have escaped", "to escape", "escaping"], a: 0, tag: "passive-adv" },
        { t: "mc", q: "I ___ my eyes tested last week.", o: ["had", "made", "did"], a: 0, tag: "causative" },
        { t: "mc", q: "My car needs ___.", o: ["washing", "wash", "to washing"], a: 0, tag: "passive-adv" },
        { t: "fill", q: "We're getting the kitchen ___ next month. (paint)", a: ["painted"], tag: "causative" },
        { t: "fill", q: "She had her bag ___ on the train. (steal)", a: ["stolen"], tag: "causative" },
        { t: "fill", q: "The minister is expected ___ resign. (to)", a: ["to"], tag: "passive-adv" },
        { t: "fill", q: "I hate ___ told what to do. (be)", a: ["being"], tag: "passive-adv" },
        { t: "fix", q: "I cut my hair at the barber's yesterday. (someone else did it)", a: ["I had my hair cut at the barber's yesterday.", "I got my hair cut at the barber's yesterday."], tag: "causative" },
        { t: "fix", q: "He is said that he is very rich.", a: ["He is said to be very rich.", "It is said that he is very rich."], tag: "passive-adv" },
        { t: "order", w: ["It", "is", "estimated", "that", "prices", "will", "rise."], tag: "passive-adv" },
        { t: "lmc", say: "Three people are reported to have been injured in the crash, which is believed to have been caused by ice on the road.", q: "What is believed to have caused the crash?", o: ["Ice on the road", "A drunk driver", "A broken traffic light"], a: 0, tag: "listen" },
        { t: "dict", say: "I'm getting my car serviced on Friday.", a: ["I am getting my car serviced on Friday."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "It is said that Cork is the friendliest city in Ireland.",
          "The new hospital is expected to open in 2028.",
          "The suspect is believed to have fled the country.",
          "I'm getting my car serviced on Friday.",
          "She had her phone stolen at the festival.",
          "The windows need cleaning."
        ],
        task: "Read today's headlines (or imagine three) and report them in the passive for 1 minute (It is reported that... / X is said to...). Then talk about three services you had done recently or need to get done."
      },
      writing: {
        prompt: "Write a short news report (7+ sentences) about a real or imaginary event in Cork. Use at least three impersonal passives (It is said that / X is believed to...) and end with a personal paragraph using have/get something done.",
        min: 7,
        checks: [["It is + reporting verb + that", "\\bit (is|was|has been) (said|believed|thought|reported|expected|estimated|claimed|known|considered) that\\b"], ["Subject + is/are + reporting verb + to", "\\b(is|are|was|were) (said|believed|thought|reported|expected|estimated|claimed|known|considered) to (have )?\\w+"], ["have/get + object + participle", "\\b(had|have|has|get|got|getting|having) (my|his|her|our|their|the|a) \\w+ (\\w+ )?(\\w+ed|cut|done|stolen|fixed|made|built|taken|repaired|serviced|painted|checked|cleaned|replaced)\\b"]],
        avoid: [["Not \"He is said that\"", "\\b(he|she|they) (is|are|was|were) (said|believed|thought|reported) that\\b"]],
        model: "A fire broke out at a restaurant on Oliver Plunkett Street last night. It is believed that the fire started in the kitchen at around 11 p.m. Nobody is thought to have been injured. The owner is said to be devastated. It is estimated that the repairs will cost over €100,000. The restaurant is expected to reopen in the spring. Luckily, I had my favourite jacket cleaned last week, so it wasn't in the cloakroom when the fire started!"
      },
      test: [
        { t: "mc", q: "It ___ that more people are working from home.", o: ["is reported", "reports", "is reporting"], a: 0, tag: "passive-adv" },
        { t: "mc", q: "The singer is believed ___ secretly last year.", o: ["to have married", "to marry", "marrying"], a: 0, tag: "passive-adv" },
        { t: "mc", q: "House prices are expected ___ again.", o: ["to rise", "rising", "rise"], a: 0, tag: "passive-adv" },
        { t: "mc", q: "We need to ___ the roof repaired before winter.", o: ["get", "make", "let"], a: 0, tag: "causative" },
        { t: "mc", q: "The grass needs ___.", o: ["cutting", "cut", "to cutting"], a: 0, tag: "passive-adv" },
        { t: "fill", q: "Where do you get your hair ___?", a: [["cut", "done"]], tag: "causative" },
        { t: "fill", q: "The company is said to ___ planning job cuts. (in progress)", a: ["be"], tag: "passive-adv" },
        { t: "fill", q: "He had his licence ___ for speeding. (take away)", a: ["taken"], tag: "causative" },
        { t: "fill", q: "Nobody likes ___ ignored. (be)", a: ["being"], tag: "passive-adv" },
        { t: "fix", q: "She is said that she is a great cook.", a: ["She is said to be a great cook.", "It is said that she is a great cook."], tag: "passive-adv" },
        { t: "fix", q: "I repaired my phone at the shop. (someone else did it)", a: ["I had my phone repaired at the shop.", "I got my phone repaired at the shop."], tag: "causative" },
        { t: "order", w: ["The", "thief", "is", "thought", "to", "have", "escaped."], tag: "passive-adv" },
        { t: "lmc", say: "It is estimated that over two million tourists visited Kerry last year, and the number is expected to grow.", q: "What is expected to happen?", o: ["The number of tourists will grow.", "Fewer tourists will come.", "Kerry will close to tourists."], a: 0, tag: "listen" },
        { t: "lmc", say: "I'm having the whole flat repainted next week, so I'll be staying with my sister.", q: "Why will she stay with her sister?", o: ["Her flat is being repainted.", "She's moving to her sister's.", "Her sister is ill."], a: 0, tag: "listen" },
        { t: "dict", say: "It is believed that the fire started in the kitchen.", tag: "listen" }
      ]
    },

    /* ===================== B2.5 PAST MODALS ===================== */
    {
      title: "Past modals: needn't have, could have, was able to",
      goal: "Talk precisely about past necessity, ability and missed opportunities: \"I needn't have brought an umbrella\", \"We managed to get tickets\", \"You could have told me!\"",
      grammar:
        "<h2>Past necessity</h2>" +
        '<div class="table-wrap"><table><tr><th>Form</th><th>Meaning</th><th>Example</th></tr>' +
        "<tr><td><b>needn't have</b> + participle</td><td>I did it, but it wasn't necessary (wasted effort)</td><td><i>I <b>needn't have cooked</b> so much. Nobody was hungry.</i></td></tr>" +
        "<tr><td><b>didn't need to</b> + verb</td><td>it wasn't necessary (usually I didn't do it)</td><td><i>I <b>didn't need to</b> take a taxi, so I walked.</i></td></tr>" +
        "<tr><td><b>had to</b></td><td>it was necessary</td><td><i>We <b>had to</b> wait two hours.</i></td></tr></table></div>" +
        "<h2>Past ability</h2><ul>" +
        "<li><b>could</b> = general ability in the past: <i>I <b>could</b> swim when I was five.</i></li>" +
        "<li><b>was able to / managed to</b> = succeeded on one specific occasion: <i>The fire spread fast, but everyone <b>was able to</b> escape. We <b>managed to</b> get the last two tickets.</i> (not “could escape” for one success)</li>" +
        "<li>Negative: <b>couldn't</b> works for both: <i>I <b>couldn't</b> find a parking space.</i></li></ul>" +
        "<h2>Missed possibilities and criticism</h2><ul>" +
        "<li><b>could have</b> + participle = it was possible but didn't happen: <i>You <b>could have</b> asked me! It <b>could have been</b> worse.</i></li>" +
        "<li><b>should / ought to have</b> = it was the right thing, but you didn't: <i>You <b>should have</b> told me.</i></li>" +
        "<li><b>might have</b> = maybe it happened / would have: <i>If you'd asked, he <b>might have</b> helped.</i></li>" +
        "<li><b>would have</b> = willingness that didn't happen: <i>I <b>would have</b> come, but I was sick.</i></li></ul>",
      examples: [
        "I needn't have brought an umbrella. It didn't rain at all.",
        "I didn't need to buy a ticket because I had a pass.",
        "The road was closed, but we were able to take another route.",
        "We managed to finish the project on time.",
        "You could have warned me about the traffic!",
        "I would have helped you, but nobody told me."
      ],
      pronunciation: "<b>needn't have</b> = “nídn-tâv”, <b>could have</b> = “kúd-âv”, <b>would have</b> = “wúd-âv”. These are almost always reduced in speech.",
      phrases: [
        ["You needn't have!", "Não precisava! (ao receber presente)"],
        ["I managed to...", "Consegui..."],
        ["It could have been worse.", "Poderia ter sido pior."],
        ["I would have, but...", "Eu teria, mas..."]
      ],
      vocab: [
        ["manage to", "conseguir", "I managed to fix it."],
        ["be able to", "ser capaz de, conseguir", "Were you able to call him?"],
        ["needn't have", "não precisava ter", "You needn't have paid."],
        ["warn", "avisar", "You could have warned me."],
        ["escape", "escapar", "Everyone was able to escape."],
        ["detour", "desvio", "We took a detour."],
        ["just in time", "bem a tempo", "We arrived just in time."],
        ["a waste of", "um desperdício de", "a waste of money"],
        ["overprepare", "se preparar demais", "I overprepared for the meeting."],
        ["hindsight", "olhando para trás", "In hindsight, I should have waited."],
        ["opportunity", "oportunidade", "I missed a great opportunity."],
        ["blame", "culpar", "Don't blame yourself."]
      ],
      dialogue: {
        title: "The interview day",
        lines: [
          ["Aoife", "How did the interview go?"],
          ["Luan", "Well, I needn't have left so early. I got there an hour before it started!"],
          ["Aoife", "Better than late. Were you able to answer all their questions?"],
          ["Luan", "Most of them. I managed to explain my experience well, but I couldn't remember the word for 'meta'."],
          ["Aoife", "Target! You could have just described it."],
          ["Luan", "I did, in the end. I should have practised more vocabulary, though."],
          ["Aoife", "Did you need to bring certificates?"],
          ["Luan", "No, I didn't need to. They said they'd check references later. I printed them all for nothing!"]
        ],
        questions: [
          ["Why needn't Luan have left so early?", ["He arrived an hour before it started.", "The interview was cancelled.", "It was online."], 0],
          ["What couldn't he remember?", ["The word 'target'", "The manager's name", "His address"], 0],
          ["What does he think he should have done?", ["Practised more vocabulary", "Arrived later", "Brought certificates"], 0],
          ["Did he need to bring certificates?", ["No, he didn't need to.", "Yes, he had to.", "He forgot them."], 0]
        ]
      },
      practice: [
        { t: "mc", q: "I ___ so much food. Half the guests didn't come.", o: ["needn't have bought", "didn't need buy", "mustn't have bought"], a: 0, tag: "past-modal" },
        { t: "mc", q: "The door was locked, but we ___ get in through the window. (one occasion)", o: ["were able to", "could", "can"], a: 0, tag: "past-modal", ex: "One specific success → <b>was/were able to</b> or <b>managed to</b>." },
        { t: "mc", q: "When I was young, I ___ run 10 km easily. (general ability)", o: ["could", "managed to", "was able"], a: 0, tag: "past-modal" },
        { t: "mc", q: "Why didn't you ask me? I ___ you.", o: ["would have helped", "will help", "would help have"], a: 0, tag: "past-modal" },
        { t: "mc", q: "We ___ wait long: the bus came straight away.", o: ["didn't need to", "needn't have", "mustn't"], a: 0, tag: "past-modal" },
        { t: "fill", q: "You could ___ told me you were vegetarian!", a: ["have"], tag: "past-modal" },
        { t: "fill", q: "Despite the snow, we ___ to reach the hotel. (manage)", a: ["managed"], tag: "past-modal" },
        { t: "fill", q: "It was a bad crash. Someone could have ___ killed. (be)", a: ["been"], tag: "past-modal" },
        { t: "fill", q: "I ___ to work late every day last week. (obligation)", a: ["had"], tag: "past-modal" },
        { t: "fix", q: "The fire was huge, but everyone could escape.", a: ["The fire was huge, but everyone was able to escape.", "The fire was huge, but everyone managed to escape."], tag: "past-modal" },
        { t: "fix", q: "You needn't to have brought a present.", a: ["You needn't have brought a present.", "You need not have brought a present."], tag: "past-modal" },
        { t: "order", w: ["It", "could", "have", "been", "much", "worse."], tag: "past-modal" },
        { t: "lmc", say: "I spent all night preparing slides for the meeting, and then the boss said we didn't need any. I needn't have bothered!", q: "What was unnecessary?", o: ["Preparing the slides", "Going to the meeting", "Sleeping"], a: 0, tag: "listen" },
        { t: "dict", say: "We managed to get the last two tickets.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I needn't have brought an umbrella.",
          "I didn't need to buy a ticket.",
          "We managed to finish the project on time.",
          "Everyone was able to escape.",
          "You could have warned me!",
          "I would have helped, but nobody told me."
        ],
        task: "Tell the story of a stressful day (an exam, a trip, a move) for 2 minutes: what you had to do, what you needn't have done, what you managed to do, and what could have gone better."
      },
      writing: {
        prompt: "Write 7+ sentences about a trip or event that didn't go as planned. Use needn't have, didn't need to, was able to / managed to, and could have / should have.",
        min: 7,
        checks: [["needn't have + participle", "\\b(needn't|need not) have \\w+"], ["didn't need to", "\\b(didn't|did not) need to \\w+"], ["was/were able to or managed to", "\\b(was|were) able to \\w+|\\bmanaged to \\w+"], ["could / should / would have + participle", "\\b(could|should|would|might|couldn't|shouldn't|wouldn't) have \\w+"]],
        avoid: [["Not \"needn't to have\"", "\\bneedn't to\\b"], ["Write have, not of", "\\b(could|should|would|needn't|might) of\\b"]],
        model: "Last month we went to Dingle for a long weekend. I needn't have packed so many warm clothes, because it was sunny all the time. We didn't need to book a restaurant on Saturday, since the town was quiet. On Sunday the ferry was cancelled, but we were able to get on a boat tour instead. We even managed to see Fungie's old spot in the bay! In hindsight, we should have stayed an extra day. It could have been a disaster, but it was one of our best trips."
      },
      test: [
        { t: "mc", q: "I ___ a taxi. My friend gave me a lift, so I saved money.", o: ["didn't need to take", "needn't have taken", "couldn't take"], a: 0, tag: "past-modal" },
        { t: "mc", q: "I took a taxi, but I ___. The station was only five minutes away.", o: ["needn't have", "didn't need", "couldn't have"], a: 0, tag: "past-modal" },
        { t: "mc", q: "After hours of searching, they ___ find the lost child.", o: ["were able to", "could", "can"], a: 0, tag: "past-modal" },
        { t: "mc", q: "I ___ read before I went to school. (general ability)", o: ["could", "managed to", "was able"], a: 0, tag: "past-modal" },
        { t: "mc", q: "It's your fault. You ___ more careful.", o: ["should have been", "should be have", "must been"], a: 0, tag: "past-modal" },
        { t: "fill", q: "I would ___ called you, but my battery died.", a: ["have"], tag: "past-modal" },
        { t: "fill", q: "Did you ___ to show your passport at the border?", a: [["have", "need"]], tag: "past-modal" },
        { t: "fill", q: "We ___ to catch the last train, just in time. (manage)", a: ["managed"], tag: "past-modal" },
        { t: "fix", q: "We could get tickets for the final last night.", a: ["We were able to get tickets for the final last night.", "We managed to get tickets for the final last night."], tag: "past-modal" },
        { t: "fix", q: "You should of told me earlier.", a: ["You should have told me earlier."], tag: "past-modal" },
        { t: "fix", q: "I needn't have go to the bank.", a: ["I needn't have gone to the bank.", "I need not have gone to the bank."], tag: "past-modal" },
        { t: "order", w: ["You", "needn't", "have", "brought", "anything."], tag: "past-modal" },
        { t: "lmc", say: "I couldn't get through to the airline for hours, but in the end I managed to change my flight online.", q: "How did he change his flight?", o: ["Online", "By phone", "At the airport"], a: 0, tag: "listen" },
        { t: "lmc", say: "Oh, you needn't have brought wine! We've got loads. But thank you, that's very kind.", q: "What does the host mean?", o: ["The wine wasn't necessary.", "The wine is bad.", "They needed more wine."], a: 0, tag: "listen" },
        { t: "dict", say: "You could have warned me about the traffic.", a: ["You could've warned me about the traffic."], tag: "listen" }
      ]
    }
  ]
};

window.COURSE_CONTENT.b2.lessons.push(
    /* ===================== B2.6 RELATIVE & PARTICIPLE CLAUSES ===================== */
    {
      title: "Advanced relative and participle clauses",
      goal: "Build longer, more elegant sentences: non-defining clauses, prepositions with whom/which, \"most of whom\", and participle clauses (\"Having finished the report, I went home\").",
      grammar:
        "<h2>Defining vs non-defining (review + punctuation)</h2><ul>" +
        "<li>Defining (no commas, essential): <i>The man <b>who lives next door</b> is a lawyer.</i></li>" +
        "<li>Non-defining (commas, extra info, <b>never that</b>): <i>My boss, <b>who is from Galway</b>, is very kind.</i></li>" +
        "<li><b>which</b> can refer to a whole sentence: <i>He was late again, <b>which</b> annoyed everyone.</i></li></ul>" +
        "<h2>Prepositions + whom / which (formal)</h2><ul>" +
        "<li><i>The person <b>to whom</b> I spoke was very helpful.</i> (informal: <i>The person I spoke to...</i>)</li>" +
        "<li><i>The company <b>for which</b> she works is American.</i></li>" +
        "<li>Quantifiers: <i>I have three brothers, <b>all of whom</b> live in Brazil.</i> · <i>He made ten calls, <b>none of which</b> were answered.</i> · <i>most of whom, some of which, both of whom</i></li>" +
        "<li><b>whose</b> for possession: <i>a client <b>whose</b> order was lost</i></li></ul>" +
        "<h2>Participle clauses</h2><p>Shorter, more written style. The subject must be the same in both parts.</p><ul>" +
        "<li><b>-ing</b> (active, same time / reason): <i><b>Feeling</b> tired, I went to bed early.</i> = Because I felt tired...</li>" +
        "<li><b>Having + participle</b> (one action before another): <i><b>Having finished</b> the report, she went home.</i></li>" +
        "<li><b>Past participle</b> (passive): <i><b>Built</b> in 1850, the church is the oldest in the city.</i></li>" +
        "<li>Reduced relatives: <i>The woman <b>sitting</b> by the window is my teacher.</i> · <i>Products <b>made</b> in Ireland</i></li></ul>" +
        '<div class="tip">Dangling participle (wrong): <s>Walking down the street, the rain started.</s> (the rain wasn\'t walking!) → <i>Walking down the street, I got caught in the rain.</i></div>',
      examples: [
        "My manager, who has worked here for 20 years, knows everyone.",
        "The client to whom I sent the proposal hasn't replied.",
        "I applied for five jobs, two of which called me back.",
        "Having lived in Rio, I'm used to busy cities.",
        "Not knowing the way, we asked a local.",
        "Founded in 1845, University College Cork is one of Ireland's oldest universities."
      ],
      pronunciation: "Non-defining clauses have a small pause and lower tone at each comma: “My boss, | who's from Galway, | is very kind.” This tells the listener it's extra information.",
      phrases: [
        ["..., which is why...", "..., e é por isso que..."],
        ["..., most of whom...", "..., a maioria dos quais..."],
        ["Having said that, ...", "Dito isso, ..."],
        ["Generally speaking, ...", "De modo geral, ..."]
      ],
      vocab: [
        ["whom", "quem (objeto, formal)", "to whom it may concern"],
        ["whereby", "pelo qual", "a system whereby..."],
        ["found (founded)", "fundar", "founded in 1845"],
        ["applicant", "candidato", "applicants, most of whom..."],
        ["acquaintance", "conhecido", "an acquaintance of mine"],
        ["landmark", "ponto turístico", "a famous landmark"],
        ["renowned", "renomado", "a renowned chef"],
        ["overlook", "ter vista para", "a hotel overlooking the bay"],
        ["shortlist", "pré-selecionar", "I was shortlisted."],
        ["reply", "responder", "none of which were replied to"],
        ["situated", "situado", "situated on the river"],
        ["consequently", "consequentemente", "Consequently, we left."]
      ],
      dialogue: {
        title: "Showing a visitor around Cork",
        lines: [
          ["Luan", "This is the English Market, which has been here since 1788."],
          ["Tom", "Wow. And the people working here, are they all locals?"],
          ["Luan", "Most of them. The fishmonger, whose family has run the stall for four generations, is a legend."],
          ["Tom", "Having seen Dublin last week, I have to say Cork feels much friendlier."],
          ["Luan", "Everyone says that! Built on an island between two channels of the river, the centre is easy to walk around."],
          ["Tom", "What's that church with the bells?"],
          ["Luan", "Shandon. Visitors can ring the bells themselves, which is great fun."],
          ["Tom", "I took twenty photos already, none of which are any good!"]
        ],
        questions: [
          ["Since when has the English Market been there?", ["1788", "1845", "1950"], 0],
          ["Who is a legend?", ["The fishmonger whose family has run the stall for four generations", "The market manager", "Tom's brother"], 0],
          ["Why does Tom compare Cork with Dublin?", ["He saw Dublin last week.", "He lives in Dublin.", "He's never been to Dublin."], 0],
          ["What can visitors do at Shandon?", ["Ring the bells", "Buy fish", "Climb the river"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "My sister, ___ lives in Lisbon, is coming to visit.", o: ["who", "that", "which"], a: 0, tag: "relative-adv", ex: "Non-defining clause (with commas) → never <b>that</b>." },
        { t: "mc", q: "He forgot my birthday, ___ really upset me.", o: ["which", "what", "that"], a: 0, tag: "relative-adv" },
        { t: "mc", q: "The man to ___ I was introduced was the CEO.", o: ["whom", "who", "that"], a: 0, tag: "relative-adv" },
        { t: "mc", q: "I have two cousins, both of ___ are doctors.", o: ["whom", "who", "them"], a: 0, tag: "relative-adv" },
        { t: "mc", q: "___ the email, she called the client. (one action after the other)", o: ["Having sent", "Sent", "Have sending"], a: 0, tag: "participle" },
        { t: "mc", q: "___ in 1902, the bridge needs repairs. (passive)", o: ["Built", "Building", "Having building"], a: 0, tag: "participle" },
        { t: "fill", q: "I bought three books, none of ___ I've read yet.", a: ["which"], tag: "relative-adv" },
        { t: "fill", q: "That's the colleague ___ car was stolen.", a: ["whose"], tag: "relative-adv" },
        { t: "fill", q: "The girl ___ next to Aoife is her sister. (sit)", a: ["sitting"], tag: "participle" },
        { t: "fix", q: "My father, that is 70, still works every day.", a: ["My father, who is 70, still works every day."], tag: "relative-adv" },
        { t: "fix", q: "I have many friends, most of them live in Rio.", a: ["I have many friends, most of whom live in Rio."], tag: "relative-adv" },
        { t: "order", w: ["Having", "finished", "work,", "I", "went", "home."], tag: "participle" },
        { t: "lmc", say: "Our new office, which overlooks the river, has room for eighty staff, most of whom will start in January.", q: "When will most staff start?", o: ["In January", "Next week", "In the summer"], a: 0, tag: "listen" },
        { t: "dict", say: "Not knowing the way, we asked a local.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "My boss, who's from Galway, is very kind.",
          "He was late again, which annoyed everyone.",
          "I applied for five jobs, two of which called me back.",
          "Having lived in Rio, I'm used to busy cities.",
          "Not knowing the way, we asked a local.",
          "The woman sitting by the window is my teacher."
        ],
        task: "Be a tour guide for 2 minutes: present your home town using non-defining clauses (which, who, whose), quantifier clauses (most of which...) and at least two participle clauses."
      },
      writing: {
        prompt: "Write a short guide (7+ sentences) to a place you know well (a city, a neighbourhood, a building). Use non-defining relative clauses, a quantifier + whom/which, and at least two participle clauses.",
        min: 7,
        checks: [["Non-defining clause (, who / , which / , whose)", ",\\s*(who|which|whose|where)\\b"], ["Quantifier + of whom / of which", "\\b(all|most|some|none|both|many|few|one|two|three|several|each) of (whom|which)\\b"], ["Participle clause at the start (Having... / -ing... / Built...)", "(^|[.!?]\\s+)(Having \\w+|\\w+ing|Not \\w+ing|\\w+ed|Built|Founded|Known|Made|Situated|Located)\\b[^.]*,"]],
        avoid: [["No \"that\" after a comma (non-defining)", ",\\s*that (is|was|has|had|lives|works)\\b"], ["Not \"most of them\" joined with a comma", ",\\s*(most|all|some|none) of them (live|are|were|have)\\b"]],
        model: "Kinsale, which is half an hour from Cork, is a small fishing town. Founded over a thousand years ago, it has narrow streets full of colourful houses. The town has dozens of restaurants, many of which specialise in seafood. Charles Fort, whose walls are shaped like a star, overlooks the harbour. Having walked around the fort, most visitors stop for lunch by the water. The locals, most of whom are very chatty, love giving tips. Arriving by bus, you'll see the whole bay from the hill."
      },
      test: [
        { t: "mc", q: "Dublin, ___ is the capital, is very expensive.", o: ["which", "that", "what"], a: 0, tag: "relative-adv" },
        { t: "mc", q: "She failed the exam, ___ surprised everyone.", o: ["which", "that", "who"], a: 0, tag: "relative-adv" },
        { t: "mc", q: "The colleagues with ___ I share an office are great.", o: ["whom", "who", "them"], a: 0, tag: "relative-adv" },
        { t: "mc", q: "We saw several flats, none of ___ had a garden.", o: ["which", "them", "that"], a: 0, tag: "relative-adv" },
        { t: "mc", q: "___ the news, he called his mother. (after hearing)", o: ["Having heard", "Heard", "Have heard"], a: 0, tag: "participle" },
        { t: "mc", q: "Which sentence is correct?", o: ["Walking home, I saw an accident.", "Walking home, an accident happened.", "Walked home, I saw an accident."], a: 0, tag: "participle" },
        { t: "fill", q: "Cheese ___ in Cork is famous. (make, passive)", a: [["made", "produced"]], tag: "participle" },
        { t: "fill", q: "I met a writer ___ books I love.", a: ["whose"], tag: "relative-adv" },
        { t: "fill", q: "There were 30 applicants, most of ___ had a degree.", a: ["whom"], tag: "relative-adv" },
        { t: "fix", q: "My flat, that is near the station, is small.", a: ["My flat, which is near the station, is small."], tag: "relative-adv" },
        { t: "fix", q: "Having finish the course, I got a certificate.", a: ["Having finished the course, I got a certificate."], tag: "participle" },
        { t: "order", w: ["I", "have", "two", "sisters,", "both", "of", "whom", "are", "lawyers."], tag: "relative-adv" },
        { t: "lmc", say: "Feeling a bit nervous, I walked into the room. The panel, all of whom were smiling, made me feel welcome immediately.", q: "How did the panel make him feel?", o: ["Welcome", "More nervous", "Bored"], a: 0, tag: "listen" },
        { t: "lmc", say: "The castle, built in the fifteenth century, was bought by a businessman whose family comes from the area.", q: "Who bought the castle?", o: ["A businessman with family from the area", "The government", "A foreign company"], a: 0, tag: "listen" },
        { t: "dict", say: "Having finished the report, she went home.", tag: "listen" }
      ]
    },

    /* ===================== B2.7 REPORTING VERBS ===================== */
    {
      title: "Reporting verbs: suggest, deny, admit, warn",
      goal: "Report what people said without just using say and tell: \"She suggested going\", \"He denied taking it\", \"They warned us not to...\". Each verb has its own pattern.",
      grammar:
        "<h2>Reporting verb patterns</h2>" +
        '<div class="table-wrap"><table><tr><th>Pattern</th><th>Verbs</th><th>Example</th></tr>' +
        "<tr><td>verb + <b>to</b> + infinitive</td><td>agree, offer, promise, refuse, threaten, decide</td><td><i>She <b>offered to help</b>. He <b>refused to pay</b>.</i></td></tr>" +
        "<tr><td>verb + object + <b>to</b> + infinitive</td><td>advise, ask, encourage, invite, remind, persuade, warn, tell</td><td><i>They <b>advised me to wait</b>. She <b>warned us not to</b> go.</i></td></tr>" +
        "<tr><td>verb + <b>-ing</b></td><td>admit, deny, recommend, suggest, mention</td><td><i>He <b>denied taking</b> the money. She <b>suggested going</b> by train.</i></td></tr>" +
        "<tr><td>verb + preposition + <b>-ing</b></td><td>apologise for, insist on, accuse (sb) of, blame (sb) for, congratulate (sb) on, thank (sb) for</td><td><i>He <b>apologised for being</b> late. They <b>accused him of lying</b>.</i></td></tr>" +
        "<tr><td>verb + <b>that</b> + clause</td><td>explain, admit, deny, suggest, insist, complain, agree, promise</td><td><i>She <b>suggested that we should</b> leave. He <b>admitted that</b> he was wrong.</i></td></tr></table></div>" +
        '<div class="tip"><b>suggest</b> never takes object + to: <s>She suggested me to go.</s> → <i>She suggested <b>going</b>. / She suggested <b>(that) I go</b>.</i><br><b>recommend</b> works the same way.</div>',
      examples: [
        "My manager suggested taking a few days off.",
        "He admitted breaking the printer.",
        "The landlord refused to return the deposit.",
        "The doctor advised me to rest for a week.",
        "She apologised for not calling.",
        "They accused the company of hiding the truth."
      ],
      pronunciation: "Stress the reporting verb, which carries the meaning: “He de-NIED it.” “She in-SIS-ted.” “They a-POL-o-gised.”",
      phrases: [
        ["He talked me into it.", "Ele me convenceu."],
        ["She talked me out of it.", "Ela me convenceu a não fazer."],
        ["I was told to...", "Me disseram para..."],
        ["Apparently, ...", "Pelo visto, ..."]
      ],
      vocab: [
        ["admit", "admitir", "He admitted lying."],
        ["deny", "negar", "She denied knowing him."],
        ["refuse", "recusar-se", "He refused to sign."],
        ["insist on", "insistir em", "She insisted on paying."],
        ["accuse of", "acusar de", "accused of fraud"],
        ["persuade", "convencer", "I persuaded him to come."],
        ["threaten", "ameaçar", "They threatened to sue."],
        ["remind", "lembrar (alguém)", "Remind me to call."],
        ["blame for", "culpar por", "Don't blame me for it."],
        ["congratulate on", "parabenizar por", "congratulated on the promotion"],
        ["encourage", "encorajar", "She encouraged me to apply."],
        ["complain", "reclamar", "He complained that it was cold."]
      ],
      dialogue: {
        title: "Trouble at the office",
        lines: [
          ["Aoife", "Did you hear what happened at the meeting?"],
          ["Luan", "No! Tell me."],
          ["Aoife", "Brian accused Mark of taking credit for his idea. Mark denied doing it, of course."],
          ["Luan", "And what did the manager say?"],
          ["Aoife", "She suggested discussing it privately and reminded them to stay professional."],
          ["Luan", "Did Mark apologise in the end?"],
          ["Aoife", "Eventually. He admitted that he'd forgotten to mention Brian's name. And he offered to correct the presentation."],
          ["Luan", "Good. I'd have advised Brian to keep a record of all his ideas by email."]
        ],
        questions: [
          ["What did Brian accuse Mark of?", ["Taking credit for his idea", "Being late", "Losing a client"], 0],
          ["What did the manager suggest?", ["Discussing it privately", "Firing Mark", "Cancelling the project"], 0],
          ["What did Mark admit?", ["He'd forgotten to mention Brian's name.", "He'd stolen the idea on purpose.", "Nothing"], 0],
          ["What would Luan have advised Brian to do?", ["Keep a record of his ideas by email", "Quit the job", "Shout at Mark"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "She suggested ___ a taxi.", o: ["getting", "to get", "me to get"], a: 0, tag: "report-verbs" },
        { t: "mc", q: "He refused ___ the contract.", o: ["to sign", "signing", "sign"], a: 0, tag: "report-verbs" },
        { t: "mc", q: "The teacher encouraged ___ for the scholarship.", o: ["me to apply", "me applying", "to me apply"], a: 0, tag: "report-verbs" },
        { t: "mc", q: "He apologised ___ late.", o: ["for being", "to be", "being"], a: 0, tag: "report-verbs" },
        { t: "mc", q: "They accused him ___ the money.", o: ["of stealing", "for stealing", "to steal"], a: 0, tag: "report-verbs" },
        { t: "fill", q: "She denied ___ the window. (break)", a: ["breaking"], tag: "report-verbs" },
        { t: "fill", q: "My friend offered ___ me move house.", a: ["to help"], tag: "report-verbs" },
        { t: "fill", q: "The guide warned us ___ to swim there.", a: ["not"], tag: "report-verbs" },
        { t: "fill", q: "My mum insisted ___ paying for dinner.", a: ["on"], tag: "report-verbs" },
        { t: "fix", q: "My friend suggested me to learn Irish.", a: ["My friend suggested learning Irish.", "My friend suggested that I learn Irish.", "My friend suggested that I should learn Irish.", "My friend suggested I learn Irish."], tag: "report-verbs" },
        { t: "fix", q: "He admitted to have lied.", a: ["He admitted lying.", "He admitted to lying.", "He admitted having lied.", "He admitted that he had lied."], tag: "report-verbs" },
        { t: "order", w: ["The", "doctor", "advised", "me", "to", "rest."], tag: "report-verbs" },
        { t: "lmc", say: "\"I'm really sorry I forgot your birthday,\" said Tom. \"Let me take you out for dinner.\"", q: "What did Tom do?", o: ["He apologised for forgetting and offered to take her out.", "He refused to come to dinner.", "He accused her of forgetting."], a: 0, tag: "listen" },
        { t: "dict", say: "He denied taking the money.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "My manager suggested taking a few days off.",
          "He admitted breaking the printer.",
          "The landlord refused to return the deposit.",
          "The doctor advised me to rest.",
          "She apologised for not calling.",
          "They warned us not to swim there."
        ],
        task: "Report a real argument or discussion you saw (at work, in a family, in a film) for 2 minutes, without using said or told: use suggest, deny, admit, refuse, offer, insist on, apologise for, accuse of."
      },
      writing: {
        prompt: "Write 7+ sentences reporting a meeting, a family discussion or a news story. Use at least five different reporting verbs with their correct patterns (+to, +object+to, +-ing, +preposition+-ing).",
        min: 7,
        checks: [["verb + to-infinitive (agreed/offered/refused/promised to...)", "\\b(agreed|offered|refused|promised|threatened|decided) to \\w+"], ["verb + object + to (advised/asked/reminded/warned/persuaded + person + to)", "\\b(advised|asked|reminded|warned|persuaded|encouraged|invited|told) (me|him|her|us|them|everyone|\\w+) (not )?to \\w+"], ["verb + -ing (suggested/denied/admitted/recommended + -ing)", "\\b(suggested|denied|admitted|recommended|mentioned) \\w+ing\\b"], ["verb + preposition + -ing", "\\b(apologised|apologized|insisted|accused \\w+|blamed \\w+|congratulated \\w+|thanked \\w+) (for|on|of) \\w+ing\\b"]],
        avoid: [["suggest/recommend + object + to", "\\b(suggested|suggest|recommended|recommend) (me|him|her|us|them) to\\b"]],
        model: "Last week we had a tense meeting with a client. At first, he refused to pay the last invoice. He accused us of delivering the project late. My manager denied missing any deadlines and showed him the emails. In the end, the client admitted making a mistake and apologised for causing problems. He even offered to pay a bonus. My manager suggested meeting every month, and she reminded me to send a summary after each call."
      },
      test: [
        { t: "mc", q: "He promised ___ me back the money.", o: ["to pay", "paying", "me to pay"], a: 0, tag: "report-verbs" },
        { t: "mc", q: "She recommended ___ the fish.", o: ["trying", "to try", "me to try"], a: 0, tag: "report-verbs" },
        { t: "mc", q: "I reminded him ___ the door.", o: ["to lock", "locking", "lock"], a: 0, tag: "report-verbs" },
        { t: "mc", q: "They congratulated me ___ the exam.", o: ["on passing", "for pass", "to pass"], a: 0, tag: "report-verbs" },
        { t: "mc", q: "\"Don't touch the wires!\" → He warned us ___ the wires.", o: ["not to touch", "to not touching", "don't touch"], a: 0, tag: "report-verbs" },
        { t: "fill", q: "The boss blamed me ___ losing the client.", a: ["for"], tag: "report-verbs" },
        { t: "fill", q: "He admitted ___ the exam answers. (copy)", a: ["copying"], tag: "report-verbs" },
        { t: "fill", q: "My parents persuaded me ___ study law.", a: ["to"], tag: "report-verbs" },
        { t: "fix", q: "The guide recommended us to visit Kinsale.", a: ["The guide recommended visiting Kinsale.", "The guide recommended that we visit Kinsale.", "The guide recommended that we should visit Kinsale.", "The guide recommended we visit Kinsale."], tag: "report-verbs" },
        { t: "fix", q: "She denied to know him.", a: ["She denied knowing him.", "She denied that she knew him."], tag: "report-verbs" },
        { t: "fix", q: "He apologised to be rude.", a: ["He apologised for being rude.", "He apologized for being rude."], tag: "report-verbs" },
        { t: "order", w: ["She", "insisted", "on", "paying", "for", "dinner."], tag: "report-verbs" },
        { t: "lmc", say: "\"Why don't we have the party in the garden?\" said Aoife. \"Good idea, but we must finish by eleven,\" said her husband.", q: "What did Aoife suggest?", o: ["Having the party in the garden", "Finishing by eleven", "Cancelling the party"], a: 0, tag: "listen" },
        { t: "lmc", say: "\"If you don't fix the heating by Friday, I'll call the council,\" the tenant told the landlord.", q: "What did the tenant do?", o: ["Threatened to call the council", "Offered to fix the heating", "Apologised to the landlord"], a: 0, tag: "listen" },
        { t: "dict", say: "She suggested going by train.", tag: "listen" }
      ]
    },

    /* ===================== B2.8 WISHES AND PREFERENCES ===================== */
    {
      title: "Wishes and preferences: I'd rather, it's time, if only",
      goal: "Express regrets, complaints and preferences with unreal past forms: \"I wish you would stop\", \"I'd rather you didn't\", \"It's time we left\", \"If only I'd known\".",
      grammar:
        "<h2>wish / if only (complete system)</h2>" +
        '<div class="table-wrap"><table><tr><th>Form</th><th>Use</th><th>Example</th></tr>' +
        "<tr><td>wish + past simple</td><td>present situation you'd like different</td><td><i>I wish I <b>lived</b> closer to work.</i></td></tr>" +
        "<tr><td>wish + past perfect</td><td>past regret</td><td><i>I wish I <b>hadn't said</b> that.</i></td></tr>" +
        "<tr><td>wish + <b>would</b></td><td>annoyance / wanting someone else to change</td><td><i>I wish you <b>would stop</b> interrupting!</i> (not with I: <s>I wish I would</s>)</td></tr>" +
        "<tr><td>wish + could</td><td>ability</td><td><i>I wish I <b>could</b> speak Irish.</i></td></tr></table></div>" +
        "<p><b>If only</b> = stronger wish: <i><b>If only</b> I'd listened to you!</i></p>" +
        "<h2>would rather / would sooner</h2><ul>" +
        "<li>Same subject: <b>would rather + verb</b>: <i>I<b>'d rather stay</b> in tonight. I'd rather not talk about it.</i></li>" +
        "<li>Different subject: <b>would rather + subject + past</b>: <i>I<b>'d rather you didn't</b> smoke here. I'd rather you <b>came</b> tomorrow.</i></li>" +
        "<li>Comparison: <i>I'd rather walk <b>than</b> take the bus.</i> / <i>I prefer walking <b>to</b> taking the bus.</i></li></ul>" +
        "<h2>It's (high) time + past</h2><p><i><b>It's time we left.</b> = We should leave now (we're late). <b>It's high time</b> you got a job!</i> (also: <i>It's time to leave.</i>)</p>" +
        '<div class="tip">After wish, if only, would rather (+ other subject) and it\'s time, use the <b>past</b> for the <b>present</b>. Formal: <i>I wish I <b>were</b> taller.</i></div>',
      examples: [
        "I wish I spoke Irish as well as English.",
        "I wish I hadn't eaten that last slice of pizza.",
        "I wish my neighbours would turn down the music.",
        "I'd rather you didn't tell anyone yet.",
        "It's time we started looking for a bigger flat.",
        "If only I'd known about the strike!"
      ],
      pronunciation: "<b>I'd rather</b> = “aid-RÁ-dhâr”. <b>It's time we</b> = “its-TAIM-ui”. In wishes, stress the key word: “I wish I'd LIStened.”",
      phrases: [
        ["I'd rather not.", "Prefiro não."],
        ["I'd rather you didn't.", "Preferiria que você não fizesse."],
        ["It's about time!", "Já estava na hora!"],
        ["If only!", "Quem dera!"]
      ],
      vocab: [
        ["regret", "arrepender-se", "I regret not studying."],
        ["would rather", "preferiria", "I'd rather walk."],
        ["prefer ... to ...", "preferir ... a ...", "I prefer tea to coffee."],
        ["high time", "mais do que na hora", "It's high time we left."],
        ["get on my nerves", "me irritar", "It gets on my nerves."],
        ["moan", "reclamar (informal)", "Stop moaning!"],
        ["turn down", "abaixar (volume) / recusar", "Turn the music down."],
        ["take for granted", "não dar valor", "I took it for granted."],
        ["second thoughts", "dúvidas, repensar", "I'm having second thoughts."],
        ["hindsight", "retrospecto", "With hindsight..."],
        ["settle down", "sossegar, assentar", "It's time he settled down."],
        ["make up your mind", "decidir-se", "Make up your mind!"]
      ],
      dialogue: {
        title: "Flatmate problems",
        lines: [
          ["Luan", "I wish our flatmate would wash his dishes. The kitchen is a mess again."],
          ["Aoife", "It's time we had a proper chat with him."],
          ["Luan", "I'd rather you did it. You're better at that kind of thing."],
          ["Aoife", "No way! I'd rather we did it together."],
          ["Luan", "Fair enough. Honestly, I wish we'd chosen a different flat."],
          ["Aoife", "If only we'd met him before signing the lease!"],
          ["Luan", "Well, I'd rather look for a new place than argue every week."],
          ["Aoife", "Let's give him one more chance. It's high time he grew up, though."]
        ],
        questions: [
          ["What does Luan wish the flatmate would do?", ["Do the washing-up", "Pay the rent", "Move out"], 0],
          ["How does Aoife want to have the chat?", ["Together with Luan", "Alone", "By text"], 0],
          ["What does Luan regret?", ["Choosing that flat", "Moving to Cork", "Meeting Aoife"], 0],
          ["What would Luan rather do than argue every week?", ["Look for a new place", "Clean everything himself", "Call the landlord"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "I wish I ___ more time to read. (now)", o: ["had", "have", "would have"], a: 0, tag: "wish-pref" },
        { t: "mc", q: "I wish I ___ that email. It was a mistake. (past)", o: ["hadn't sent", "didn't send", "wouldn't send"], a: 0, tag: "wish-pref" },
        { t: "mc", q: "I wish you ___ complaining all the time! (annoyance)", o: ["would stop", "stopped have", "stop"], a: 0, tag: "wish-pref" },
        { t: "mc", q: "I'd rather you ___ here. It's a no-smoking area.", o: ["didn't smoke", "don't smoke", "not smoke"], a: 0, tag: "wish-pref" },
        { t: "mc", q: "It's time we ___ home. It's nearly midnight.", o: ["went", "go", "will go"], a: 0, tag: "wish-pref" },
        { t: "mc", q: "I'd rather walk ___ wait for the bus.", o: ["than", "to", "that"], a: 0, tag: "wish-pref" },
        { t: "fill", q: "I'd rather ___ go out tonight. I'm exhausted. (negative)", a: ["not"], tag: "wish-pref" },
        { t: "fill", q: "If ___ I had listened to my mother!", a: ["only"], tag: "wish-pref" },
        { t: "fill", q: "I wish I ___ swim. I'd love to surf. (ability)", a: ["could"], tag: "wish-pref" },
        { t: "fix", q: "I wish I would be taller.", a: ["I wish I were taller.", "I wish I was taller."], tag: "wish-pref" },
        { t: "fix", q: "I'd rather you don't call me after ten.", a: ["I'd rather you didn't call me after ten.", "I would rather you didn't call me after ten."], tag: "wish-pref" },
        { t: "order", w: ["It's", "high", "time", "you", "got", "a", "job."], tag: "wish-pref" },
        { t: "lmc", say: "Honestly, I'd rather we stayed in tonight. I wish I hadn't agreed to work this Saturday.", q: "What does she regret?", o: ["Agreeing to work on Saturday", "Staying in", "Going out last night"], a: 0, tag: "listen" },
        { t: "dict", say: "I'd rather you didn't tell anyone.", a: ["I would rather you didn't tell anyone.", "I would rather you did not tell anyone."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I wish I spoke Irish.",
          "I wish I hadn't said that.",
          "I wish you would stop interrupting!",
          "I'd rather you didn't tell anyone.",
          "It's time we left.",
          "If only I'd known!"
        ],
        task: "Talk for 2 minutes: three things you wish were different now, two regrets, one habit of someone else that annoys you (wish + would), and your preferences for the weekend (I'd rather...)."
      },
      writing: {
        prompt: "Write a message (7+ sentences) to a friend complaining about your week. Use wish + past simple, wish + past perfect, wish + would, I'd rather (you) + past, and It's time + past.",
        min: 7,
        checks: [["wish + past perfect (hadn't / had + participle)", "\\b(wish|if only) (I|we|you|he|she|they|it)('d| had| hadn't) \\w+"], ["wish + would / wouldn't", "\\bwish (you|he|she|they|it|my \\w+|people|the \\w+) (would|wouldn't) \\w+"], ["I'd rather / would rather", "\\b(I'd|would|we'd) rather\\b"], ["It's time / high time + subject", "\\b(it's|it is) (high |about )?time (we|you|I|they|he|she)\\b"]],
        avoid: [["Not \"I wish I would\"", "\\bwish I would\\b"], ["Not rather + other subject + present (I'd rather you don't)", "\\brather (you|he|she|they) (don't|doesn't|do|go|come|call|stay)\\b"]],
        model: "What a week! I wish I didn't have to work on Saturdays. On Monday I missed the bus, and I wish I'd left the house earlier. My neighbour plays the drums every night, and I really wish he would stop. I'd rather move than listen to that for another month. My landlord wants to visit tomorrow, but I'd rather he came next week. It's time we found a new flat. If only I'd read the reviews before renting this one!"
      },
      test: [
        { t: "mc", q: "I wish I ___ a car. Buses here are slow.", o: ["had", "have", "would have"], a: 0, tag: "wish-pref" },
        { t: "mc", q: "If only I ___ my passport! I can't board.", o: ["hadn't forgotten", "didn't forget", "wouldn't forget"], a: 0, tag: "wish-pref" },
        { t: "mc", q: "I wish it ___ raining. I want to go to the beach.", o: ["would stop", "stops", "stopped have"], a: 0, tag: "wish-pref" },
        { t: "mc", q: "It's high time the government ___ something.", o: ["did", "does", "will do"], a: 0, tag: "wish-pref" },
        { t: "mc", q: "I'd rather ___ at home tonight.", o: ["stay", "to stay", "staying"], a: 0, tag: "wish-pref" },
        { t: "mc", q: "I prefer tea ___ coffee.", o: ["to", "than", "that"], a: 0, tag: "wish-pref" },
        { t: "fill", q: "I'd rather you ___ me the truth. (tell)", a: ["told"], tag: "wish-pref" },
        { t: "fill", q: "I wish I ___ been more patient with him.", a: ["had"], tag: "wish-pref" },
        { t: "fill", q: "It's time we ___ for the airport. (leave)", a: ["left"], tag: "wish-pref" },
        { t: "fix", q: "I wish I can speak French.", a: ["I wish I could speak French."], tag: "wish-pref" },
        { t: "fix", q: "It's time we go to bed.", a: ["It's time we went to bed.", "It is time we went to bed."], tag: "wish-pref" },
        { t: "order", w: ["I", "wish", "I", "hadn't", "said", "that."], tag: "wish-pref" },
        { t: "lmc", say: "If you don't mind, I'd rather we met at the office, not the café. It's quieter there.", q: "Where does he want to meet?", o: ["At the office", "At the café", "At his home"], a: 0, tag: "listen" },
        { t: "lmc", say: "I wish my son would put his phone down at dinner. It really gets on my nerves.", q: "What annoys the speaker?", o: ["Her son using his phone at dinner", "Her son's cooking", "Her son's music"], a: 0, tag: "listen" },
        { t: "dict", say: "I wish I hadn't eaten so much.", a: ["I wish I had not eaten so much."], tag: "listen" }
      ]
    },

    /* ===================== B2.9 VERB PATTERNS ===================== */
    {
      title: "Advanced verb patterns: gerunds and infinitives",
      goal: "Master the verbs that change meaning with -ing or to (remember, stop, try, regret, forget, go on, mean) and the main verb + -ing / to + infinitive lists.",
      grammar:
        "<h2>Verbs that change meaning</h2>" +
        '<div class="table-wrap"><table><tr><th>Verb</th><th>+ -ing</th><th>+ to</th></tr>' +
        "<tr><td>remember / forget</td><td>a memory of the past: <i>I remember <b>meeting</b> her in 2019.</i></td><td>a task to do: <i>Remember <b>to lock</b> the door.</i></td></tr>" +
        "<tr><td>stop</td><td>quit an activity: <i>I stopped <b>smoking</b>.</i></td><td>stop in order to: <i>I stopped <b>to buy</b> petrol.</i></td></tr>" +
        "<tr><td>try</td><td>experiment: <i>Try <b>restarting</b> the computer.</i></td><td>make an effort: <i>I tried <b>to open</b> it, but I couldn't.</i></td></tr>" +
        "<tr><td>regret</td><td>sorry about the past: <i>I regret <b>not studying</b> more.</i></td><td>formal bad news: <i>We regret <b>to inform</b> you...</i></td></tr>" +
        "<tr><td>go on</td><td>continue the same thing: <i>She went on <b>talking</b>.</i></td><td>move to something new: <i>He went on <b>to become</b> CEO.</i></td></tr>" +
        "<tr><td>mean</td><td>involve: <i>The job means <b>travelling</b> a lot.</i></td><td>intend: <i>I didn't mean <b>to hurt</b> you.</i></td></tr></table></div>" +
        "<h2>Other key patterns</h2><ul>" +
        "<li>+ -ing: <i>avoid, can't stand, consider, delay, enjoy, finish, imagine, involve, mind, miss, postpone, practise, risk, look forward to, be used to, it's worth, there's no point</i></li>" +
        "<li>+ to: <i>afford, agree, appear, arrange, attempt, expect, fail, hope, manage, plan, pretend, seem, tend</i></li>" +
        "<li>+ object + bare infinitive: <i>make, let, help</i>: <i>My boss <b>made me redo</b> it. <b>Let me know</b>.</i> (passive: <i>I <b>was made to</b> redo it.</i>)</li>" +
        "<li>Perception (see, hear, watch): + -ing = part of the action; + base = the whole action: <i>I saw him <b>crossing</b> / <b>cross</b> the road.</i></li>" +
        "<li>need + -ing = passive: <i>The car <b>needs washing</b>.</i></li></ul>",
      examples: [
        "I'll never forget seeing the Cliffs of Moher for the first time.",
        "Don't forget to send me the file.",
        "We stopped to take some photos on the way.",
        "Have you tried turning it off and on again?",
        "It's not worth complaining. They never answer.",
        "My manager let me leave early on Friday."
      ],
      pronunciation: "The <b>to</b> before a verb is weak: “I tried tâ-OPEN it.” Don't say a full “TU”.",
      phrases: [
        ["There's no point in...", "Não adianta..."],
        ["It's worth a try.", "Vale a pena tentar."],
        ["I didn't mean to.", "Não foi de propósito."],
        ["I can't help laughing.", "Não consigo não rir."]
      ],
      vocab: [
        ["can't stand", "não suportar", "I can't stand queuing."],
        ["can't help", "não conseguir evitar", "I couldn't help laughing."],
        ["postpone", "adiar", "They postponed the meeting."],
        ["tend to", "tender a", "Prices tend to rise."],
        ["pretend", "fingir", "He pretended to be asleep."],
        ["attempt", "tentar", "an attempt to escape"],
        ["afford", "ter condições de pagar", "I can't afford to buy it."],
        ["be worth", "valer a pena", "It's worth visiting."],
        ["no point", "não adianta", "There's no point waiting."],
        ["risk", "arriscar", "Don't risk losing it."],
        ["arrange", "combinar, organizar", "We arranged to meet."],
        ["involve", "envolver", "The job involves travelling."]
      ],
      dialogue: {
        title: "A new job offer",
        lines: [
          ["Luan", "I've been offered a job in Limerick. It means commuting every day, though."],
          ["Aoife", "Is it worth taking? Have you tried asking them about remote work?"],
          ["Luan", "I tried to ask, but the manager avoided answering."],
          ["Aoife", "Hmm. Don't forget to check the salary after tax."],
          ["Luan", "I remember doing that for my first job and getting a shock!"],
          ["Aoife", "Ha! Well, I regret not negotiating more when I started here."],
          ["Luan", "Good point. I'll stop to think before I answer."],
          ["Aoife", "And let me know what you decide. I can't stand waiting for news!"]
        ],
        questions: [
          ["What does the new job mean?", ["Commuting every day", "Moving to Dublin", "Working nights"], 0],
          ["What happened when Luan tried to ask about remote work?", ["The manager avoided answering.", "They said yes.", "He forgot to ask."], 0],
          ["What does Aoife regret?", ["Not negotiating more", "Taking the job", "Moving to Cork"], 0],
          ["What can't Aoife stand?", ["Waiting for news", "Commuting", "Negotiating"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "I remember ___ this song at my wedding. (a memory)", o: ["dancing to", "to dance to", "dance to"], a: 0, tag: "verb-patterns" },
        { t: "mc", q: "Please remember ___ the lights before you leave. (a task)", o: ["to turn off", "turning off", "turn off"], a: 0, tag: "verb-patterns" },
        { t: "mc", q: "We stopped ___ lunch at a café on the way. (in order to)", o: ["to have", "having", "have"], a: 0, tag: "verb-patterns" },
        { t: "mc", q: "If you can't sleep, try ___ a hot drink. (experiment)", o: ["having", "to having", "have"], a: 0, tag: "verb-patterns" },
        { t: "mc", q: "We regret ___ you that the flight is cancelled.", o: ["to inform", "informing", "inform"], a: 0, tag: "verb-patterns" },
        { t: "mc", q: "My parents made me ___ piano lessons.", o: ["take", "to take", "taking"], a: 0, tag: "verb-patterns" },
        { t: "fill", q: "I can't afford ___ a new car.", a: ["to buy"], tag: "verb-patterns" },
        { t: "fill", q: "It's not worth ___ a taxi. It's very close. (get)", a: [["getting", "taking"]], tag: "verb-patterns" },
        { t: "fill", q: "I'm sorry, I didn't mean ___ you. (upset)", a: ["to upset"], tag: "verb-patterns" },
        { t: "fix", q: "I stopped to smoke five years ago. (I quit)", a: ["I stopped smoking five years ago."], tag: "verb-patterns" },
        { t: "fix", q: "My boss let me to leave early.", a: ["My boss let me leave early."], tag: "verb-patterns" },
        { t: "order", w: ["I'm", "looking", "forward", "to", "seeing", "you."], tag: "verb-patterns" },
        { t: "lmc", say: "I tried to call you three times, but your phone was off. Have you tried charging it overnight?", q: "What does she suggest?", o: ["Charging the phone overnight", "Buying a new phone", "Calling again"], a: 0, tag: "listen" },
        { t: "dict", say: "Don't forget to send me the file.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I'll never forget seeing the Cliffs of Moher.",
          "Don't forget to send me the file.",
          "We stopped to take some photos.",
          "Have you tried turning it off and on again?",
          "It's not worth complaining.",
          "My manager let me leave early."
        ],
        task: "Talk for 2 minutes: a memory you'll never forget (forget + -ing), something you regret doing or not doing, a habit you stopped, and something you tried to do but couldn't."
      },
      writing: {
        prompt: "Write 7+ sentences about learning a new skill (driving, cooking, English...). Use remember/forget, stop, try and regret with the correct form, plus make/let + bare infinitive.",
        min: 7,
        checks: [["remember / forget + -ing or to", "\\b(remember|remembered|forget|forgot|forgotten) (to \\w+|\\w+ing)\\b"], ["stop / stopped + -ing or to", "\\b(stop|stopped) (to \\w+|\\w+ing)\\b"], ["try / tried + -ing or to", "\\b(try|tried|trying) (to \\w+|\\w+ing)\\b"], ["regret + -ing / not + -ing", "\\b(regret|regretted) (not )?\\w+ing\\b"], ["make / let + object + bare infinitive", "\\b(made|make|makes|let|lets) (me|him|her|us|them|you) (?!to\\b)\\w+"]],
        avoid: [["Not make/let + object + to", "\\b(made|make|let|lets) (me|him|her|us|them|you) to\\b"]],
        model: "I'll never forget trying to drive on the left for the first time. My instructor made me practise on a quiet road for an hour. I remember stalling the car five times! Then I tried changing gear more slowly, and it worked. Once, I stopped to ask for directions and almost hit a sheep. I regret not taking more lessons before the test. Next time, I'll remember to check the mirrors more often. Now my friend lets me drive her car sometimes."
      },
      test: [
        { t: "mc", q: "I'll never forget ___ the President. (a memory)", o: ["meeting", "to meet", "meet"], a: 0, tag: "verb-patterns" },
        { t: "mc", q: "Did you remember ___ the milk? (a task)", o: ["to buy", "buying", "buy"], a: 0, tag: "verb-patterns" },
        { t: "mc", q: "He went on ___ for two hours. Everyone was bored. (continue)", o: ["talking", "to talk", "talk"], a: 0, tag: "verb-patterns" },
        { t: "mc", q: "After university she went on ___ a famous lawyer. (next step)", o: ["to become", "becoming", "become"], a: 0, tag: "verb-patterns" },
        { t: "mc", q: "Moving to Dublin would mean ___ my friends.", o: ["leaving", "to leave", "leave"], a: 0, tag: "verb-patterns" },
        { t: "mc", q: "I was made ___ the whole report again.", o: ["to write", "write", "writing"], a: 0, tag: "verb-patterns" },
        { t: "fill", q: "We've arranged ___ at the station at ten. (meet)", a: ["to meet"], tag: "verb-patterns" },
        { t: "fill", q: "There's no point ___ about it now. (worry)", a: [["worrying", "in worrying"]], tag: "verb-patterns" },
        { t: "fill", q: "I couldn't help ___ when he fell. (laugh)", a: ["laughing"], tag: "verb-patterns" },
        { t: "fix", q: "I regret to not learn English earlier.", a: ["I regret not learning English earlier.", "I regret not having learned English earlier.", "I regret not having learnt English earlier."], tag: "verb-patterns" },
        { t: "fix", q: "Would you mind to close the window?", a: ["Would you mind closing the window?"], tag: "verb-patterns" },
        { t: "order", w: ["I", "can't", "afford", "to", "go", "on", "holiday."], tag: "verb-patterns" },
        { t: "lmc", say: "On the way home I stopped to get some petrol, and then I remembered that I'd forgotten to pick up the kids!", q: "What had he forgotten?", o: ["To pick up the kids", "To buy petrol", "To lock the car"], a: 0, tag: "listen" },
        { t: "lmc", say: "The job involves meeting clients and travelling around Munster, which I really enjoy doing.", q: "Does the speaker like travelling for work?", o: ["Yes", "No", "He doesn't say"], a: 0, tag: "listen" },
        { t: "dict", say: "It's not worth complaining.", a: ["It is not worth complaining."], tag: "listen" }
      ]
    },

    /* ===================== B2.10 QUANTIFIERS & ARTICLES ===================== */
    {
      title: "Quantifiers and articles: both, either, neither, few, the",
      goal: "Use quantifiers accurately (both/either/neither, each/every, few/a few, little/a little, all/whole, no/none) and the article rules that still cause mistakes at B2.",
      grammar:
        "<h2>Two things: both, either, neither</h2><ul>" +
        "<li><b>both (of)</b> = the two: <i><b>Both</b> flats are nice. <b>Both of them</b> are nice.</i></li>" +
        "<li><b>either</b> = one or the other: <i>You can take <b>either</b> bus.</i> · <i><b>Either</b> Monday <b>or</b> Tuesday is fine.</i></li>" +
        "<li><b>neither</b> = not one and not the other (+ singular verb): <i><b>Neither</b> option <b>is</b> perfect. <b>Neither</b> my brother <b>nor</b> I speak Irish.</i></li></ul>" +
        "<h2>Quantity</h2><ul>" +
        "<li><b>a few / a little</b> = some (positive): <i>I have <b>a few</b> friends here.</i></li>" +
        "<li><b>few / little</b> = not many / not much (negative): <i><b>Few</b> people know this. There's <b>little</b> hope.</i></li>" +
        "<li><b>each</b> = individually (2+), <b>every</b> = all as a group (3+): <i><b>Each</b> student gets a book. I go <b>every</b> day.</i></li>" +
        "<li><b>all day</b> vs <b>every day</b>; <b>the whole</b> + singular noun: <i>the whole team, the whole week</i></li>" +
        "<li><b>no</b> + noun / <b>none of</b> + the/my...: <i>There's <b>no</b> milk. <b>None of</b> my friends came.</i></li>" +
        "<li><b>plenty of, a great deal of</b> (+ uncountable), <b>a large number of</b> (+ countable)</li></ul>" +
        "<h2>Articles: the key B2 rules</h2><ul>" +
        "<li><b>No article</b> for general ideas: <i><b>Life</b> is short. I love <b>music</b>. <b>Crime</b> is rising.</i></li>" +
        "<li><b>the</b> for specific things: <i><b>The</b> music at the party was great.</i></li>" +
        "<li><b>the</b> + adjective = a group: <i><b>the rich, the elderly, the unemployed</b></i></li>" +
        "<li>Places: <i>go to <b>school / hospital / prison / church</b></i> (for its purpose) vs <i>go to <b>the</b> school</i> (to visit the building).</li>" +
        "<li>Geography: <b>the</b> + rivers, seas, oceans, mountain ranges, plural countries: <i>the Lee, the Atlantic, the Alps, the Netherlands, the USA</i>; no article for most countries, cities, lakes, single mountains: <i>Ireland, Cork, Lough Leane, Carrauntoohil</i>.</li></ul>",
      examples: [
        "Neither of the flats has a garden.",
        "You can pay either by card or in cash.",
        "I've made a few friends at work, but few people speak to me at the gym.",
        "Each candidate will have a 30-minute interview.",
        "None of my colleagues have been to Brazil.",
        "The River Lee flows through Cork into the Atlantic."
      ],
      pronunciation: "<b>either</b> = “ÁI-dhâr” or “Í-dhâr”, <b>neither</b> = “NÁI-dhâr” or “NÍ-dhâr”, both are correct. <b>the</b> before a vowel sound = “dhi”: <i>the elderly</i>.",
      phrases: [
        ["Either way, ...", "De qualquer forma, ..."],
        ["Neither do I. / Me neither.", "Nem eu."],
        ["Every now and then.", "De vez em quando."],
        ["Each to their own.", "Cada um com seu gosto."]
      ],
      vocab: [
        ["either", "qualquer um dos dois", "Either is fine."],
        ["neither", "nenhum dos dois", "Neither is perfect."],
        ["plenty of", "bastante", "plenty of time"],
        ["a great deal of", "uma grande quantidade de", "a great deal of money"],
        ["the elderly", "os idosos", "care for the elderly"],
        ["the unemployed", "os desempregados", "help for the unemployed"],
        ["scarce", "escasso", "Housing is scarce."],
        ["handful", "punhado, poucos", "a handful of people"],
        ["majority", "maioria", "the majority of people"],
        ["minority", "minoria", "a small minority"],
        ["whole", "inteiro", "the whole day"],
        ["respectively", "respectivamente", "aged 5 and 8, respectively"]
      ],
      dialogue: {
        title: "Choosing a flat",
        lines: [
          ["Aoife", "So, which flat are you going to take?"],
          ["Luan", "I don't know. Neither of them is perfect. Both are a bit far from the city centre."],
          ["Aoife", "Is either of them near a bus stop?"],
          ["Luan", "The first one. But it has very little light, and there are few shops nearby."],
          ["Aoife", "And the second?"],
          ["Luan", "It's bright and there are plenty of cafés, but each room is tiny. None of my furniture would fit."],
          ["Aoife", "Honestly, housing is so scarce that the majority of people just take whatever they can get."],
          ["Luan", "True. Either way, I need to decide by Friday."]
        ],
        questions: [
          ["Are both flats near the city centre?", ["No, both are a bit far.", "Yes, both are central.", "Only one is central."], 0],
          ["What's the problem with the first flat?", ["Very little light and few shops", "No bus stop", "Tiny rooms"], 0],
          ["What's the problem with the second flat?", ["Each room is tiny.", "It's dark.", "There are no cafés."], 0],
          ["When does Luan need to decide?", ["By Friday", "Next month", "Today"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "___ of my parents speak English. (not one, not the other)", o: ["Neither", "Either", "Both"], a: 0, tag: "quantifiers" },
        { t: "mc", q: "You can sit on ___ side. It doesn't matter.", o: ["either", "both", "neither"], a: 0, tag: "quantifiers" },
        { t: "mc", q: "Hurry! We have very ___ time.", o: ["little", "few", "a few"], a: 0, tag: "quantifiers" },
        { t: "mc", q: "I've got ___ friends here, so I'm not lonely.", o: ["a few", "few", "little"], a: 0, tag: "quantifiers" },
        { t: "mc", q: "I go to the gym ___ day.", o: ["every", "all", "whole"], a: 0, tag: "quantifiers" },
        { t: "mc", q: "The government should do more for ___.", o: ["the elderly", "elderly", "an elderly"], a: 0, tag: "articles" },
        { t: "fill", q: "___ of the guests arrived on time. Everyone was late.", a: ["None"], tag: "quantifiers" },
        { t: "fill", q: "We can meet either on Monday ___ on Tuesday.", a: ["or"], tag: "quantifiers" },
        { t: "fill", q: "I spent ___ whole weekend studying.", a: ["the"], tag: "articles" },
        { t: "fix", q: "The life is too short to worry.", a: ["Life is too short to worry."], tag: "articles" },
        { t: "fix", q: "Neither my sister nor my brother live in Ireland.", a: ["Neither my sister nor my brother lives in Ireland."], tag: "quantifiers" },
        { t: "order", w: ["Both", "of", "them", "work", "in", "sales."], tag: "quantifiers" },
        { t: "lmc", say: "Unfortunately, few people turned up to the meeting, so we've decided to hold it again next week. Each team should send at least two people.", q: "Why will the meeting be repeated?", o: ["Not many people came.", "The room was too small.", "The manager was sick."], a: 0, tag: "listen" },
        { t: "dict", say: "Neither of the flats has a garden.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Neither of the flats has a garden.",
          "You can pay either by card or in cash.",
          "I've made a few friends at work.",
          "Each candidate will have an interview.",
          "None of my colleagues have been to Brazil.",
          "The River Lee flows into the Atlantic."
        ],
        task: "Compare two places you've lived (or two jobs) for 2 minutes using both, either, neither, few / a few, little / a little, each, every, none."
      },
      writing: {
        prompt: "Write 7+ sentences comparing two options (two cities, flats, jobs or phones). Use both, either, neither (+ singular verb), few/a few or little/a little, each or every, and none of.",
        min: 7,
        checks: [["both", "\\bboth\\b"], ["either or neither", "\\b(either|neither)\\b"], ["few / a few / little / a little", "\\b(a )?(few|little)\\b"], ["each or every", "\\b(each|every)\\b"], ["none of", "\\bnone of\\b"]],
        avoid: [["\"Neither\" with a double negative (neither ... not)", "\\bneither\\b[^.]*\\b(not|n't)\\b"], ["Not \"the life / the nature / the society\" for general ideas", "(^|[.!?]\\s+)The (life|nature|society|money|love) (is|are)\\b"]],
        model: "Last month I had to choose between two jobs, one in Cork and one in Galway. Both offered a similar salary. Neither of them included a company car. The Cork job had a few advantages: I already have friends there, and there's little traffic in my area. The Galway office was beautiful, but very few people in the team spoke to me during the interview. Each company gave me a week to decide. None of my friends live in Galway, so in the end I chose Cork."
      },
      test: [
        { t: "mc", q: "___ my phone nor my laptop is working.", o: ["Neither", "Either", "Both"], a: 0, tag: "quantifiers" },
        { t: "mc", q: "\"Tea or coffee?\" \"___ is fine, thanks.\"", o: ["Either", "Neither", "Both"], a: 0, tag: "quantifiers" },
        { t: "mc", q: "There's ___ milk left. Can you buy some? (not much)", o: ["little", "a few", "few"], a: 0, tag: "quantifiers" },
        { t: "mc", q: "I stayed in bed ___ day. I was so sick.", o: ["all", "every", "each"], a: 0, tag: "quantifiers" },
        { t: "mc", q: "Choose the correct sentence.", o: ["We crossed the Atlantic and climbed Carrauntoohil.", "We crossed Atlantic and climbed the Carrauntoohil.", "We crossed the Atlantic and climbed the Carrauntoohil."], a: 0, tag: "articles" },
        { t: "mc", q: "Her father is in ___ hospital. He had an operation.", o: ["—", "a", "an"], a: 0, tag: "articles", ex: "in hospital = as a patient (no article)." },
        { t: "fill", q: "___ of my parents are retired. (the two)", a: ["Both"], tag: "quantifiers" },
        { t: "fill", q: "___ student must bring a pen. (individually)", a: [["Each", "Every"]], tag: "quantifiers" },
        { t: "fill", q: "There's ___ point in arguing. (zero)", a: ["no"], tag: "quantifiers" },
        { t: "fix", q: "Neither of the options are good.", a: ["Neither of the options is good."], tag: "quantifiers" },
        { t: "fix", q: "The unemployment is a big problem in the region.", a: ["Unemployment is a big problem in the region."], tag: "articles" },
        { t: "order", w: ["None", "of", "my", "friends", "came", "to", "the", "party."], tag: "quantifiers" },
        { t: "lmc", say: "The house has two bathrooms, neither of which has a bath, but both have powerful showers.", q: "Do the bathrooms have baths?", o: ["No, neither has a bath.", "Yes, both have baths.", "Only one has a bath."], a: 0, tag: "listen" },
        { t: "lmc", say: "There were only a handful of people on the beach, which was perfect. We had the whole place to ourselves.", q: "How busy was the beach?", o: ["Very quiet", "Very crowded", "Closed"], a: 0, tag: "listen" },
        { t: "dict", say: "You can pay either by card or in cash.", tag: "listen" }
      ]
    }
);

window.COURSE_CONTENT.b2.lessons.push(
    /* ===================== B2.11 EMPHASIS: CLEFTS & INVERSION ===================== */
    {
      title: "Emphasis: cleft sentences and inversion",
      goal: "Put focus where you want it: \"What I need is a holiday\", \"It was Aoife who called\", \"Never have I seen such rain\", \"I do like it!\"",
      grammar:
        "<h2>Cleft sentences</h2>" +
        "<p>We split a sentence to highlight one part.</p><ul>" +
        "<li><b>What</b> + clause + <b>is/was</b>: <i><b>What I need is</b> a long holiday. <b>What annoys me is</b> the traffic.</i></li>" +
        "<li><b>All</b> (= the only thing): <i><b>All I want is</b> a quiet weekend.</i></li>" +
        "<li><b>The thing / The reason / The place</b>: <i><b>The reason why</b> I moved <b>was</b> my career. <b>The thing that</b> surprised me <b>was</b> the weather.</i></li>" +
        "<li><b>It is/was ... that/who</b>: <i><b>It was</b> Aoife <b>who</b> told me. <b>It was</b> in 2024 <b>that</b> we met. <b>It's</b> not the money <b>that</b> matters.</i></li>" +
        "<li>Action focus: <i><b>What we did was</b> (to) call the police.</i></li></ul>" +
        "<h2>Emphatic do / does / did</h2><p><i>I <b>do</b> like your new haircut! She <b>does</b> work hard. I <b>did</b> send the email, I promise.</i> (stress the auxiliary)</p>" +
        "<h2>Negative inversion (formal / dramatic)</h2><p>After a negative or limiting adverb at the start, use <b>question word order</b>:</p><ul>" +
        "<li><i><b>Never have I</b> seen so much rain.</i></li>" +
        "<li><i><b>Rarely do we</b> get a sunny day in March.</i></li>" +
        "<li><i><b>Not only did</b> he forget my birthday, <b>but</b> he also forgot our anniversary.</i></li>" +
        "<li><i><b>No sooner had</b> I arrived <b>than</b> it started to rain.</i> · <i><b>Hardly had</b> I sat down <b>when</b> the phone rang.</i></li>" +
        "<li><i><b>Under no circumstances should</b> you share your password.</i> · <i><b>Only then did</b> I understand.</i> · <i><b>Not until</b> I moved here <b>did I</b> appreciate the sun.</i></li></ul>",
      examples: [
        "What I miss most about Brazil is the food.",
        "It was my manager who suggested the course.",
        "All I need is a good night's sleep.",
        "I do appreciate your help.",
        "Never have I eaten so much in one day.",
        "Not only is the job well paid, but it's also close to home."
      ],
      pronunciation: "In cleft sentences, stress the highlighted part: “It was AOIFE who called.” With emphatic do: “I DO like it.” Inversions sound dramatic: slow down: “NEVer have I...”",
      phrases: [
        ["What I mean is...", "O que eu quero dizer é..."],
        ["The thing is, ...", "A questão é que..."],
        ["Little did I know...", "Mal sabia eu..."],
        ["It's not that..., it's that...", "Não é que..., é que..."]
      ],
      vocab: [
        ["emphasise", "enfatizar", "I want to emphasise this."],
        ["appreciate", "valorizar, agradecer", "I do appreciate it."],
        ["rarely", "raramente", "Rarely do I cook."],
        ["seldom", "raramente (formal)", "Seldom have I seen..."],
        ["under no circumstances", "em hipótese alguma", "Under no circumstances..."],
        ["no sooner ... than", "mal ... e já", "No sooner had I left than..."],
        ["hardly ... when", "mal ... quando", "Hardly had I sat down when..."],
        ["little did I know", "mal sabia eu", "Little did I know..."],
        ["breathtaking", "de tirar o fôlego", "a breathtaking view"],
        ["genuinely", "genuinamente", "I'm genuinely sorry."],
        ["crucial", "crucial", "What's crucial is..."],
        ["the bottom line", "o essencial", "The bottom line is..."]
      ],
      dialogue: {
        title: "One year in Ireland",
        lines: [
          ["Aoife", "So, it's been a year! What surprised you most?"],
          ["Luan", "What surprised me most was how friendly people are. Never have I been invited to so many houses!"],
          ["Aoife", "And what do you miss?"],
          ["Luan", "What I really miss is the sun. Rarely do we see it for a whole week here!"],
          ["Aoife", "Ha! But you do like the weather sometimes, don't you?"],
          ["Luan", "I do like the long summer evenings, I admit."],
          ["Aoife", "Who convinced you to come in the first place?"],
          ["Luan", "It was my old teacher who convinced me. Little did I know I'd end up loving it."]
        ],
        questions: [
          ["What surprised Luan most?", ["How friendly people are", "The food", "The prices"], 0],
          ["What does he really miss?", ["The sun", "His car", "His job"], 0],
          ["What does he like about the weather?", ["The long summer evenings", "The rain", "The cold mornings"], 0],
          ["Who convinced him to come?", ["His old teacher", "Aoife", "His boss"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "___ I need is a coffee.", o: ["What", "That", "Which"], a: 0, tag: "emphasis" },
        { t: "mc", q: "It was my sister ___ found the flat.", o: ["who", "what", "which"], a: 0, tag: "emphasis" },
        { t: "mc", q: "Never ___ such a beautiful sunset.", o: ["have I seen", "I have seen", "I saw"], a: 0, tag: "inversion" },
        { t: "mc", q: "Not only ___ late, but he also forgot the documents.", o: ["was he", "he was", "he"], a: 0, tag: "inversion" },
        { t: "mc", q: "No sooner had we sat down ___ the fire alarm went off.", o: ["than", "when", "that"], a: 0, tag: "inversion" },
        { t: "mc", q: "\"You don't like my cooking!\" \"I ___ like it! It's just very spicy.\"", o: ["do", "am", "did"], a: 0, tag: "emphasis" },
        { t: "fill", q: "___ I want is to sleep for a week. (only thing)", a: ["All"], tag: "emphasis" },
        { t: "fill", q: "Rarely ___ I go out on weeknights.", a: ["do"], tag: "inversion" },
        { t: "fill", q: "Under no circumstances ___ you open this door. (should)", a: ["should"], tag: "inversion" },
        { t: "fix", q: "Never I have felt so tired.", a: ["Never have I felt so tired."], tag: "inversion" },
        { t: "fix", q: "What I need it is more time.", a: ["What I need is more time."], tag: "emphasis" },
        { t: "order", w: ["It", "was", "in", "Cork", "that", "we", "met."], tag: "emphasis" },
        { t: "lmc", say: "What really annoys me about the bus isn't the delays. It's the fact that nobody tells you about them.", q: "What annoys the speaker most?", o: ["Nobody gives information about delays.", "The delays themselves", "The price"], a: 0, tag: "listen" },
        { t: "dict", say: "What I miss most is the food.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "What I miss most about Brazil is the food.",
          "It was my manager who suggested the course.",
          "All I need is a good night's sleep.",
          "I do appreciate your help.",
          "Never have I eaten so much in one day.",
          "Not only is it well paid, but it's also close to home."
        ],
        task: "Talk for 2 minutes about a big change in your life. Use at least three cleft sentences (What I..., It was... who/that, The reason why...), emphatic do, and two inversions (Never have I... / Not only...)."
      },
      writing: {
        prompt: "Write a short speech or post (7+ sentences) about something you're passionate about. Use What... is, It is/was... that/who, emphatic do/does/did, and at least two negative inversions.",
        min: 7,
        checks: [["What-cleft (What ... is/was)", "\\bwhat [^.]*\\b(is|was)\\b"], ["It is / It was ... that / who", "\\bit (is|was|'s) [^.]*\\b(that|who)\\b"], ["Inversion (Never have / Rarely do / Not only did / No sooner had...)", "\\b(never|rarely|seldom|not only|no sooner|hardly|little|only then|not until|under no circumstances)\\b,? (have|has|had|do|does|did|is|are|was|were|should|can|could|will|would) (I|you|we|they|he|she|it|the)\\b"], ["Emphatic do / does / did + verb", "\\b(I|we|you|they|he|she|it) (do|does|did) (like|love|appreciate|enjoy|want|need|miss|work|try|care|believe|think|know|hope|feel|make|help|get)\\b"]],
        avoid: [["No \"Never I have\" (missing inversion)", "\\b(never|rarely|seldom) (I|we|you|they) (have|do|did|had)\\b"]],
        model: "What I love most about football is the atmosphere in the stadium. Never have I felt anything like a full Maracanã on a Sunday. It was my grandfather who took me to my first match. Not only did he buy me a shirt, but he also taught me every chant. Rarely do I watch a game without thinking of him. I do enjoy the Irish league, but it isn't the same. The reason why I still play every week is that football makes me feel at home."
      },
      test: [
        { t: "mc", q: "___ surprised me was the price.", o: ["What", "It", "That"], a: 0, tag: "emphasis" },
        { t: "mc", q: "It's not the job ___ I hate, it's the commute.", o: ["that", "what", "who"], a: 0, tag: "emphasis" },
        { t: "mc", q: "Hardly had I closed my eyes ___ the baby started crying.", o: ["when", "than", "that"], a: 0, tag: "inversion" },
        { t: "mc", q: "Only then ___ the truth.", o: ["did I realise", "I realised", "I did realise"], a: 0, tag: "inversion" },
        { t: "mc", q: "Seldom ___ such a talented player.", o: ["have we seen", "we have seen", "we saw"], a: 0, tag: "inversion" },
        { t: "mc", q: "\"Did you lock the door?\" \"I ___ lock it! I'm sure.\"", o: ["did", "do", "was"], a: 0, tag: "emphasis" },
        { t: "fill", q: "The reason ___ I left was the salary.", a: [["why", "that"]], tag: "emphasis" },
        { t: "fill", q: "Not until I moved abroad ___ I appreciate my family.", a: ["did"], tag: "inversion" },
        { t: "fill", q: "What we did ___ call the landlord.", a: ["was"], tag: "emphasis" },
        { t: "fix", q: "Not only he forgot the tickets, but he also lost his passport.", a: ["Not only did he forget the tickets, but he also lost his passport.", "Not only did he forget the tickets, he also lost his passport."], tag: "inversion" },
        { t: "fix", q: "It was Luan which organised the party.", a: ["It was Luan who organised the party.", "It was Luan who organized the party.", "It was Luan that organised the party."], tag: "emphasis" },
        { t: "order", w: ["Little", "did", "I", "know", "what", "would", "happen."], tag: "inversion" },
        { t: "lmc", say: "No sooner had we paid for the tickets than they announced the concert was cancelled.", q: "When was the cancellation announced?", o: ["Right after they paid", "A week before", "During the concert"], a: 0, tag: "listen" },
        { t: "lmc", say: "It wasn't the interview that went badly. It was the test afterwards. All I could think about was the time.", q: "What went badly?", o: ["The test after the interview", "The interview", "The journey"], a: 0, tag: "listen" },
        { t: "dict", say: "Never have I seen so much rain.", tag: "listen" }
      ]
    },

    /* ===================== B2.12 WORK ENGLISH ===================== */
    {
      title: "Work English: collocations and phrasal verbs",
      goal: "Sound natural at work in Ireland: business collocations (meet a deadline, close a deal), essential phrasal verbs (follow up, take on, carry out) and meeting language.",
      grammar:
        "<h2>Collocations: words that go together</h2>" +
        '<div class="table-wrap"><table><tr><th>Verb</th><th>+ noun</th></tr>' +
        "<tr><td>make</td><td>a decision, a profit, a loss, an offer, progress, a complaint, an appointment, a mistake</td></tr>" +
        "<tr><td>do</td><td>business, research, overtime, a deal (with), your best, a favour</td></tr>" +
        "<tr><td>meet / miss</td><td>a deadline, a target, expectations</td></tr>" +
        "<tr><td>close / win / lose</td><td>a deal, a contract, a client</td></tr>" +
        "<tr><td>run / launch / hold</td><td>a business / a product / a meeting</td></tr>" +
        "<tr><td>raise / address / deal with</td><td>an issue, a concern</td></tr></table></div>" +
        "<h2>Work phrasal verbs</h2><ul>" +
        "<li><b>follow up (on)</b>: <i>I'll follow up with an email.</i> · <b>get back to</b> sb: <i>I'll get back to you by Friday.</i></li>" +
        "<li><b>take on</b> (staff / work): <i>We're taking on new staff.</i> · <b>lay off</b>: <i>They laid off 50 people.</i></li>" +
        "<li><b>carry out</b> (research, a survey) · <b>set up</b> (a company, a meeting) · <b>draw up</b> (a contract, a plan)</li>" +
        "<li><b>put off</b> = postpone · <b>call off</b> = cancel · <b>bring forward</b> = move earlier</li>" +
        "<li><b>run out of</b> (time, stock) · <b>come up with</b> (an idea) · <b>look into</b> (investigate) · <b>sort out</b> (solve)</li>" +
        "<li><b>step down</b> (resign) · <b>hand in</b> (your notice) · <b>fill in for</b> sb (replace temporarily)</li></ul>" +
        "<h2>Meeting language</h2><ul>" +
        "<li>Opening: <i>Shall we get started? The aim of today's meeting is to...</i></li>" +
        "<li>Interrupting: <i>Sorry to interrupt, but... · Can I just come in here?</i></li>" +
        "<li>Clarifying: <i>Just to clarify, are you saying...? · What exactly do you mean by...?</i></li>" +
        "<li>Closing: <i>Let's wrap up. To sum up... · The action points are...</i></li></ul>" +
        '<div class="tip">Separable phrasal verbs + pronoun: the pronoun goes in the middle: <i>put <b>it</b> off</i>, <i>sort <b>it</b> out</i> (not <s>put off it</s>). <i>look into it</i> and <i>deal with it</i> are not separable.</div>',
      examples: [
        "We need to meet the deadline, otherwise we'll lose the client.",
        "I'll follow up with an email after the call.",
        "The company is taking on twenty new staff this year.",
        "The meeting has been brought forward to Tuesday.",
        "Can you look into the problem and get back to me?",
        "We closed the deal after three months of negotiation."
      ],
      pronunciation: "Phrasal verbs: stress the particle: “I'll follow UP.” “They called it OFF.” “Let's sort it OUT.”",
      phrases: [
        ["Let's touch base next week.", "Vamos nos falar semana que vem."],
        ["Can we take this offline?", "Podemos falar disso depois, em particular?"],
        ["I'll keep you posted.", "Te mantenho informado."],
        ["Let's circle back to that.", "Vamos voltar a isso depois."]
      ],
      vocab: [
        ["meet a deadline", "cumprir um prazo", "We met the deadline."],
        ["close a deal", "fechar um negócio", "She closed the deal."],
        ["follow up", "dar seguimento", "I'll follow up tomorrow."],
        ["take on", "contratar, assumir", "We're taking on staff."],
        ["lay off", "demitir (por corte)", "50 workers were laid off."],
        ["put off", "adiar", "Let's put it off."],
        ["call off", "cancelar", "The strike was called off."],
        ["bring forward", "antecipar", "brought forward to Monday"],
        ["look into", "investigar, verificar", "I'll look into it."],
        ["come up with", "ter (uma ideia)", "She came up with a plan."],
        ["hand in your notice", "pedir demissão", "He handed in his notice."],
        ["action points", "próximos passos/tarefas", "Here are the action points."]
      ],
      dialogue: {
        title: "Weekly sales meeting",
        lines: [
          ["Manager", "Right, shall we get started? The aim today is to review the quarter."],
          ["Luan", "Good news first: we closed the deal with the hotel group. That's our biggest contract this year."],
          ["Manager", "Brilliant. Did we meet the sales target?"],
          ["Luan", "Almost. We missed it by five percent because the supplier ran out of stock in March."],
          ["Manager", "Can you look into other suppliers and get back to me by Friday?"],
          ["Luan", "Sure. Also, the client meeting next week has been brought forward to Monday."],
          ["Manager", "OK. Just to clarify, are you presenting or is Siobhán?"],
          ["Luan", "I'm filling in for her, she's on leave. I'll follow up with the slides today."]
        ],
        questions: [
          ["What was the good news?", ["They closed the deal with the hotel group.", "They hired new staff.", "They met the target easily."], 0],
          ["Why did they miss the target?", ["The supplier ran out of stock.", "A client cancelled.", "Luan was on leave."], 0],
          ["What does the manager ask Luan to do?", ["Look into other suppliers", "Call off the meeting", "Hire someone"], 0],
          ["Why is Luan presenting?", ["He's filling in for Siobhán.", "He asked to.", "The manager is sick."], 0]
        ]
      },
      practice: [
        { t: "mc", q: "We have to ___ a decision by Friday.", o: ["make", "do", "take off"], a: 0, tag: "work-eng" },
        { t: "mc", q: "If we don't ___ the deadline, we'll pay a penalty.", o: ["meet", "do", "make"], a: 0, tag: "work-eng" },
        { t: "mc", q: "The match was ___ because of the storm. (cancelled)", o: ["called off", "put on", "brought up"], a: 0, tag: "work-eng" },
        { t: "mc", q: "We've ___ coffee. Can someone buy more?", o: ["run out of", "run into", "run off"], a: 0, tag: "work-eng" },
        { t: "mc", q: "I'll ___ to you as soon as I have the figures.", o: ["get back", "get on", "get over"], a: 0, tag: "work-eng" },
        { t: "mc", q: "Sorry to ___, but can I add something?", o: ["interrupt", "interfere", "intervene in"], a: 0, tag: "work-eng" },
        { t: "fill", q: "She ___ up with a brilliant idea for the campaign.", a: ["came"], tag: "work-eng" },
        { t: "fill", q: "The company is taking ___ fifty new employees.", a: ["on"], tag: "work-eng" },
        { t: "fill", q: "Can you look ___ the complaint and sort it out?", a: ["into"], tag: "work-eng" },
        { t: "fix", q: "The meeting is tomorrow but we have to put off it.", a: ["The meeting is tomorrow but we have to put it off."], tag: "work-eng" },
        { t: "fix", q: "We did a big profit last year.", a: ["We made a big profit last year."], tag: "work-eng" },
        { t: "order", w: ["I'll", "follow", "up", "with", "an", "email."], tag: "work-eng" },
        { t: "lmc", say: "Because two people have handed in their notice, we'll need to take on at least three new sales reps before the summer.", q: "How many new reps do they need?", o: ["At least three", "Two", "Five"], a: 0, tag: "listen" },
        { t: "dict", say: "I'll get back to you by Friday.", a: ["I will get back to you by Friday."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "We need to meet the deadline.",
          "I'll follow up with an email after the call.",
          "The company is taking on new staff.",
          "The meeting has been brought forward to Tuesday.",
          "Can you look into it and get back to me?",
          "Sorry to interrupt, but can I just come in here?"
        ],
        task: "Run a 2-minute meeting on your own: open it, give an update with three collocations, use four work phrasal verbs, interrupt politely once, clarify once and close with action points."
      },
      writing: {
        prompt: "Write a follow-up email (7+ sentences) to your team after a meeting. Include what was decided, what was postponed or cancelled, and the action points with names and deadlines. Use at least four work collocations and four phrasal verbs.",
        min: 7,
        checks: [["Collocation: meet/miss a deadline or target", "\\b(meet|met|miss|missed|meeting) (the|a|our|this|that) (deadline|target)"], ["Collocation: make/close/win a decision, deal, profit...", "\\b(make|made|close|closed|win|won|lose|lost) (a|the|our|this|that) (decision|deal|profit|loss|contract|client|offer)\\b"], ["Phrasal verb (follow up / get back to / look into / sort out / come up with)", "\\b(follow(ed|ing)? up|get(ting)? back to|look(ed|ing)? into|sort(ed|ing)? (it |this |that )?out|came up with|come up with)\\b"], ["Phrasal verb (put off / call off / bring forward / take on / set up / run out of)", "\\b(put (it |this |that )?off|call(ed)? (it |this |that )?off|brought (it )?forward|bring (it )?forward|tak(e|ing) on|set(ting)? up|run(ning)? out of|ran out of)\\b"], ["Action point with a deadline (by + day/date)", "\\bby (monday|tuesday|wednesday|thursday|friday|the end|next|tomorrow|\\d)"]],
        avoid: [["Pronoun after a separable particle (put off it / call off it / sort out it)", "\\b(put|call|sort|bring|set|fill) (off|out|up|forward|in) (it|them)\\b"]],
        model: "Hi team, thanks for a productive meeting this morning. Good news: we closed the deal with the hotel group, and we met the deadline for the quarterly report. We made a decision to take on two new sales reps in January. The training session has been put off until next month. Luan will look into new suppliers and get back to everyone by Friday. Siobhán will set up a call with the client by next Wednesday. I'll follow up with the full minutes tomorrow. Best, Brian"
      },
      test: [
        { t: "mc", q: "Let's ___ business with them again next year.", o: ["do", "make", "close"], a: 0, tag: "work-eng" },
        { t: "mc", q: "We need to ___ this issue at the next meeting.", o: ["address", "make", "do"], a: 0, tag: "work-eng" },
        { t: "mc", q: "The launch has been ___ to next Monday. (moved earlier)", o: ["brought forward", "put off", "called off"], a: 0, tag: "work-eng" },
        { t: "mc", q: "The CEO ___ after the scandal. (resigned)", o: ["stepped down", "stepped up", "stepped in to"], a: 0, tag: "work-eng" },
        { t: "mc", q: "Who's ___ for Mary while she's on maternity leave?", o: ["filling in", "filling up", "filling out"], a: 0, tag: "work-eng" },
        { t: "mc", q: "\"Can we take this offline?\" means:", o: ["Let's discuss it later, privately.", "Let's turn off the internet.", "Let's cancel the project."], a: 0, tag: "work-eng" },
        { t: "fill", q: "They ___ off 200 workers when the factory closed.", a: ["laid"], tag: "work-eng" },
        { t: "fill", q: "Our lawyer will draw ___ the contract.", a: ["up"], tag: "work-eng" },
        { t: "fill", q: "I'll keep you ___. (te mantenho informado)", a: [["posted", "updated", "informed"]], tag: "work-eng" },
        { t: "fix", q: "There's a problem with the order. Can you sort out it?", a: ["There's a problem with the order. Can you sort it out?"], tag: "work-eng" },
        { t: "fix", q: "We made a lot of research before the launch.", a: ["We did a lot of research before the launch."], tag: "work-eng" },
        { t: "order", w: ["Shall", "we", "get", "started?"], tag: "work-eng" },
        { t: "lmc", say: "To sum up, Gary will draw up the budget, Niamh will set up the supplier calls, and we'll meet again on the fifteenth.", q: "What will Niamh do?", o: ["Set up the supplier calls", "Draw up the budget", "Lead the next meeting"], a: 0, tag: "listen" },
        { t: "lmc", say: "We've run out of time, so let's circle back to the marketing plan next week.", q: "What will happen to the marketing plan?", o: ["It will be discussed next week.", "It was approved.", "It was cancelled."], a: 0, tag: "listen" },
        { t: "dict", say: "We closed the deal after three months.", tag: "listen" }
      ]
    },

    /* ===================== B2.13 WRITING AT B2 ===================== */
    {
      title: "Writing at B2: essays, reports and reviews",
      goal: "Write the B2 text types (opinion essay, report, review, formal letter) with clear structure, formal linkers and a neutral, academic tone.",
      grammar:
        "<h2>Opinion essay (for and against)</h2><ol>" +
        "<li><b>Introduction</b>: present the topic. <i>It is often argued that... / Nowadays, more and more people...</i></li>" +
        "<li><b>Arguments for</b>: <i>Firstly, ... Furthermore, ... What is more, ...</i></li>" +
        "<li><b>Arguments against</b>: <i>On the other hand, ... However, ... Nevertheless, ...</i></li>" +
        "<li><b>Conclusion</b> with your opinion: <i>All things considered, ... In conclusion, I believe that...</i></li></ol>" +
        "<h2>Report</h2><p>Headings, neutral tone, often passive: <i>The aim of this report is to... · It was found that... · It is recommended that the company (should) invest...</i></p>" +
        "<h2>Review</h2><p>Hook the reader, describe, evaluate, recommend: <i>If you're looking for..., look no further. · The only drawback is... · I would thoroughly recommend it to...</i></p>" +
        "<h2>Formal linkers</h2>" +
        '<div class="table-wrap"><table><tr><th>Function</th><th>Linkers</th></tr>' +
        "<tr><td>Adding</td><td>furthermore, moreover, in addition, what is more</td></tr>" +
        "<tr><td>Contrast</td><td>however, nevertheless, nonetheless, whereas, while, on the other hand, despite / in spite of + -ing/noun</td></tr>" +
        "<tr><td>Cause / result</td><td>due to / owing to + noun, as a result, consequently, therefore, thus</td></tr>" +
        "<tr><td>Purpose</td><td>in order to, so as to, so that</td></tr>" +
        "<tr><td>Concluding</td><td>in conclusion, to sum up, all things considered, on balance</td></tr></table></div>" +
        '<div class="tip">Formal style: no contractions (<i>do not</i>, not <i>don\'t</i>), no phrasal verbs where a formal verb exists (<i>investigate</i> not <i>look into</i>; <i>tolerate</i> not <i>put up with</i>), avoid “I think” repeatedly: use <i>In my view / It seems to me that / I would argue that</i>.</div>',
      examples: [
        "It is often argued that remote work reduces productivity.",
        "Furthermore, public transport in the city is unreliable.",
        "Nevertheless, there are clear benefits to living in the suburbs.",
        "Owing to the high cost of housing, many young people live with their parents.",
        "It is recommended that the council invest in more cycle lanes.",
        "All things considered, I would argue that the advantages outweigh the disadvantages."
      ],
      pronunciation: "Read your essays aloud: formal linkers start a new idea, so pause after them: “However, | ...”. <b>Nevertheless</b> = “né-vâr-dhâ-LÉS”, <b>moreover</b> = “mór-ÔU-vâr”.",
      phrases: [
        ["It could be argued that...", "Pode-se argumentar que..."],
        ["On balance, ...", "Pesando tudo, ..."],
        ["The main drawback is...", "A principal desvantagem é..."],
        ["I would thoroughly recommend...", "Eu recomendo muito..."]
      ],
      vocab: [
        ["furthermore", "além disso", "Furthermore, it is cheap."],
        ["nevertheless", "no entanto", "Nevertheless, it works."],
        ["whereas", "enquanto (contraste)", "whereas Dublin is expensive"],
        ["owing to", "devido a", "owing to the weather"],
        ["consequently", "consequentemente", "Consequently, prices rose."],
        ["outweigh", "superar (em peso)", "The benefits outweigh the costs."],
        ["drawback", "desvantagem", "The main drawback is the price."],
        ["findings", "conclusões, resultados", "The findings show..."],
        ["recommend", "recomendar", "It is recommended that..."],
        ["thoroughly", "totalmente", "thoroughly enjoyable"],
        ["issue", "questão, problema", "a serious issue"],
        ["tackle", "enfrentar (um problema)", "tackle the housing crisis"]
      ],
      dialogue: {
        title: "Feedback on an essay",
        lines: [
          ["Teacher", "Your essay has good ideas, Luan, but the style is too informal."],
          ["Luan", "What do you mean exactly?"],
          ["Teacher", "You wrote 'don't' and 'can't'. In an essay, use the full forms. And instead of 'put up with', write 'tolerate'."],
          ["Luan", "OK. What about the structure?"],
          ["Teacher", "It's clear, but you started four sentences with 'But'. Try 'However' or 'Nevertheless'."],
          ["Luan", "And the conclusion?"],
          ["Teacher", "You need to state your opinion clearly. Something like 'All things considered, I would argue that...'"],
          ["Luan", "Got it. I'll rewrite it and hand it in by Thursday."]
        ],
        questions: [
          ["What's the main problem with Luan's essay?", ["It's too informal.", "It's too short.", "It has no ideas."], 0],
          ["What should he write instead of 'put up with'?", ["tolerate", "accept with", "deal"], 0],
          ["What should replace 'But' at the start of sentences?", ["However or Nevertheless", "And or So", "Because"], 0],
          ["When will he hand it in?", ["By Thursday", "Tomorrow", "Next week"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "The city is beautiful. ___, it is very expensive.", o: ["However", "Despite", "Although"], a: 0, tag: "b2-writing" },
        { t: "mc", q: "___ the bad weather, the festival was a success.", o: ["Despite", "However", "Although"], a: 0, tag: "b2-writing" },
        { t: "mc", q: "The flight was delayed ___ a technical problem.", o: ["owing to", "because", "so that"], a: 0, tag: "b2-writing" },
        { t: "mc", q: "Dublin is crowded, ___ Cork is more relaxed.", o: ["whereas", "moreover", "therefore"], a: 0, tag: "b2-writing" },
        { t: "mc", q: "Which is more formal?", o: ["The council should investigate the problem.", "The council should look into the problem.", "The council's gotta check the problem."], a: 0, tag: "b2-writing" },
        { t: "mc", q: "In a report: \"It is recommended that the company ___ more staff.\"", o: ["hire", "hires will", "to hire"], a: 0, tag: "b2-writing", ex: "After <b>recommend that</b>, use the base form (or should + base)." },
        { t: "fill", q: "Rents are rising. ___, many people are leaving the city. (as a result)", a: [["Consequently", "Therefore", "Thus"]], tag: "b2-writing" },
        { t: "fill", q: "In ___ to that, the area has excellent schools. (adding)", a: ["addition"], tag: "b2-writing" },
        { t: "fill", q: "All things ___, I believe it is a good idea.", a: ["considered"], tag: "b2-writing" },
        { t: "fix", q: "Despite it was raining, we went out.", a: ["Despite the rain, we went out.", "Although it was raining, we went out.", "Despite it raining, we went out.", "In spite of the rain, we went out."], tag: "b2-writing" },
        { t: "fix", q: "Due to it was late, the meeting ended.", a: ["Due to the late hour, the meeting ended.", "Because it was late, the meeting ended.", "As it was late, the meeting ended."], tag: "b2-writing" },
        { t: "order", w: ["The", "advantages", "clearly", "outweigh", "the", "disadvantages."], tag: "b2-writing" },
        { t: "lmc", say: "The aim of this report is to evaluate the new canteen. It was found that most staff were satisfied; however, prices were considered too high.", q: "What did staff complain about?", o: ["Prices", "The food quality", "The opening hours"], a: 0, tag: "listen" },
        { t: "dict", say: "Nevertheless, there are clear benefits.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "It is often argued that remote work reduces productivity.",
          "Furthermore, public transport is unreliable.",
          "Nevertheless, there are clear benefits.",
          "Owing to the high cost of housing, many people share.",
          "It is recommended that the council invest in cycle lanes.",
          "All things considered, the advantages outweigh the disadvantages."
        ],
        task: "Give a 2-minute formal opinion: \"Is it better to live in a big city or a small town?\" Introduction, two arguments for, two against, conclusion with your opinion. Use formal linkers only (no 'but', 'and also', 'I think' more than once)."
      },
      writing: {
        prompt: "Write an opinion essay (8+ sentences): \"Working from home is better than working in an office.\" Discuss both sides and give your opinion. Formal style: no contractions, formal linkers.",
        min: 8,
        checks: [["Adding linker (furthermore / moreover / in addition / what is more)", "\\b(furthermore|moreover|in addition|what is more)\\b"], ["Contrast linker (however / nevertheless / on the other hand / whereas)", "\\b(however|nevertheless|nonetheless|on the other hand|whereas)\\b"], ["Cause/result (owing to / due to / consequently / therefore / as a result)", "\\b(owing to|due to|consequently|therefore|as a result|thus)\\b"], ["Conclusion (in conclusion / all things considered / on balance / to sum up)", "\\b(in conclusion|all things considered|on balance|to sum up|to conclude)\\b"], ["Impersonal opening (It is argued / It could be argued / It is often said...)", "\\bit (is|could be|can be|has been) (often |widely |commonly )?(argued|said|claimed|believed|thought)\\b"]],
        avoid: [["No contractions in a formal essay", "\\b\\w+'(t|re|ll|ve|d|m)\\b|\\b(it|that|there|what|he|she)'s\\b"], ["Don't start sentences with But / And", "(^|[.!?]\\s+)(But|And) "]],
        model: "It is often argued that working from home is better than working in an office. Firstly, employees save a great deal of time and money on commuting. Furthermore, many people find that they can concentrate better in a quiet environment. On the other hand, working from home can be lonely. Moreover, it is harder to build relationships with colleagues and learn from them. Owing to these difficulties, many companies now prefer a hybrid model. In my view, this combination offers the best of both worlds. All things considered, I would argue that flexibility is more important than the location itself."
      },
      test: [
        { t: "mc", q: "___ it was expensive, the course was worth it.", o: ["Although", "Despite", "However"], a: 0, tag: "b2-writing" },
        { t: "mc", q: "The project failed ___ lack of funding.", o: ["due to", "because", "therefore"], a: 0, tag: "b2-writing" },
        { t: "mc", q: "Which sentence is appropriate for an essay?", o: ["It could be argued that tourism damages the environment.", "Tourism's kinda bad for nature, I reckon.", "Tourism totally ruins stuff."], a: 0, tag: "b2-writing" },
        { t: "mc", q: "\"Moreover\" is used to:", o: ["add an argument", "show contrast", "conclude"], a: 0, tag: "b2-writing" },
        { t: "mc", q: "The main ___ of the hotel is the noise from the street.", o: ["drawback", "outweigh", "finding"], a: 0, tag: "b2-writing" },
        { t: "mc", q: "In a review, which sentence recommends something?", o: ["I would thoroughly recommend it to anyone visiting Cork.", "The aim of this report is to evaluate it.", "Owing to the rain, it closed."], a: 0, tag: "b2-writing" },
        { t: "fill", q: "Prices are high; ___, the quality is excellent. (no entanto)", a: [["nevertheless", "however", "nonetheless"]], tag: "b2-writing" },
        { t: "fill", q: "We left early so ___ to avoid the traffic.", a: ["as"], tag: "b2-writing" },
        { t: "fill", q: "In my ___, the government should act now.", a: [["view", "opinion"]], tag: "b2-writing" },
        { t: "fix", q: "In spite of it was cold, we swam.", a: ["In spite of the cold, we swam.", "Although it was cold, we swam.", "Despite the cold, we swam.", "In spite of it being cold, we swam."], tag: "b2-writing" },
        { t: "fix", q: "The government should look into the problem. (formal verb)", a: ["The government should investigate the problem.", "The government should examine the problem."], tag: "b2-writing" },
        { t: "order", w: ["It", "is", "recommended", "that", "staff", "work", "from", "home."], tag: "b2-writing" },
        { t: "lmc", say: "Overall, the restaurant is a hidden gem. The service is a little slow; nevertheless, the food more than makes up for it.", q: "What is the reviewer's overall opinion?", o: ["Positive", "Negative", "Neutral"], a: 0, tag: "listen" },
        { t: "lmc", say: "Owing to a fall in visitor numbers, the museum will reduce its opening hours. Consequently, it will be closed on Mondays.", q: "Why will the museum close on Mondays?", o: ["Fewer people are visiting.", "Repairs are needed.", "Staff are on strike."], a: 0, tag: "listen" },
        { t: "dict", say: "All things considered, it was a success.", tag: "listen" }
      ]
    },

    /* ===================== B2.14 DISCUSSION & NEGOTIATION ===================== */
    {
      title: "Discussion and negotiation: agreeing, persuading, compromising",
      goal: "Take part in real discussions and negotiations: give opinions with nuance, agree and disagree diplomatically, persuade, make conditional offers and reach a compromise.",
      grammar:
        "<h2>Opinions with nuance</h2><ul>" +
        "<li>Strong: <i>I'm convinced that... · There's no doubt that...</i></li>" +
        "<li>Softer: <i>I tend to think that... · It seems to me that... · As far as I'm concerned, ...</i></li>" +
        "<li>Hedging (very common in Ireland/UK): <i>It might be worth... · I'd say... · Perhaps we could...</i></li></ul>" +
        "<h2>Agreeing and disagreeing diplomatically</h2>" +
        '<div class="table-wrap"><table><tr><th>Agree</th><th>Partly agree</th><th>Disagree (politely)</th></tr>' +
        "<tr><td><i>Absolutely. · I couldn't agree more. · That's a fair point.</i></td><td><i>I see what you mean, but... · Up to a point. · That's true to some extent, however...</i></td><td><i>I'm not sure I agree. · I see it differently. · With respect, I don't think that's quite right.</i></td></tr></table></div>" +
        "<h2>Negotiating</h2><ul>" +
        "<li>Conditional offers: <i><b>If</b> you order 500 units, we<b>'ll</b> give you a 10% discount. · We could offer free delivery <b>provided that</b> you pay upfront.</i></li>" +
        "<li>Tentative proposals (past/would = softer): <i>I <b>was wondering if</b> we could... · <b>Would</b> you <b>be willing to</b>...? · <b>How would you feel about</b>...?</i></li>" +
        "<li>Refusing softly: <i>I'm afraid that's not something we can do. · That would be difficult for us.</i></li>" +
        "<li>Compromise: <i>Let's meet halfway. · What if we split the difference? · Could we agree on...?</i></li>" +
        "<li>Closing: <i>So, to confirm, we've agreed that... · It's a deal.</i></li></ul>" +
        '<div class="tip">Irish/British people often say “That\'s interesting...” or “I hear what you\'re saying” when they actually disagree. Listen for the “but” that follows!</div>',
      examples: [
        "As far as I'm concerned, the price is too high.",
        "I see what you mean, but have you considered the cost?",
        "I was wondering if we could extend the deadline.",
        "If you sign a two-year contract, we'll include the installation.",
        "I'm afraid that's not something we can do.",
        "Let's meet halfway: 15% now and 15% in March."
      ],
      pronunciation: "Diplomatic English is about tone: rise gently and soften with “I'm afraid...”, “Perhaps...”. Say “I was WONdering if...” slowly and warmly, not quickly.",
      phrases: [
        ["That's a fair point.", "É um ponto válido."],
        ["Let's meet halfway.", "Vamos chegar a um meio-termo."],
        ["What's your bottom line?", "Qual é o seu limite?"],
        ["It's a deal.", "Fechado."]
      ],
      vocab: [
        ["compromise", "acordo, meio-termo", "reach a compromise"],
        ["concession", "concessão", "make a concession"],
        ["upfront", "adiantado", "pay upfront"],
        ["discount", "desconto", "a 10% discount"],
        ["terms", "condições", "payment terms"],
        ["counter-offer", "contraproposta", "make a counter-offer"],
        ["persuade", "persuadir", "She persuaded the client."],
        ["willing", "disposto", "Would you be willing to...?"],
        ["split the difference", "dividir a diferença", "Let's split the difference."],
        ["deal-breaker", "condição inegociável", "That's a deal-breaker."],
        ["win-win", "bom para os dois lados", "a win-win solution"],
        ["bargain", "pechinchar / pechincha", "It was a bargain."]
      ],
      dialogue: {
        title: "Negotiating with a client",
        lines: [
          ["Client", "Your price is about 20% higher than your competitor's."],
          ["Luan", "I see what you mean, but our service includes installation and two years of support."],
          ["Client", "That's a fair point. Still, would you be willing to reduce the price?"],
          ["Luan", "If you sign a three-year contract, we could offer a 10% discount."],
          ["Client", "Three years is a bit long for us. How would you feel about two years and 10%?"],
          ["Luan", "I'm afraid that would be difficult. What if we met halfway: two years and 7%?"],
          ["Client", "Provided that the installation is done by March, we have a deal."],
          ["Luan", "It's a deal. So, to confirm: two years, 7% off, installation by March."]
        ],
        questions: [
          ["Why does Luan say the price is higher?", ["It includes installation and two years of support.", "The materials are better.", "His costs are higher."], 0],
          ["What did Luan offer first?", ["10% for a three-year contract", "7% for two years", "Free installation"], 0],
          ["What compromise did they reach?", ["Two years and 7% off", "Three years and 10% off", "One year and no discount"], 0],
          ["What was the client's condition?", ["Installation done by March", "Payment upfront", "Free support for life"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "Which is the most diplomatic way to disagree?", o: ["I see it a little differently.", "You're wrong.", "That's stupid."], a: 0, tag: "discussion" },
        { t: "mc", q: "\"I couldn't agree more\" means:", o: ["I totally agree.", "I can't agree.", "I partly agree."], a: 0, tag: "discussion" },
        { t: "mc", q: "I ___ if we could talk about the payment terms.", o: ["was wondering", "wonder will", "am wondered"], a: 0, tag: "negotiation" },
        { t: "mc", q: "If you pay upfront, we ___ you a discount.", o: ["'ll give", "gave", "would have given"], a: 0, tag: "negotiation" },
        { t: "mc", q: "Neither of us wants to lose. Let's meet ___.", o: ["halfway", "half", "in the half"], a: 0, tag: "negotiation" },
        { t: "mc", q: "\"That's true to some extent\" means:", o: ["I partly agree.", "I completely agree.", "I don't understand."], a: 0, tag: "discussion" },
        { t: "fill", q: "As far as I'm ___, the plan is too risky.", a: ["concerned"], tag: "discussion" },
        { t: "fill", q: "Would you be ___ to lower the price? (disposto)", a: [["willing", "able"]], tag: "negotiation" },
        { t: "fill", q: "I'm ___ that's not something we can offer. (polite refusal)", a: ["afraid"], tag: "negotiation" },
        { t: "fix", q: "I am agree with you.", a: ["I agree with you."], tag: "discussion" },
        { t: "fix", q: "If you will order more, we give a discount.", a: ["If you order more, we'll give a discount.", "If you order more, we will give a discount.", "If you order more, we'll give you a discount.", "If you order more, we will give you a discount."], tag: "negotiation" },
        { t: "order", w: ["How", "would", "you", "feel", "about", "a", "longer", "contract?"], tag: "negotiation" },
        { t: "lmc", say: "I hear what you're saying, and that's an interesting idea, but I'm not sure our budget would allow it this year.", q: "What does the speaker really mean?", o: ["Probably no", "Yes, definitely", "Maybe next week"], a: 0, tag: "listen" },
        { t: "dict", say: "Let's meet halfway.", a: ["Let us meet halfway."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "As far as I'm concerned, the price is too high.",
          "I see what you mean, but have you considered the cost?",
          "I was wondering if we could extend the deadline.",
          "If you sign today, we'll include the installation.",
          "I'm afraid that's not something we can do.",
          "Let's meet halfway."
        ],
        task: "Role-play (2–3 minutes, play both sides): negotiate the rent with a landlord in Cork. Disagree politely twice, make two conditional offers, refuse one offer softly, reach a compromise and confirm the deal."
      },
      writing: {
        prompt: "Write a negotiation email (7+ sentences) to a supplier, landlord or employer. Acknowledge their position, make a tentative request, a conditional offer, and propose a compromise.",
        min: 7,
        checks: [["Acknowledge their view (I understand / I see / That's a fair point / I appreciate)", "\\b(I understand|I see what you mean|I see your point|that's a fair point|that is a fair point|I appreciate|I take your point)\\b"], ["Tentative request (I was wondering if / Would you be willing to / How would you feel about)", "\\b(I was wondering if|I wondered if|would you be willing to|how would you feel about|would it be possible to)\\b"], ["Conditional offer (If you..., we/I'll/could / provided that)", "\\b(if you \\w+[^.]*\\b(we|I)('ll| will| could| would)|provided (that )?you|as long as you)\\b"], ["Compromise (meet halfway / split the difference / compromise / middle ground)", "\\b(halfway|split the difference|compromise|middle ground|meet in the middle)\\b"]],
        avoid: [["Not \"I am agree\"", "\\bI('m| am) agree\\b"], ["No will after if", "\\bif you will\\b"]],
        model: "Dear Mr Murphy, thank you for your email about the rent increase. I understand that your costs have gone up this year. However, a 15% increase would be very difficult for us. I was wondering if we could discuss a smaller increase. If you keep the rent at the current level until June, we will sign a new two-year lease. Alternatively, I would suggest that we meet halfway with a 7% increase. Would it be possible to talk on the phone this week? Kind regards, Luan Chianelli"
      },
      test: [
        { t: "mc", q: "Which sentence partly agrees?", o: ["Up to a point, yes.", "Absolutely!", "No way."], a: 0, tag: "discussion" },
        { t: "mc", q: "Which sentence is a softer opinion?", o: ["I tend to think it's a good idea.", "It's obviously a good idea.", "Everyone knows it's a good idea."], a: 0, tag: "discussion" },
        { t: "mc", q: "\"What's your bottom line?\" asks for:", o: ["the minimum/maximum you'll accept", "your total bill", "your last name"], a: 0, tag: "negotiation" },
        { t: "mc", q: "We could offer free delivery ___ you order before Friday.", o: ["provided that", "unless", "despite"], a: 0, tag: "negotiation" },
        { t: "mc", q: "\"That's a deal-breaker\" means:", o: ["We can't agree if that's included.", "The deal is closed.", "It's a good offer."], a: 0, tag: "negotiation" },
        { t: "mc", q: "Most polite request:", o: ["Would it be possible to extend the deadline?", "Extend the deadline.", "You must extend the deadline."], a: 0, tag: "negotiation" },
        { t: "fill", q: "That's a ___ point. I hadn't thought of that.", a: [["fair", "good", "valid"]], tag: "discussion" },
        { t: "fill", q: "With ___, I don't think that's quite right.", a: ["respect"], tag: "discussion" },
        { t: "fill", q: "What if we ___ the difference? (dividir)", a: ["split"], tag: "negotiation" },
        { t: "fix", q: "I was wondering if we can meet tomorrow.", a: ["I was wondering if we could meet tomorrow."], tag: "negotiation" },
        { t: "fix", q: "If you will pay upfront, we will reduce the price.", a: ["If you pay upfront, we will reduce the price.", "If you pay upfront, we'll reduce the price."], tag: "negotiation" },
        { t: "order", w: ["I", "see", "what", "you", "mean,", "but", "it's", "too", "expensive."], tag: "discussion" },
        { t: "lmc", say: "We can't go below nine hundred a month, I'm afraid. But if you sign for two years, we'll paint the flat and replace the sofa.", q: "What does the landlord offer for a two-year lease?", o: ["Painting the flat and a new sofa", "Lower rent", "Free electricity"], a: 0, tag: "listen" },
        { t: "lmc", say: "Absolutely, I couldn't agree more. The only thing I'd add is that we need to check the budget first.", q: "Does the speaker agree?", o: ["Yes, with one small addition", "No, not at all", "Only partly"], a: 0, tag: "listen" },
        { t: "dict", say: "I was wondering if we could extend the deadline.", tag: "listen" }
      ]
    },

    /* ===================== B2.15 FINAL B2 REVIEW ===================== */
    {
      title: "Final B2 review",
      goal: "Bring the whole B2 level together: future forms, mixed conditionals, advanced passive, past modals, relative and participle clauses, reporting verbs, wishes, verb patterns, quantifiers, emphasis and formal writing. Practise like the real B2 exam.",
      grammar:
        "<h2>B2 checklist</h2>" +
        '<div class="table-wrap"><table><tr><th>Topic</th><th>Key example</th></tr>' +
        "<tr><td>Future continuous / perfect</td><td><i>This time next year I'll be working in Cork. By June I'll have finished.</i></td></tr>" +
        "<tr><td>would / used to / past perfect continuous</td><td><i>We'd go surfing every Saturday. I'd been working there for years.</i></td></tr>" +
        "<tr><td>Mixed conditionals, alternatives to if</td><td><i>If I'd studied more, I'd be fluent now. Take it in case it rains.</i></td></tr>" +
        "<tr><td>Advanced passive, causative</td><td><i>He is said to be rich. I had my car serviced.</i></td></tr>" +
        "<tr><td>Past modals</td><td><i>I needn't have worried. We managed to get tickets. You could have told me!</i></td></tr>" +
        "<tr><td>Relative / participle clauses</td><td><i>Three friends, all of whom live here... Having finished, I left.</i></td></tr>" +
        "<tr><td>Reporting verbs</td><td><i>She suggested going. He denied taking it. They warned us not to go.</i></td></tr>" +
        "<tr><td>wish, would rather, it's time</td><td><i>I wish you would stop. I'd rather you didn't. It's time we left.</i></td></tr>" +
        "<tr><td>Verb patterns</td><td><i>I remember meeting her. Remember to call. I stopped to rest.</i></td></tr>" +
        "<tr><td>Quantifiers, articles</td><td><i>Neither option is good. Few people came. Life is short.</i></td></tr>" +
        "<tr><td>Emphasis, inversion</td><td><i>What I need is a break. Never have I seen such rain.</i></td></tr>" +
        "<tr><td>Formal writing, negotiation</td><td><i>Nevertheless, ... Owing to... I was wondering if we could...</i></td></tr></table></div>" +
        '<div class="tip">B2 exam tip: in writing, examiners look for <b>range</b> (different structures), <b>accuracy</b>, <b>organisation</b> (paragraphs, linkers) and <b>register</b> (formal vs informal). Plan for 3 minutes before you write.</div>',
      examples: [
        "By the time I arrive, you'll have finished dinner.",
        "If I hadn't come to Ireland, I wouldn't be speaking English now.",
        "The bridge is believed to have been built in 1800.",
        "Having worked in sales for years, I'm good with people.",
        "What I like most about Cork is the people.",
        "I regret not starting earlier, but it's never too late."
      ],
      pronunciation: "At B2, focus on <b>connected speech</b> and <b>sentence stress</b>: contractions (I'd've, should've), linking (“Having_arrived”), and stressing the new information in each sentence.",
      phrases: [
        ["It's never too late.", "Nunca é tarde."],
        ["I've come a long way.", "Evoluí muito."],
        ["Practice makes perfect.", "A prática leva à perfeição."],
        ["Onwards and upwards!", "Sempre em frente!"]
      ],
      vocab: [
        ["range", "variedade", "a wide range of structures"],
        ["accuracy", "precisão", "grammar accuracy"],
        ["fluency", "fluência", "work on your fluency"],
        ["register", "registro (formal/informal)", "the right register"],
        ["coherent", "coerente", "a coherent essay"],
        ["paraphrase", "parafrasear", "paraphrase the question"],
        ["proofread", "revisar (texto)", "Always proofread your essay."],
        ["self-confidence", "autoconfiança", "My self-confidence grew."],
        ["milestone", "marco", "B2 is a big milestone."],
        ["commitment", "dedicação, compromisso", "It takes commitment."],
        ["breakthrough", "avanço decisivo", "I had a breakthrough."],
        ["proficient", "proficiente", "a proficient speaker"]
      ],
      dialogue: {
        title: "Looking back, looking forward",
        lines: [
          ["Aoife", "So, you've nearly finished B2! How do you feel?"],
          ["Luan", "Honestly, I needn't have worried so much at the start. If I'd known how much I'd enjoy it, I'd have started years ago."],
          ["Aoife", "What helped you most?"],
          ["Luan", "What really helped was talking to people every day. Never have I made so many mistakes, and never have I learned so fast!"],
          ["Aoife", "And what's next?"],
          ["Luan", "By this time next year, I'll have taken the C1 exam, hopefully. I'd rather aim high."],
          ["Aoife", "Any advice for other students?"],
          ["Luan", "Stop worrying about mistakes and try speaking every day. It's not perfection that matters, it's progress."]
        ],
        questions: [
          ["What does Luan say about worrying at the start?", ["He needn't have worried so much.", "He should have worried more.", "He never worried."], 0],
          ["What helped him most?", ["Talking to people every day", "Watching films", "Grammar books"], 0],
          ["What does he hope to have done by this time next year?", ["Taken the C1 exam", "Moved to Dublin", "Finished B1"], 0],
          ["What's his advice?", ["Stop worrying about mistakes and speak every day.", "Study grammar for hours.", "Only speak when you're sure."], 0]
        ]
      },
      practice: [
        { t: "mc", q: "By the end of the month, I ___ here for a year.", o: ["'ll have been working", "'ll be work", "work"], a: 0, tag: "review-b2" },
        { t: "mc", q: "If I had saved money, I ___ in debt now.", o: ["wouldn't be", "wouldn't have been", "won't be"], a: 0, tag: "review-b2" },
        { t: "mc", q: "The painting is thought ___ in the 17th century.", o: ["to have been painted", "to paint", "being painted"], a: 0, tag: "review-b2" },
        { t: "mc", q: "She suggested ___ a meeting.", o: ["having", "to have", "me to have"], a: 0, tag: "review-b2" },
        { t: "mc", q: "I'd rather you ___ smoke in the car.", o: ["didn't", "don't", "won't"], a: 0, tag: "review-b2" },
        { t: "mc", q: "Not only ___ the exam, but she got the top mark.", o: ["did she pass", "she passed", "passed she"], a: 0, tag: "review-b2" },
        { t: "fill", q: "We ___ to find a parking space, after 20 minutes. (manage)", a: ["managed"], tag: "review-b2" },
        { t: "fill", q: "I have two brothers, neither of ___ lives in Brazil.", a: ["whom"], tag: "review-b2" },
        { t: "fill", q: "I'll never forget ___ the sea for the first time. (see)", a: ["seeing"], tag: "review-b2" },
        { t: "fix", q: "When I was young I would have a bike and I use to ride it every day.", a: ["When I was young I had a bike and I used to ride it every day.", "When I was young I used to have a bike and I would ride it every day.", "When I was young I had a bike and I would ride it every day.", "When I was young I used to have a bike and I used to ride it every day."], tag: "review-b2" },
        { t: "fix", q: "He denied to steal the money, but he admitted to be there.", a: ["He denied stealing the money, but he admitted being there.", "He denied stealing the money, but he admitted to being there."], tag: "review-b2" },
        { t: "order", w: ["What", "I", "need", "is", "a", "long", "holiday."], tag: "review-b2" },
        { t: "lmc", say: "Had I known the road would be closed, I'd have taken the train. As it was, I needn't have left so early, because the meeting was postponed anyway.", q: "Why needn't he have left early?", o: ["The meeting was postponed.", "The road was open.", "He took the train."], a: 0, tag: "listen" },
        { t: "dict", say: "Having worked in sales for years, I'm good with people.", a: ["Having worked in sales for years, I am good with people."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "By the time I arrive, you'll have finished dinner.",
          "If I hadn't come to Ireland, I wouldn't be speaking English now.",
          "The bridge is believed to have been built in 1800.",
          "Having worked in sales for years, I'm good with people.",
          "What I like most about Cork is the people.",
          "I regret not starting earlier."
        ],
        task: "B2 speaking exam simulation (4 minutes): 1) talk about your English journey: how your life would be different now without English; 2) compare two ways of learning (classes vs living abroad) with both/neither/whereas; 3) give your opinion and defend it politely against an imaginary partner."
      },
      writing: {
        prompt: "Write a formal article (8+ sentences) for a website for students: \"What I wish I had known before moving abroad\". Use at least six different B2 structures: wish + past perfect, a mixed conditional, a past modal, a participle clause, a cleft sentence and a formal linker.",
        min: 8,
        checks: [["wish / if only + past perfect", "\\b(wish|if only) (I|we|you|they)('d| had| hadn't) \\w+"], ["Mixed or third conditional (if + had...)", "\\bif (I|you|we|they|he|she)('d| had| hadn't) \\w+"], ["Past modal (needn't / could / should / would have + participle)", "\\b(needn't|could|should|would|might|couldn't|shouldn't|wouldn't) have \\w+"], ["Participle clause (Having... , / -ing... ,)", "(^|[.!?]\\s+)(Having \\w+|Not \\w+ing|\\w+ing)\\b[^.]*,"], ["Cleft sentence (What ... is / It was ... that)", "\\bwhat [^.]*\\b(is|was)\\b|\\bit (is|was) [^.]*\\b(that|who)\\b"], ["Formal linker", "\\b(furthermore|moreover|nevertheless|however|consequently|therefore|owing to|in addition|all things considered|in conclusion)\\b"]],
        avoid: [["No would in the if-clause", "\\bif (I|you|we|they|he|she) would\\b"], ["Write have, not of", "\\b(could|should|would|needn't|might) of\\b"]],
        model: "Moving abroad is one of the most exciting decisions anyone can make. However, there are several things I wish I had known before I left Brazil. Firstly, I wish I had studied more English at home. If I had practised speaking earlier, I would be much more confident now. Secondly, I needn't have brought so many clothes, since everything can be bought here. Having lived in Cork for a year, I now know that the most important thing is your network. What really makes a difference is talking to locals every day. In conclusion, prepare well, but be ready to learn as you go."
      },
      test: [
        { t: "mc", q: "This time tomorrow, I ___ to Lisbon.", o: ["'ll be flying", "'ll have flown", "fly"], a: 0, tag: "review-b2" },
        { t: "mc", q: "Her eyes were red. She ___.", o: ["had been crying", "would cry", "has cried"], a: 0, tag: "review-b2" },
        { t: "mc", q: "If he were more organised, he ___ the flight yesterday.", o: ["wouldn't have missed", "wouldn't miss", "didn't miss"], a: 0, tag: "review-b2" },
        { t: "mc", q: "I'm going to ___ my teeth whitened.", o: ["have", "make", "do"], a: 0, tag: "review-b2" },
        { t: "mc", q: "The fire was huge, but everyone ___ escape.", o: ["was able to", "could", "can"], a: 0, tag: "review-b2" },
        { t: "mc", q: "I'd been working all day, ___ is why I fell asleep.", o: ["which", "that", "what"], a: 0, tag: "review-b2" },
        { t: "fill", q: "It's high time you ___ a decision. (make)", a: ["made"], tag: "review-b2" },
        { t: "fill", q: "Rarely ___ we see snow in Cork.", a: ["do"], tag: "review-b2" },
        { t: "fill", q: "___ the heavy traffic, we arrived on time. (apesar de)", a: ["Despite"], tag: "review-b2" },
        { t: "fix", q: "Neither of my parents speak English, but both of them wants to learn.", a: ["Neither of my parents speaks English, but both of them want to learn."], tag: "review-b2" },
        { t: "fix", q: "My manager suggested me to take a course, so I stopped to work on Fridays.", a: ["My manager suggested taking a course, so I stopped working on Fridays.", "My manager suggested that I take a course, so I stopped working on Fridays.", "My manager suggested I take a course, so I stopped working on Fridays."], tag: "review-b2" },
        { t: "order", w: ["It", "was", "my", "teacher", "who", "encouraged", "me", "to", "apply."], tag: "review-b2" },
        { t: "lmc", say: "The new library, which is expected to open in May, is said to be the largest in Munster. It will have been under construction for three years by then.", q: "How long will the library have been under construction?", o: ["Three years", "One year", "Five years"], a: 0, tag: "listen" },
        { t: "lmc", say: "I was wondering if you'd be willing to work this Saturday. If you do, you can take Monday off instead.", q: "What is the offer?", o: ["Work Saturday, take Monday off", "Work Saturday for extra pay", "Take Saturday off"], a: 0, tag: "listen" },
        { t: "dict", say: "If I'd known, I would have helped you.", a: ["If I had known, I would have helped you.", "If I'd known, I'd have helped you."], tag: "listen" }
      ]
    }
);

window.COURSE_CONTENT.b2.exam = {
  intro: "Final B2 exam: everything from the level — future continuous and perfect, past habits, mixed conditionals, advanced passive and causative, past modals, relative and participle clauses, reporting verbs, wishes and preferences, verb patterns, quantifiers and articles, emphasis and inversion, work English, formal writing and negotiation. Pass it and you are an upper-intermediate (B2) English user, ready to work and study in English!",
  speaking: [
    "Interview (5 minutes): your career so far, what you'd be doing now if you hadn't moved to Ireland, and where you'll be and what you'll have achieved in five years.",
    "Discussion: \"Should companies let employees work from home full-time?\" Give a nuanced opinion, agree and disagree diplomatically, and defend your view with formal linkers.",
    "Negotiation role-play: agree a new salary or rent. Make tentative requests, conditional offers, refuse one offer politely and reach a compromise. Then write a short formal email confirming the agreement."
  ],
  items: [
    { t: "lmc", say: "By the time the new manager arrives, we'll have restructured the whole team. Most of the staff, all of whom have been consulted, are happy with the changes.", q: "Have the staff been consulted?", o: ["Yes, all of them", "Only some", "No"], a: 0, tag: "listen" },
    { t: "lmc", say: "It is reported that the company is planning to take on three hundred people in Cork, although the announcement has been put off until next month.", q: "When will the announcement be made?", o: ["Next month", "Today", "Next year"], a: 0, tag: "listen" },
    { t: "lmc", say: "I wish I'd listened to you. If I'd brought a jacket, I wouldn't be freezing now. I needn't have brought sun cream, though!", q: "What was unnecessary?", o: ["Sun cream", "A jacket", "An umbrella"], a: 0, tag: "listen" },
    { t: "lmc", say: "Not only did they lower the price, but they also offered free delivery, provided we sign before the end of the week.", q: "What's the condition for free delivery?", o: ["Signing before the end of the week", "Paying upfront", "Ordering 500 units"], a: 0, tag: "listen" },
    { t: "lmc", say: "What I found hardest wasn't the accent. It was the speed. Having lived here for a year, though, I rarely have to ask people to repeat.", q: "What did the speaker find hardest?", o: ["The speed", "The accent", "The vocabulary"], a: 0, tag: "listen" },
    { t: "dict", say: "By the time you arrive, I'll have finished.", a: ["By the time you arrive, I will have finished."], tag: "listen" },
    { t: "dict", say: "She suggested meeting halfway.", tag: "listen" },
    { t: "fix", q: "If I would have known, I would be there now, but nobody told me to come.", a: ["If I had known, I would be there now, but nobody told me to come.", "If I'd known, I'd be there now, but nobody told me to come.", "If I had known, I'd be there now, but nobody told me to come.", "If I'd known, I would be there now, but nobody told me to come."], tag: "review-b2" },
    { t: "fix", q: "Never I have seen a city where the people, that are so friendly, help you so much.", a: ["Never have I seen a city where the people, who are so friendly, help you so much."], tag: "review-b2" },
    { t: "mc", q: "Choose the correct sentence.", o: ["I'd rather you didn't tell her, and it's time we left.", "I'd rather you don't tell her, and it's time we leave.", "I'd rather you not told her, and it's time we will leave."], a: 0, tag: "review-b2" }
  ]
};
