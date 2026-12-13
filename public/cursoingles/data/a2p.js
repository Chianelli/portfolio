/* A2+ content. Explanations mostly in English, with short Portuguese notes. */
window.COURSE_CONTENT = window.COURSE_CONTENT || {};
window.COURSE_CONTENT.a2p = {
  lessons: [
    /* ===================== A2+.1 PRESENT PERFECT: EXPERIENCES ===================== */
    {
      title: "Present Perfect: experiences (ever / never)",
      goal: "Talk about your life experience without saying when: \"Have you ever worked in a restaurant?\" — the classic job interview question.",
      grammar:
        "<h2>have / has + past participle</h2>" +
        '<div class="table-wrap"><table><tr><th></th><th>Affirmative</th><th>Negative</th><th>Question</th></tr>' +
        "<tr><td>I / you / we / they</td><td>I<b>'ve worked</b> in sales.</td><td>I <b>haven't been</b> to Dublin.</td><td><b>Have</b> you ever <b>tried</b> Irish stew?</td></tr>" +
        "<tr><td>he / she / it</td><td>She<b>'s lived</b> abroad.</td><td>He <b>hasn't seen</b> the sea.</td><td><b>Has</b> she ever <b>been</b> to Brazil?</td></tr></table></div>" +
        "<h3>Past participle</h3><ul>" +
        "<li>Regular = same as past: work → work<b>ed</b>, live → live<b>d</b>, try → tr<b>ied</b></li>" +
        "<li>Irregular (learn them!): be → <b>been</b> · go → <b>gone/been</b> · do → <b>done</b> · see → <b>seen</b> · eat → <b>eaten</b> · write → <b>written</b> · take → <b>taken</b> · drive → <b>driven</b> · meet → <b>met</b> · have → <b>had</b> · make → <b>made</b> · buy → <b>bought</b> · speak → <b>spoken</b> · win → <b>won</b></li></ul>" +
        "<h3>Use 1: life experience (no time given)</h3>" +
        "<p><i>I<b>'ve worked</b> in a team.</i> → quando? Não importa. É experiência. Perguntas: <b>Have you ever...?</b> (alguma vez) Respostas: <b>Yes, I have. / No, I haven't. / No, never.</b> <i>I've <b>never</b> been to Galway.</i></p>" +
        "<h3>been × gone</h3><p><i>She's <b>been</b> to Dublin</i> = foi e voltou. <i>She's <b>gone</b> to Dublin</i> = foi e está lá agora.</p>" +
        "<h3>Present Perfect → Past Simple</h3><p>Experiência = Present Perfect. Detalhes (quando, como) = Past Simple:<br><i>Have you ever been to Kerry? — Yes, I <b>have</b>. I <b>went</b> there last summer. It <b>was</b> amazing.</i></p>" +
        '<div class="tip">Com tempo terminado (yesterday, last year, in 2020, ago) use sempre o <b>Past Simple</b>: <i>I went to Dublin <b>last year</b></i> (não “I\'ve been to Dublin last year”).</div>',
      examples: [
        "I've worked in sales for many years.",
        "Have you ever worked in a restaurant? No, I haven't.",
        "I've never been to Galway.",
        "She's lived in three countries.",
        "Have you ever tried Irish stew? Yes, I have. I tried it last week.",
        "He's gone to the shop. He'll be back in ten minutes."
      ],
      pronunciation: "<b>I've</b> e <b>she's</b> quase somem: “aiv uôrkt”, “shiz lívd”. Ouça bem o som do <b>'ve</b> para não confundir “I've worked” com “I worked”. Na Irlanda: <i>Have you ever been to West Cork? You have to go!</i>",
      phrases: [
        ["Have you ever worked in a café?", "Você já trabalhou num café?"],
        ["I've never done that before.", "Nunca fiz isso antes."],
        ["I've been to Ireland once.", "Já fui à Irlanda uma vez."],
        ["Not yet, but I'd like to.", "Ainda não, mas gostaria."]
      ],
      vocab: [
        ["ever", "alguma vez", "Have you ever been to Kerry?"],
        ["never", "nunca", "I've never driven on the left."],
        ["once", "uma vez", "I've been there once."],
        ["twice", "duas vezes", "She's visited Cork twice."],
        ["been", "estado, ido (be)", "I've been to London."],
        ["gone", "ido (go)", "He's gone home."],
        ["done", "feito (do)", "I've done this job before."],
        ["seen", "visto (see)", "Have you seen this film?"],
        ["eaten", "comido (eat)", "I've never eaten black pudding."],
        ["driven", "dirigido (drive)", "Have you ever driven a van?"],
        ["experience", "experiência", "Have you got any experience?"],
        ["abroad", "no exterior", "I've never lived abroad."],
        ["customer", "cliente", "I've worked with customers."],
        ["team", "equipe", "I've worked in a team."]
      ],
      dialogue: {
        title: "Interview at a café",
        lines: [
          ["Manager", "So Luan, have you ever worked in a café?"],
          ["Luan", "No, I haven't. But I've worked with customers for many years. I was a salesman in Brazil."],
          ["Manager", "Great. Have you ever used a coffee machine?"],
          ["Luan", "Yes, I have. I did a barista course last month."],
          ["Manager", "Brilliant. And have you ever worked weekends?"],
          ["Luan", "Yes, many times. I've never had a problem with weekends."],
          ["Manager", "Have you ever lived abroad before?"],
          ["Luan", "No, this is my first time. I've been in Cork for three weeks."]
        ],
        questions: [
          ["Has Luan ever worked in a café?", ["No, he hasn't.", "Yes, he has.", "Only once."], 0],
          ["When did he do a barista course?", ["Last month", "Last year", "He hasn't done one."], 0],
          ["Has he worked weekends?", ["Yes, many times.", "No, never.", "Only once."], 0],
          ["Is this his first time living abroad?", ["Yes", "No, it's his second time.", "He doesn't say."], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I ___ worked in a team. (I've)", a: [["have", "'ve"]], tag: "pp" },
        { t: "fill", q: "She ___ never been to Dublin.", a: [["has", "'s"]], tag: "pp" },
        { t: "fill", q: "Have you ever ___ a horse? (ride)", a: ["ridden"], tag: "pp" },
        { t: "fill", q: "I've never ___ black pudding. (eat)", a: ["eaten"], tag: "pp" },
        { t: "fill", q: "Have you ___ this film? (see)", a: ["seen"], tag: "pp" },
        { t: "mc", q: "___ you ever driven on the left?", o: ["Have", "Did", "Do"], a: 0, tag: "pp-ever" },
        { t: "mc", q: "Has he ever lived abroad? (short answer: no)", o: ["No, he hasn't.", "No, he didn't.", "No, he hasn't lived."], a: 0, tag: "pp-ever" },
        { t: "mc", q: "I ___ to Galway last summer.", o: ["went", "have been", "have gone"], a: 0, tag: "pp-vs-ps", ex: "Tempo terminado (last summer) → <b>Past Simple</b>." },
        { t: "mc", q: "Tom isn't here. He's ___ to the bank.", o: ["gone", "been", "go"], a: 0, tag: "pp", ex: "Foi e ainda está lá → <b>gone</b>." },
        { t: "mc", q: "Have you ever been to Kerry? — Yes, I ___ there in May.", o: ["went", "have gone", "have been"], a: 0, tag: "pp-vs-ps" },
        { t: "fix", q: "I have been in London in 2019.", a: ["I was in London in 2019.", "I went to London in 2019."], tag: "pp-vs-ps" },
        { t: "fix", q: "Did you ever work in a hotel?", a: ["Have you ever worked in a hotel?"], tag: "pp-ever" },
        { t: "order", w: ["I've", "never", "done", "this", "before."], tag: "pp-ever" },
        { t: "lmc", say: "I've visited Ireland twice, but I've never been to the north.", q: "How many times has she visited Ireland?", o: ["Twice", "Once", "Never"], a: 0, tag: "listen" },
        { t: "dict", say: "Have you ever worked in a café?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Have you ever worked in a restaurant?",
          "No, I haven't, but I've worked with customers.",
          "I've never been to Galway.",
          "I've been in Cork for three weeks.",
          "Yes, I have. I went there last summer.",
          "I've never done that before."
        ],
        task: "Responda em voz alta, como numa entrevista (60 segundos): Have you ever worked in a team? Have you ever had a difficult customer? Have you ever lived abroad? Para cada \"Yes\", dê um detalhe no Past Simple."
      },
      writing: {
        prompt: "Escreva 6 frases sobre suas experiências de vida e de trabalho. Use I've / I haven't / I've never e, para pelo menos duas experiências, dê detalhes no Past Simple (quando, onde).",
        min: 6,
        checks: [["Present Perfect afirmativo (I've / I have + particípio)", "\\b(I've|I have|she's|he's|we've) (\\w+ )?(been|worked|lived|done|seen|had|visited|travelled|traveled|met|made|driven|eaten|tried|studied|sold|managed|used)\\b"], ["Usou never ou haven't", "\\b(never|haven't|hasn't)\\b"], ["Detalhe no Past Simple com tempo (last, ago, in 20...)", "\\b(last \\w+|\\w+ ago|in (19|20)\\d\\d)\\b"]],
        avoid: [["Não usar Present Perfect com tempo terminado (I've been ... last year)", "\\b(I've|I have|we've|she's|he's) \\w+ [^.]*\\b(last (year|week|month|summer)|yesterday|ago|in (19|20)\\d\\d)\\b"]],
        model: "I've worked in sales for fifteen years. I've managed a small team and I've worked with difficult customers. I've never worked in a restaurant, but I learn fast. I've been to Argentina and Chile. I went to Chile in 2019 and I loved it. I've never lived abroad before, so Cork is a big adventure."
      },
      test: [
        { t: "fill", q: "We ___ never seen snow.", a: [["have", "'ve"]], tag: "pp" },
        { t: "fill", q: "Has she ever ___ a car? (drive)", a: ["driven"], tag: "pp" },
        { t: "fill", q: "I've ___ to Spain twice. (be)", a: ["been"], tag: "pp" },
        { t: "fill", q: "He has ___ a lot of books. (write)", a: ["written"], tag: "pp" },
        { t: "mc", q: "___ she ever met your parents?", o: ["Has", "Have", "Did"], a: 0, tag: "pp-ever" },
        { t: "mc", q: "Have you ever been to Cobh? — No, ___.", o: ["never", "ever", "yet"], a: 0, tag: "pp-ever" },
        { t: "mc", q: "I ___ my wife in 2010.", o: ["met", "have met", "have meet"], a: 0, tag: "pp-vs-ps" },
        { t: "mc", q: "Sorry, Mary's not here. She's ___ home.", o: ["gone", "been", "went"], a: 0, tag: "pp" },
        { t: "mc", q: "Choose the correct sentence.", o: ["Have you ever eaten sushi?", "Have you ever ate sushi?", "Did you ever eaten sushi?"], a: 0, tag: "pp" },
        { t: "fix", q: "I have never went to Dublin.", a: ["I have never been to Dublin.", "I've never been to Dublin."], tag: "pp" },
        { t: "fix", q: "She has visited London last year.", a: ["She visited London last year."], tag: "pp-vs-ps" },
        { t: "fix", q: "Have you ever see a whale?", a: ["Have you ever seen a whale?"], tag: "pp" },
        { t: "order", w: ["Have", "you", "ever", "lived", "abroad?"], tag: "pp-ever" },
        { t: "order", w: ["I've", "worked", "with", "customers", "before."], tag: "pp" },
        { t: "lmc", say: "I've never worked in a bar, but I worked in a hotel kitchen for two years in Lisbon.", q: "Where has the speaker worked?", o: ["In a hotel kitchen", "In a bar", "In a café in Cork"], a: 0, tag: "listen" },
        { t: "lmc", say: "Have you ever been to the Cliffs of Moher? I went last month and it was incredible.", q: "When did the speaker go?", o: ["Last month", "Never", "Last year"], a: 0, tag: "listen" },
        { t: "dict", say: "I've never been to Galway.", a: ["I have never been to Galway."], tag: "listen" }
      ]
    },

    /* ===================== A2+.2 PP: JUST / ALREADY / YET, FOR / SINCE ===================== */
    {
      title: "Present Perfect: just / already / yet, for / since",
      goal: "Say what you have (or haven't) done recently and how long something has been true: \"I've been in Cork since January.\"",
      grammar:
        "<h2>Recent actions: just, already, yet</h2>" +
        '<div class="table-wrap"><table><tr><th>Word</th><th>Meaning</th><th>Position</th><th>Example</th></tr>' +
        "<tr><td><b>just</b></td><td>agora há pouco</td><td>before the participle</td><td>I've <b>just</b> arrived.</td></tr>" +
        "<tr><td><b>already</b></td><td>já (antes do esperado)</td><td>before the participle</td><td>I've <b>already</b> paid the rent.</td></tr>" +
        "<tr><td><b>yet</b></td><td>ainda (neg.) / já (pergunta)</td><td>end of sentence</td><td>I haven't paid <b>yet</b>. Have you paid <b>yet</b>?</td></tr></table></div>" +
        "<h2>Unfinished time: for / since</h2>" +
        "<p>Present Perfect also describes something that <b>started in the past and is still true now</b>:</p><ul>" +
        "<li><b>for</b> + a period: <i>I've lived here <b>for</b> two months / for a long time / for ages.</i></li>" +
        "<li><b>since</b> + a starting point: <i>I've lived here <b>since</b> January / since 2026 / since I arrived.</i></li>" +
        "<li>Question: <b>How long have you</b> lived in Cork? / <b>How long have you been</b> here?</li></ul>" +
        '<div class="tip">Para algo que ainda é verdade, não use o presente simples com <i>for/since</i>: <i>I <b>\'ve been</b> here since May</i> (não “I am here since May”).</div>' +
        "<h3>Past Simple vs Present Perfect</h3><p><i>I <b>lived</b> in Rio for 38 years.</i> (acabou: não moro mais) × <i>I<b>'ve lived</b> in Cork for two months.</i> (continuo morando).</p>",
      examples: [
        "I've just finished my shift.",
        "I've already opened a bank account.",
        "I haven't got my PPS number yet.",
        "Have you found a room yet?",
        "I've been in Cork since January.",
        "How long have you worked here? For about two years."
      ],
      pronunciation: "<b>yet</b> soa “iét”, curto, no fim da frase. <b>How long have you been here?</b> soa “hau-lóng-âv-iu-bin-hiâr”. Os irlandeses dizem <b>for ages</b> (= há muito tempo) e <b>donkey's years</b> (= há uma eternidade).",
      phrases: [
        ["How long have you been here?", "Há quanto tempo você está aqui?"],
        ["I've just arrived.", "Acabei de chegar."],
        ["Not yet.", "Ainda não."],
        ["I've already done it.", "Já fiz."],
        ["I haven't seen you for ages!", "Faz muito tempo que não te vejo!"]
      ],
      vocab: [
        ["just", "acabar de", "I've just eaten."],
        ["already", "já", "I've already booked it."],
        ["yet", "ainda / já (pergunta)", "Has the bus come yet?"],
        ["for", "por, há (período)", "for three months"],
        ["since", "desde", "since Monday"],
        ["how long", "quanto tempo", "How long have you lived here?"],
        ["for ages", "há muito tempo", "I haven't seen him for ages."],
        ["PPS number", "número de serviço público (Irl)", "I've applied for my PPS number."],
        ["apply for", "solicitar, candidatar-se", "I've applied for a job."],
        ["receive", "receber", "I haven't received it yet."],
        ["sort out", "resolver", "I've sorted out the paperwork."],
        ["paperwork", "papelada", "The paperwork is done."],
        ["recently", "recentemente", "I've moved recently."],
        ["so far", "até agora", "So far, so good!"]
      ],
      dialogue: {
        title: "Catching up with a friend",
        lines: [
          ["Diego", "Luan! I haven't seen you for ages. How long have you been in Cork now?"],
          ["Luan", "Since January, so about two months."],
          ["Diego", "Have you sorted out your paperwork yet?"],
          ["Luan", "Mostly. I've already opened a bank account and I've just got my GNIB card."],
          ["Diego", "And your PPS number?"],
          ["Luan", "I've applied for it, but I haven't received it yet."],
          ["Diego", "It takes a few weeks. Have you found a job yet?"],
          ["Luan", "Not yet, but I've had two interviews this week. So far, so good!"]
        ],
        questions: [
          ["How long has Luan been in Cork?", ["About two months", "About two weeks", "Since last year"], 0],
          ["What has he just got?", ["His GNIB card", "His PPS number", "A job"], 0],
          ["Has he received his PPS number?", ["No, not yet.", "Yes, already.", "He hasn't applied."], 0],
          ["How many interviews has he had this week?", ["Two", "One", "None"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I've lived in Cork ___ two months.", a: ["for"], tag: "for-since" },
        { t: "fill", q: "I've lived in Cork ___ January.", a: ["since"], tag: "for-since" },
        { t: "fill", q: "She's worked here ___ 2020.", a: ["since"], tag: "for-since" },
        { t: "fill", q: "We've known each other ___ ages.", a: ["for"], tag: "for-since" },
        { t: "fill", q: "Have you paid the rent ___?", a: ["yet"], tag: "pp-yet" },
        { t: "mc", q: "I've ___ finished. Give me one minute.", o: ["just", "yet", "since"], a: 0, tag: "pp-yet" },
        { t: "mc", q: "No need to call. I've ___ sent the email.", o: ["already", "yet", "for"], a: 0, tag: "pp-yet" },
        { t: "mc", q: "I haven't received my card ___.", o: ["yet", "already", "just"], a: 0, tag: "pp-yet" },
        { t: "mc", q: "___ have you lived here?", o: ["How long", "How much", "When long"], a: 0, tag: "for-since" },
        { t: "mc", q: "I ___ in Rio for 38 years, but now I live in Cork.", o: ["lived", "have lived", "live"], a: 0, tag: "pp-vs-ps", ex: "Acabou (não moro mais lá) → <b>Past Simple</b>." },
        { t: "fix", q: "I am in Cork since January.", a: ["I have been in Cork since January.", "I've been in Cork since January."], tag: "for-since" },
        { t: "fix", q: "I have lived here since three months.", a: ["I have lived here for three months.", "I've lived here for three months."], tag: "for-since" },
        { t: "order", w: ["Have", "you", "found", "a", "room", "yet?"], tag: "pp-yet" },
        { t: "lmc", say: "I've worked at the hotel since September, and I've just become a supervisor.", q: "What has just happened?", o: ["She's become a supervisor.", "She's started at the hotel.", "She's left the hotel."], a: 0, tag: "listen" },
        { t: "dict", say: "How long have you been here?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "How long have you been in Cork?",
          "I've been here since January.",
          "I've already opened a bank account.",
          "I haven't received my PPS number yet.",
          "I've just finished my shift.",
          "I haven't seen you for ages!"
        ],
        task: "Imagine que você está em Cork há 3 meses. Fale 60 segundos: há quanto tempo está lá, o que já resolveu (already), o que ainda não resolveu (yet) e o que acabou de acontecer (just)."
      },
      writing: {
        prompt: "Escreva um e-mail (6 frases) para sua família contando como está sua vida em Cork: há quanto tempo está lá (for/since), o que já fez (already/just) e o que ainda não fez (yet).",
        min: 6,
        checks: [["Usou for ou since com Present Perfect", "\\b(have|has|'ve|'s) \\w+ [^.]*\\b(for|since)\\b"], ["Usou already ou just", "\\b(already|just)\\b"], ["Usou yet", "\\byet\\b"]],
        avoid: [["Não usar presente simples com since (I am here since)", "\\b(I am|I'm|I live|I work) [^.]*\\bsince\\b"], ["since + período (since two months) está errado", "\\bsince (two|three|four|five|six|\\d+) (days|weeks|months|years)\\b"]],
        model: "Hi everyone! I've been in Cork for three months now. I've already found a nice room in Douglas and I've just started a part-time job in a café. I've made some friends from Spain and Italy. I haven't got my PPS number yet, but it's coming. I haven't been to Dublin yet either. I miss you all!"
      },
      test: [
        { t: "fill", q: "He's been in hospital ___ Friday.", a: ["since"], tag: "for-since" },
        { t: "fill", q: "I've had this phone ___ five years.", a: ["for"], tag: "for-since" },
        { t: "fill", q: "Has the bus come ___?", a: ["yet"], tag: "pp-yet" },
        { t: "fill", q: "How ___ have you worked here?", a: ["long"], tag: "for-since" },
        { t: "mc", q: "Don't worry, I've ___ paid. (já)", o: ["already", "yet", "since"], a: 0, tag: "pp-yet" },
        { t: "mc", q: "The film has ___ started. Sit down quickly!", o: ["just", "yet", "for"], a: 0, tag: "pp-yet" },
        { t: "mc", q: "Choose the correct sentence.", o: ["I've worked here since May.", "I work here since May.", "I'm working here since May."], a: 0, tag: "for-since" },
        { t: "mc", q: "Choose the correct sentence.", o: ["We haven't finished yet.", "We haven't yet finished yet.", "We didn't finish yet already."], a: 0, tag: "pp-yet" },
        { t: "mc", q: "My grandfather ___ in that house for 50 years. He died in 2015.", o: ["lived", "has lived", "lives"], a: 0, tag: "pp-vs-ps" },
        { t: "fix", q: "I know Diego since 2020.", a: ["I have known Diego since 2020.", "I've known Diego since 2020."], tag: "for-since" },
        { t: "fix", q: "She has been here since two weeks.", a: ["She has been here for two weeks.", "She's been here for two weeks."], tag: "for-since" },
        { t: "fix", q: "I didn't finish yet.", a: ["I haven't finished yet.", "I have not finished yet."], tag: "pp-yet" },
        { t: "order", w: ["I've", "just", "arrived", "at", "the", "station."], tag: "pp-yet" },
        { t: "order", w: ["How", "long", "have", "you", "lived", "here?"], tag: "for-since" },
        { t: "lmc", say: "I've lived in Cork for six years, but I've only worked at this company since March.", q: "When did the speaker start at the company?", o: ["In March", "Six years ago", "Last week"], a: 0, tag: "listen" },
        { t: "lmc", say: "Has the landlord fixed the heating yet? — No, he hasn't even called back.", q: "Is the heating fixed?", o: ["No", "Yes", "Partly"], a: 0, tag: "listen" },
        { t: "dict", say: "I haven't seen you for ages!", a: ["I have not seen you for ages!"], tag: "listen" }
      ]
    },

    /* ===================== A2+.3 SHOULD, HAVE TO, MUST ===================== */
    {
      title: "Modals: should, have to, must",
      goal: "Understand house rules and work rules, give advice, and talk about obligations: \"You have to clean the kitchen. You mustn't smoke inside.\"",
      grammar:
        "<h2>Obligation, prohibition, advice</h2>" +
        '<div class="table-wrap"><table><tr><th>Form</th><th>Meaning</th><th>Example</th></tr>' +
        "<tr><td><b>have to / has to</b></td><td>obrigação (regra externa)</td><td>You <b>have to</b> pay the deposit. She <b>has to</b> wear a uniform.</td></tr>" +
        "<tr><td><b>must</b></td><td>obrigação forte / avisos e regras escritas</td><td>Visitors <b>must</b> sign in. I <b>must</b> call my mum!</td></tr>" +
        "<tr><td><b>don't have to</b></td><td>não precisa (opcional)</td><td>You <b>don't have to</b> bring food. There's a canteen.</td></tr>" +
        "<tr><td><b>mustn't</b></td><td>proibido</td><td>You <b>mustn't</b> smoke in the house.</td></tr>" +
        "<tr><td><b>should / shouldn't</b></td><td>conselho</td><td>You <b>should</b> open a bank account. You <b>shouldn't</b> walk there at night.</td></tr></table></div>" +
        '<div class="tip"><b>don\'t have to</b> ≠ <b>mustn\'t</b>! <i>You don\'t have to come</i> = não é obrigatório. <i>You mustn\'t come</i> = é proibido vir.</div>' +
        "<h3>Grammar notes</h3><ul>" +
        "<li><b>must, should</b> + base verb, never “to”, never “-s”: <i>He must <b>go</b>. She should <b>rest</b>.</i></li>" +
        "<li><b>have to</b> changes like a normal verb: <i>I have to · she <b>has</b> to · <b>Do</b> I have to...? · I <b>had to</b> (past)</i></li>" +
        "<li><b>must</b> has no past: use <b>had to</b>: <i>Yesterday I <b>had to</b> work late.</i></li>" +
        "<li>Questions: <b>Do I have to</b> pay now? <b>Should I</b> call the landlord?</li></ul>",
      examples: [
        "You have to pay one month's deposit.",
        "Tenants mustn't smoke inside the house.",
        "You don't have to wear a suit. Smart casual is fine.",
        "You should get a Leap Card. It's cheaper.",
        "Do I have to book an appointment?",
        "Yesterday I had to work until midnight."
      ],
      pronunciation: "<b>have to</b> soa “haf-tâ” e <b>has to</b> soa “has-tâ”. <b>mustn't</b> = “mâs-ânt” (o primeiro t é mudo). Em Cork: <i>You'd want to bring a coat</i> = você deveria levar um casaco (= should).",
      phrases: [
        ["Do I have to pay now?", "Tenho que pagar agora?"],
        ["What should I do?", "O que eu devo fazer?"],
        ["You don't have to.", "Não precisa."],
        ["You should try it.", "Você deveria experimentar."],
        ["I had to stay late.", "Tive que ficar até tarde."]
      ],
      vocab: [
        ["rule", "regra", "The house rules are on the fridge."],
        ["deposit", "caução, depósito", "The deposit is one month's rent."],
        ["tenant", "inquilino", "Tenants must pay on time."],
        ["lease", "contrato de aluguel", "Sign the lease."],
        ["uniform", "uniforme", "We have to wear a uniform."],
        ["on time", "na hora, pontual", "You have to be on time."],
        ["rota", "escala (de limpeza / turnos)", "Check the cleaning rota."],
        ["bins", "lixo, lixeiras", "Put the bins out on Monday."],
        ["recycling", "reciclagem", "Recycling goes in the green bin."],
        ["allowed", "permitido", "Pets aren't allowed."],
        ["advice", "conselho", "Can you give me some advice?"],
        ["Leap Card", "cartão de transporte (Irl)", "You should get a Leap Card."],
        ["smart casual", "esporte fino", "The dress code is smart casual."],
        ["had to", "tive que", "I had to wait an hour."]
      ],
      dialogue: {
        title: "House rules with the landlady",
        lines: [
          ["Landlady", "So, a few house rules. You have to pay the rent on the first of the month."],
          ["Luan", "No problem. Do I have to pay by bank transfer?"],
          ["Landlady", "Yes, you do. And you mustn't smoke inside the house. Outside is fine."],
          ["Luan", "I don't smoke, so that's easy."],
          ["Landlady", "The bins go out on Monday night. Check the rota on the fridge."],
          ["Luan", "Do I have to clean the bathroom every week?"],
          ["Landlady", "Only when it's your turn on the rota. Oh, and you don't have to pay for wifi, it's included."],
          ["Luan", "Great. Any advice for a new person in Cork?"],
          ["Landlady", "You should get a Leap Card, and you'd want to buy a good raincoat!"]
        ],
        questions: [
          ["When does Luan have to pay the rent?", ["On the first of the month", "Every Monday", "At the end of the month"], 0],
          ["Is smoking allowed inside?", ["No", "Yes", "Only in his room"], 0],
          ["When do the bins go out?", ["Monday night", "Friday morning", "Every day"], 0],
          ["Does he have to pay for wifi?", ["No, it's included.", "Yes, separately.", "Only half."], 0]
        ]
      },
      practice: [
        { t: "mc", q: "It's a rule: you ___ pay a deposit.", o: ["have to", "should", "don't have to"], a: 0, tag: "modal-have" },
        { t: "mc", q: "Smoking is not allowed. You ___ smoke here.", o: ["mustn't", "don't have to", "shouldn't to"], a: 0, tag: "modal-must" },
        { t: "mc", q: "It's optional. You ___ come to the meeting.", o: ["don't have to", "mustn't", "have to"], a: 0, tag: "modal-have", ex: "Opcional = <b>don't have to</b>." },
        { t: "mc", q: "Advice: you ___ get a Leap Card.", o: ["should", "must to", "have"], a: 0, tag: "modal-should" },
        { t: "fill", q: "She ___ to wear a uniform at work.", a: ["has"], tag: "modal-have" },
        { t: "fill", q: "___ I have to book an appointment?", a: ["Do"], tag: "modal-have" },
        { t: "fill", q: "Yesterday I ___ to work late. (passado)", a: ["had"], tag: "modal-have" },
        { t: "fill", q: "You ___ walk alone there at night. It's dangerous. (conselho negativo)", a: [["shouldn't", "should not"]], tag: "modal-should" },
        { t: "fix", q: "You must to show your ID.", a: ["You must show your ID."], tag: "modal-must" },
        { t: "fix", q: "He have to work on Sunday.", a: ["He has to work on Sunday."], tag: "modal-have" },
        { t: "fix", q: "Yesterday I must go to the bank.", a: ["Yesterday I had to go to the bank."], tag: "modal-have" },
        { t: "order", w: ["What", "should", "I", "do?"], tag: "modal-should" },
        { t: "order", w: ["Do", "I", "have", "to", "pay", "now?"], tag: "modal-have" },
        { t: "lmc", say: "Staff must wash their hands before handling food, and they mustn't use their phones on the floor.", q: "What is prohibited?", o: ["Using phones on the floor", "Washing hands", "Handling food"], a: 0, tag: "listen" },
        { t: "dict", say: "You don't have to wear a suit.", a: ["You do not have to wear a suit."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Do I have to pay the deposit now?",
          "You mustn't smoke inside the house.",
          "You don't have to bring anything.",
          "You should get a Leap Card.",
          "What should I do?",
          "Yesterday I had to work late."
        ],
        task: "Explique em 60 segundos as regras do seu trabalho ou da sua casa: o que é obrigatório (have to), o que é proibido (mustn't), o que é opcional (don't have to) e dê 2 conselhos para um colega novo (should)."
      },
      writing: {
        prompt: "Escreva 6 regras e conselhos para um novo morador numa casa compartilhada em Cork. Use have to, mustn't, don't have to e should.",
        min: 6,
        checks: [["Usou have to / has to", "\\b(have|has) to \\w+"], ["Usou mustn't / must not", "\\b(mustn't|must not)\\b"], ["Usou don't have to / doesn't have to", "\\b(don't|doesn't|do not|does not) have to\\b"], ["Usou should / shouldn't", "\\b(should|shouldn't)\\b"]],
        avoid: [["Não usar \"must to / should to\"", "\\b(must|should|mustn't|shouldn't) to\\b"], ["Não usar \"he have to / she have to\"", "\\b(he|she|it) have to\\b"]],
        model: "Welcome to the house! You have to pay the rent on the first of the month. You mustn't smoke inside. You have to put the bins out on Monday night. You don't have to buy toilet paper, we share it. You should get a Leap Card for the bus. You shouldn't leave the heating on all day, it's expensive."
      },
      test: [
        { t: "mc", q: "Children under 12 ___ be with an adult. (regra escrita)", o: ["must", "should to", "don't have to"], a: 0, tag: "modal-must" },
        { t: "mc", q: "It's free. You ___ pay.", o: ["don't have to", "mustn't", "have to"], a: 0, tag: "modal-have" },
        { t: "mc", q: "You ___ park here. It's for ambulances.", o: ["mustn't", "don't have to", "should"], a: 0, tag: "modal-must" },
        { t: "mc", q: "I have a cough. — You ___ see a GP.", o: ["should", "mustn't", "don't have to"], a: 0, tag: "modal-should" },
        { t: "mc", q: "Choose the correct sentence.", o: ["Does she have to work today?", "Does she has to work today?", "Has she to work today?"], a: 0, tag: "modal-have" },
        { t: "fill", q: "We ___ to wear a uniform. (obrigação, we)", a: ["have"], tag: "modal-have" },
        { t: "fill", q: "Last week he ___ to sell his car. (passado)", a: ["had"], tag: "modal-have" },
        { t: "fill", q: "___ I call the landlord? (pedindo conselho)", a: ["Should"], tag: "modal-should" },
        { t: "fill", q: "You ___ tell anyone the password. (proibido)", a: [["mustn't", "must not"]], tag: "modal-must" },
        { t: "fix", q: "You should to rest.", a: ["You should rest."], tag: "modal-should" },
        { t: "fix", q: "She must works tomorrow.", a: ["She must work tomorrow.", "She has to work tomorrow."], tag: "modal-must" },
        { t: "fix", q: "Do I must pay now?", a: ["Do I have to pay now?", "Must I pay now?"], tag: "modal-have" },
        { t: "order", w: ["You", "don't", "have", "to", "bring", "food."], tag: "modal-have" },
        { t: "lmc", say: "You don't have to come in on Saturday, but you have to be here at seven on Sunday.", q: "When does the person have to work?", o: ["Sunday at seven", "Saturday", "Both days"], a: 0, tag: "listen" },
        { t: "lmc", say: "If I were you, I'd get a bike. You should avoid the buses at rush hour.", q: "What's the advice?", o: ["Get a bike", "Take the bus at rush hour", "Buy a car"], a: 0, tag: "listen" },
        { t: "dict", say: "Do I have to book an appointment?", tag: "listen" }
      ]
    },

    /* ===================== A2+.4 WILL, MIGHT, GOING TO ===================== */
    {
      title: "Will, might and going to",
      goal: "Make predictions, offers and promises, talk about possibilities (\"I might move to Dublin\"), and choose the right future form.",
      grammar:
        "<h2>Three ways to talk about the future</h2>" +
        '<div class="table-wrap"><table><tr><th>Form</th><th>Use</th><th>Example</th></tr>' +
        "<tr><td><b>going to</b></td><td>plano já decidido; previsão com evidência</td><td>I'm <b>going to</b> look for a job. Look at the sky, it's <b>going to</b> rain.</td></tr>" +
        "<tr><td><b>will ('ll)</b></td><td>decisão na hora; oferta; promessa; previsão (opinião)</td><td>I<b>'ll</b> help you. I <b>won't</b> be late, I promise. I think it <b>will</b> be sunny.</td></tr>" +
        "<tr><td><b>might</b></td><td>possibilidade (talvez)</td><td>I <b>might</b> go to the party. It <b>might</b> rain later.</td></tr></table></div>" +
        "<h3>Will</h3><ul>" +
        "<li><b>will / won't</b> + base verb (same for all persons): <i>She <b>will</b> call. They <b>won't</b> come.</i></li>" +
        "<li>Offers: <b>I'll</b> carry that for you. <b>Shall I</b> open the window? (oferta educada)</li>" +
        "<li>Requests: <b>Will you</b> help me? · Predictions with <b>I think / I don't think</b>: <i>I <b>don't think</b> it will rain.</i></li>" +
        "<li>Customer service: <i>I<b>'ll</b> check that for you. I<b>'ll</b> get the manager.</i></li></ul>" +
        "<h3>Might</h3><p><b>might / might not</b> + base verb = 50%: <i>I <b>might</b> move to Dublin next year. He <b>might not</b> come.</i> (Também: <b>may</b>, mais formal.)</p>" +
        "<h3>Probability scale</h3><p><b>will definitely</b> (100%) → <b>will probably</b> → <b>might</b> (50%) → <b>probably won't</b> → <b>definitely won't</b> (0%)</p>",
      examples: [
        "I'll check that for you.",
        "I'm going to start a new course in September.",
        "I think Cork will win the match.",
        "I might go to Dublin at the weekend. I'm not sure.",
        "Don't worry, I won't forget.",
        "Shall I call a taxi?"
      ],
      pronunciation: "<b>I'll</b> soa “ail”, quase como “all”. <b>won't</b> (“uount”) ≠ <b>want</b> (“uónt”) — preste atenção! <b>might</b> = “mait”.",
      phrases: [
        ["I'll be right with you.", "Já te atendo."],
        ["I'll get back to you.", "Te dou um retorno."],
        ["Shall I help you?", "Quer que eu ajude?"],
        ["I might be late.", "Talvez eu me atrase."],
        ["I promise I won't tell anyone.", "Prometo que não conto a ninguém."]
      ],
      vocab: [
        ["will", "auxiliar de futuro", "I'll call you later."],
        ["won't", "não vai (will not)", "It won't take long."],
        ["might", "pode ser que, talvez", "I might go."],
        ["probably", "provavelmente", "I'll probably stay home."],
        ["definitely", "com certeza", "I'll definitely come."],
        ["promise", "prometer", "I promise I'll pay you back."],
        ["offer", "oferecer", "He offered to help."],
        ["shall I", "quer que eu...?", "Shall I open the window?"],
        ["forecast", "previsão do tempo", "The forecast says rain."],
        ["get back to", "retornar (contato)", "I'll get back to you tomorrow."],
        ["check", "verificar", "I'll check with my manager."],
        ["be right with you", "já te atendo", "I'll be right with you."],
        ["not sure", "não tenho certeza", "I'm not sure yet."],
        ["maybe", "talvez", "Maybe next week."]
      ],
      dialogue: {
        title: "Customer service at the restaurant",
        lines: [
          ["Customer", "Excuse me, this soup is cold."],
          ["Luan", "Oh, I'm so sorry. I'll take it back and get you a hot one."],
          ["Customer", "Thanks. Will it take long?"],
          ["Luan", "No, it won't. About five minutes. Shall I bring you some bread while you wait?"],
          ["Customer", "That would be lovely."],
          ["Manager", "Luan, are you going to work on Saturday?"],
          ["Luan", "I might. I'm not sure yet. I'll tell you tomorrow, I promise."],
          ["Manager", "Grand. I think it'll be a busy weekend, there's a match on."]
        ],
        questions: [
          ["What's the problem with the soup?", ["It's cold.", "It's too salty.", "It's the wrong order."], 0],
          ["What does Luan offer while she waits?", ["Some bread", "A free drink", "A discount"], 0],
          ["Is Luan sure about working on Saturday?", ["No, he might.", "Yes, definitely.", "No, he won't."], 0],
          ["Why does the manager think it'll be busy?", ["There's a match on.", "It's a holiday.", "It's raining."], 0]
        ]
      },
      practice: [
        { t: "mc", q: "The phone's ringing. — I ___ get it! (decisão agora)", o: ["'ll", "'m going to", "might"], a: 0, tag: "will" },
        { t: "mc", q: "I've decided. I ___ buy a bike next week.", o: ["'m going to", "'ll", "might"], a: 0, tag: "future-choice", ex: "Plano já decidido → <b>going to</b>." },
        { t: "mc", q: "I'm not sure, but I ___ go to the party.", o: ["might", "will definitely", "'m going to"], a: 0, tag: "might" },
        { t: "mc", q: "Look at those black clouds! It ___ rain.", o: ["'s going to", "might not", "won't"], a: 0, tag: "future-choice" },
        { t: "mc", q: "That bag looks heavy. ___ I help you?", o: ["Shall", "Will", "Do"], a: 0, tag: "will" },
        { t: "fill", q: "Don't worry, I ___ be late. I promise. (negativa)", a: [["won't", "will not"]], tag: "will" },
        { t: "fill", q: "I think Cork ___ win. (previsão)", a: [["will", "'ll"]], tag: "will" },
        { t: "fill", q: "He ___ not come. He's very busy. (possibilidade)", a: ["might"], tag: "might" },
        { t: "fix", q: "I will to call you.", a: ["I will call you.", "I'll call you."], tag: "will" },
        { t: "fix", q: "She mights come later.", a: ["She might come later."], tag: "might" },
        { t: "fix", q: "I don't think it won't rain.", a: ["I don't think it will rain."], tag: "will", ex: "Com <i>I don't think</i>, use <b>will</b> (a negativa já está em don't)." },
        { t: "order", w: ["I'll", "check", "that", "for", "you."], tag: "will" },
        { t: "order", w: ["I", "might", "move", "to", "Dublin."], tag: "might" },
        { t: "lmc", say: "The forecast says it'll be dry in the morning, but it might rain in the afternoon.", q: "When might it rain?", o: ["In the afternoon", "In the morning", "All day"], a: 0, tag: "listen" },
        { t: "dict", say: "I'll get back to you tomorrow.", a: ["I will get back to you tomorrow."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I'll check that for you.",
          "Shall I bring you some bread?",
          "I might go to Dublin at the weekend.",
          "I'm going to start a new course in September.",
          "Don't worry, I won't forget.",
          "I think it'll be a busy weekend."
        ],
        task: "Fale 60 segundos sobre o futuro: um plano já decidido (going to), duas coisas que talvez aconteçam (might), duas previsões sobre Cork (I think... will) e uma promessa (I'll... I promise)."
      },
      writing: {
        prompt: "Escreva 6 frases sobre seu primeiro ano na Irlanda: planos decididos (going to), possibilidades (might), previsões (I think... will / I don't think... will) e uma promessa para alguém da família.",
        min: 6,
        checks: [["Usou going to", "\\bgoing to \\w+"], ["Usou might", "\\bmight\\b"], ["Usou will / 'll / won't", "\\b(will|'ll|won't)\\b"], ["Usou I think / I don't think", "\\bI (don't )?think\\b"]],
        avoid: [["Não usar \"will to / might to\"", "\\b(will|might|won't) to\\b"], ["Não usar \"I don't think ... won't\"", "\\bdon't think [^.]*won't\\b"]],
        model: "I'm going to move to Cork in January. I'm going to study English in the mornings. I might work in a café, or I might find a job in sales. I think the first months will be difficult. I don't think I'll miss the heat! Mum, I promise I'll call you every Sunday."
      },
      test: [
        { t: "mc", q: "I'm thirsty. — I ___ get you a glass of water. (oferta agora)", o: ["'ll", "'m going to", "might"], a: 0, tag: "will" },
        { t: "mc", q: "We ___ get married in June. We've booked the church.", o: ["'re going to", "might", "'ll probably"], a: 0, tag: "future-choice" },
        { t: "mc", q: "Take an umbrella. It ___ rain later. (talvez)", o: ["might", "won't", "is going"], a: 0, tag: "might" },
        { t: "mc", q: "\"won't\" means:", o: ["will not", "want not", "would not"], a: 0, tag: "will" },
        { t: "mc", q: "Choose the polite offer:", o: ["Shall I open the window?", "Will I opening the window?", "Do I open window?"], a: 0, tag: "will" },
        { t: "fill", q: "It ___ take long. Five minutes. (negativa)", a: [["won't", "will not"]], tag: "will" },
        { t: "fill", q: "She ___ be at home. I'm not sure. (possibilidade)", a: [["might", "may"]], tag: "might" },
        { t: "fill", q: "I'll ___ back to you tomorrow. (retornar)", a: ["get"], tag: "will" },
        { t: "fix", q: "I think it will not rain tomorrow.", a: ["I don't think it will rain tomorrow."], tag: "will" },
        { t: "fix", q: "Maybe I will might come.", a: ["I might come.", "Maybe I will come."], tag: "might" },
        { t: "fix", q: "I promise I don't forget.", a: ["I promise I won't forget.", "I promise I will not forget."], tag: "will" },
        { t: "order", w: ["Will", "it", "take", "long?"], tag: "will" },
        { t: "order", w: ["We", "might", "not", "have", "enough", "time."], tag: "might" },
        { t: "lmc", say: "I'm sorry, the manager isn't here right now. I'll ask her to call you as soon as she's back.", q: "What will happen?", o: ["The manager will call back.", "The customer will come back.", "The manager is on the phone."], a: 0, tag: "listen" },
        { t: "lmc", say: "We haven't decided yet. We might go to Spain, or we might just stay in Cork.", q: "Have they decided their holiday?", o: ["No", "Yes, Spain", "Yes, Cork"], a: 0, tag: "listen" },
        { t: "dict", say: "I might be late.", tag: "listen" }
      ]
    },

    /* ===================== A2+.5 USED TO ===================== */
    {
      title: "Used to: past habits",
      goal: "Compare your life before and now: \"I used to ride my motorcycle to work. Now I take the bus.\"",
      grammar:
        "<h2>used to + base verb</h2>" +
        "<p>For <b>habits or states in the past that are not true now</b> (costumava, antigamente).</p>" +
        '<div class="table-wrap"><table><tr><th>Affirmative</th><th>Negative</th><th>Question</th></tr>' +
        "<tr><td>I <b>used to</b> live in Rio.</td><td>I <b>didn't use to</b> like rain.</td><td><b>Did</b> you <b>use to</b> play football?</td></tr></table></div>" +
        "<ul><li>Same form for all persons: <i>She <b>used to</b> work in a bank.</i></li>" +
        "<li>Negative and question: <b>use to</b> (sem d) com <b>did</b>.</li>" +
        "<li>Common contrast: <i>I <b>used to</b>... but now I...</i> / <i>I <b>never used to</b>...</i></li></ul>" +
        "<h3>used to × Past Simple</h3><p><b>used to</b> = hábito repetido ou estado longo. Para uma ação única use o Past Simple: <i>I <b>used to</b> go to the beach every Sunday. Last Sunday I <b>went</b> to the cinema.</i></p>" +
        '<div class="tip">Não confunda com <b>be used to + -ing</b> (estar acostumado): <i>I\'m <b>used to</b> the rain now</i> = já me acostumei com a chuva. <i>I\'m getting used to driving on the left</i> = estou me acostumando.</div>',
      examples: [
        "I used to ride my motorcycle to work every day.",
        "Now I take the bus.",
        "I didn't use to like cold weather.",
        "Did you use to play football when you were a kid?",
        "There used to be a cinema here.",
        "I'm getting used to the Irish accent."
      ],
      pronunciation: "<b>used to</b> soa “iúst-tu” (o d some e o s é surdo), igual para afirmativa e negativa: “iúst-tu”. Não diga “iúzed”.",
      phrases: [
        ["I used to...", "Eu costumava..."],
        ["Did you use to...?", "Você costumava...?"],
        ["Things have changed a lot.", "As coisas mudaram muito."],
        ["I'm getting used to it.", "Estou me acostumando."]
      ],
      vocab: [
        ["used to", "costumava", "I used to live in Rio."],
        ["childhood", "infância", "In my childhood..."],
        ["when I was a kid", "quando eu era criança", "When I was a kid, I used to swim a lot."],
        ["anymore", "não mais (fim de frase)", "I don't smoke anymore."],
        ["still", "ainda", "I still love football."],
        ["change", "mudar, mudança", "Cork has changed a lot."],
        ["get used to", "acostumar-se", "I'm getting used to the weather."],
        ["nowadays", "hoje em dia", "Nowadays I work from home."],
        ["back then", "naquela época", "Back then, there was no internet."],
        ["habit", "hábito", "It's a bad habit."],
        ["commute", "trajeto casa-trabalho", "My commute is 20 minutes."],
        ["neighbourhood", "bairro", "My old neighbourhood was noisy."],
        ["miss", "sentir falta", "I miss the beach."],
        ["routine", "rotina", "My routine is different now."]
      ],
      dialogue: {
        title: "Then and now",
        lines: [
          ["Ciara", "Is life in Cork very different from Rio?"],
          ["Luan", "Totally! In Rio I used to ride my motorcycle to work. Now I take the bus or walk."],
          ["Ciara", "Did you use to go to the beach a lot?"],
          ["Luan", "Every weekend! I really miss it. I didn't use to wear a jacket in December!"],
          ["Ciara", "Ha! And the food?"],
          ["Luan", "I used to have rice and beans every day. Now I eat a lot of sandwiches."],
          ["Ciara", "Are you used to the weather yet?"],
          ["Luan", "I'm getting used to it. I don't complain about the rain anymore!"]
        ],
        questions: [
          ["How did Luan use to go to work?", ["By motorcycle", "By bus", "On foot"], 0],
          ["What does he miss?", ["The beach", "His motorcycle", "His job"], 0],
          ["What did he use to eat every day?", ["Rice and beans", "Sandwiches", "Fish"], 0],
          ["Is he used to the weather?", ["He's getting used to it.", "Yes, completely.", "No, he hates it."], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I ___ to live in Rio. Now I live in Cork.", a: ["used"], tag: "used-to" },
        { t: "fill", q: "She didn't ___ to like coffee.", a: ["use"], tag: "used-to", ex: "Com <b>didn't</b> → <b>use to</b> (sem d)." },
        { t: "fill", q: "Did you ___ to play football?", a: ["use"], tag: "used-to" },
        { t: "fill", q: "There ___ to be a cinema on this street.", a: ["used"], tag: "used-to" },
        { t: "mc", q: "When I was a kid, I ___ to the beach every weekend.", o: ["used to go", "use to go", "used to going"], a: 0, tag: "used-to" },
        { t: "mc", q: "Last Saturday I ___ to the cinema. (uma vez)", o: ["went", "used to go", "use to go"], a: 0, tag: "used-to" },
        { t: "mc", q: "I don't smoke ___.", o: ["anymore", "yet", "still"], a: 0, tag: "used-to" },
        { t: "mc", q: "\"I'm used to the rain\" means:", o: ["I'm accustomed to it.", "I used to like rain.", "I use the rain."], a: 0, tag: "used-to" },
        { t: "fix", q: "I use to work in a bank.", a: ["I used to work in a bank."], tag: "used-to" },
        { t: "fix", q: "Did you used to live here?", a: ["Did you use to live here?"], tag: "used-to" },
        { t: "fix", q: "I used to working at night.", a: ["I used to work at night.", "I'm used to working at night."], tag: "used-to" },
        { t: "order", w: ["I", "used", "to", "ride", "a", "motorcycle."], tag: "used-to" },
        { t: "order", w: ["I'm", "getting", "used", "to", "the", "accent."], tag: "used-to" },
        { t: "lmc", say: "My grandmother used to make bread every morning, but nowadays nobody in the family bakes.", q: "Who used to make bread?", o: ["The grandmother", "Everyone in the family", "Nobody"], a: 0, tag: "listen" },
        { t: "dict", say: "I used to live in Rio.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I used to ride my motorcycle to work.",
          "Now I take the bus.",
          "I didn't use to wear a jacket in December.",
          "Did you use to play football?",
          "I'm getting used to the weather.",
          "I don't complain about the rain anymore."
        ],
        task: "Compare em 60 segundos sua vida há 10 anos com a de hoje: o que você costumava fazer e não faz mais, o que mudou e com o que está se acostumando."
      },
      writing: {
        prompt: "Escreva 6 frases comparando sua vida no Rio com sua vida (futura) em Cork. Use used to, didn't use to, now / nowadays e be/get used to.",
        min: 6,
        checks: [["Usou used to + verbo", "\\bused to \\w+"], ["Usou didn't use to", "\\b(didn't|did not|never) use(d)? to\\b"], ["Usou now / nowadays / anymore", "\\b(now|nowadays|anymore|any more)\\b"]],
        avoid: [["Não usar \"use to\" na afirmativa (I use to)", "\\b(I|you|we|they|he|she) use to\\b"], ["Não usar \"didn't used to\"", "\\bdidn't used to\\b"]],
        model: "In Rio, I used to ride my motorcycle to work. I used to go to the beach every weekend. I didn't use to wear a coat. Now I'm going to take the bus in Cork. I don't think I'll go to the beach very often anymore! I'll have to get used to the rain and the cold."
      },
      test: [
        { t: "fill", q: "My father ___ to smoke, but he stopped.", a: ["used"], tag: "used-to" },
        { t: "fill", q: "We didn't ___ to have a car.", a: ["use"], tag: "used-to" },
        { t: "fill", q: "I still haven't got ___ to driving on the left. (acostumado)", a: ["used"], tag: "used-to" },
        { t: "mc", q: "___ you use to live near the beach?", o: ["Did", "Do", "Were"], a: 0, tag: "used-to" },
        { t: "mc", q: "She used to ___ in a hospital.", o: ["work", "working", "works"], a: 0, tag: "used-to" },
        { t: "mc", q: "I ___ to Kinsale twice last month.", o: ["went", "used to go", "use to go"], a: 0, tag: "used-to" },
        { t: "mc", q: "He's from Cork, so he's used to ___ rain.", o: ["the", "having the", "have"], a: 0, tag: "used-to" },
        { t: "mc", q: "I ___ like vegetables, but now I love them.", o: ["didn't use to", "didn't used to", "don't used to"], a: 0, tag: "used-to" },
        { t: "fix", q: "When I was young I use to play tennis.", a: ["When I was young I used to play tennis.", "When I was young, I used to play tennis."], tag: "used-to" },
        { t: "fix", q: "I didn't used to like fish.", a: ["I didn't use to like fish.", "I did not use to like fish."], tag: "used-to" },
        { t: "fix", q: "There used to have a bank here.", a: ["There used to be a bank here."], tag: "used-to" },
        { t: "order", w: ["Did", "you", "use", "to", "live", "here?"], tag: "used-to" },
        { t: "order", w: ["I", "don't", "work", "there", "anymore."], tag: "used-to" },
        { t: "lmc", say: "This building used to be a factory. Now it's a hotel with a great restaurant.", q: "What is the building now?", o: ["A hotel", "A factory", "A school"], a: 0, tag: "listen" },
        { t: "lmc", say: "I used to hate the cold, but I'm used to it now. I even go swimming in the sea in winter!", q: "How does the speaker feel about the cold now?", o: ["Used to it", "Still hates it", "Never felt cold"], a: 0, tag: "listen" },
        { t: "dict", say: "I'm getting used to it.", a: ["I am getting used to it."], tag: "listen" }
      ]
    },

    /* ===================== A2+.6 VERB + -ING OR TO ===================== */
    {
      title: "Verb + -ing or to: remember, stop, try",
      goal: "Use verb patterns correctly, including verbs that change meaning: \"I stopped smoking\" vs \"I stopped to smoke\".",
      grammar:
        "<h2>Review: two groups</h2>" +
        '<div class="table-wrap"><table><tr><th>+ to + verb</th><th>+ -ing</th></tr>' +
        "<tr><td>want, need, would like, decide, hope, plan, promise, agree, offer, refuse, manage, afford, learn, forget (to do)</td>" +
        "<td>enjoy, finish, mind, avoid, keep, suggest, consider, miss, practise, can't stand, feel like, look forward to</td></tr></table></div>" +
        "<p><i>I can't <b>afford to</b> buy a car. I <b>managed to</b> find a room. I'm <b>looking forward to seeing</b> you! I <b>feel like going</b> out.</i></p>" +
        "<h2>Verbs that change meaning</h2>" +
        '<div class="table-wrap"><table><tr><th>Verb</th><th>+ -ing</th><th>+ to</th></tr>' +
        "<tr><td><b>stop</b></td><td>parar de: <i>I <b>stopped smoking</b>.</i></td><td>parar para: <i>I <b>stopped to buy</b> a coffee.</i></td></tr>" +
        "<tr><td><b>remember</b></td><td>lembrar de algo passado: <i>I <b>remember meeting</b> her.</i></td><td>lembrar de fazer: <i><b>Remember to lock</b> the door!</i></td></tr>" +
        "<tr><td><b>forget</b></td><td>esquecer algo passado: <i>I'll never <b>forget seeing</b> the cliffs.</i></td><td>esquecer de fazer: <i>I <b>forgot to pay</b> the bill.</i></td></tr>" +
        "<tr><td><b>try</b></td><td>experimentar: <i><b>Try turning</b> it off and on.</i></td><td>esforçar-se: <i>I'm <b>trying to understand</b> the accent.</i></td></tr></table></div>" +
        "<h3>Both, same meaning</h3><p><b>like, love, hate, start, begin, continue</b>: <i>It started <b>to rain</b> = It started <b>raining</b>.</i></p>" +
        "<h3>Purpose: to</h3><p>Para dizer o motivo: <i>I came to Ireland <b>to learn</b> English.</i> (não “for learn”)</p>",
      examples: [
        "I came to Cork to improve my English.",
        "I can't afford to buy a car right now.",
        "I'm looking forward to starting my new job.",
        "Remember to put the bins out!",
        "I stopped to get a coffee on the way.",
        "Have you tried restarting the router?"
      ],
      pronunciation: "<b>looking forward to</b> = “lúkin-fór-uârd-tu”. Expressão muito usada em e-mails: <i>I look forward to hearing from you.</i> <b>I can't stand it</b> = não suporto.",
      phrases: [
        ["I'm looking forward to it!", "Estou ansioso por isso!"],
        ["Remember to lock the door.", "Lembre de trancar a porta."],
        ["I can't afford it.", "Não tenho dinheiro pra isso."],
        ["I don't feel like going out.", "Não estou a fim de sair."],
        ["Try switching it off and on again.", "Tenta desligar e ligar de novo."]
      ],
      vocab: [
        ["afford", "ter dinheiro para", "I can't afford it."],
        ["manage to", "conseguir", "I managed to fix it."],
        ["refuse", "recusar", "He refused to pay."],
        ["agree", "concordar", "She agreed to help."],
        ["avoid", "evitar", "Avoid the city centre at five."],
        ["suggest", "sugerir", "I suggest taking the train."],
        ["consider", "considerar", "I'm considering moving."],
        ["look forward to", "aguardar ansiosamente", "I look forward to meeting you."],
        ["feel like", "estar a fim de", "I feel like pizza."],
        ["can't stand", "não suportar", "I can't stand waiting."],
        ["keep", "continuar (repetidamente)", "It keeps raining!"],
        ["practise", "praticar", "I practise speaking every day."],
        ["remember", "lembrar", "Remember to call him."],
        ["improve", "melhorar", "I want to improve my English."]
      ],
      dialogue: {
        title: "A busy morning",
        lines: [
          ["Tom", "Morning! Did you remember to put the bins out?"],
          ["Luan", "Oh no, I forgot to do it! I'll do it now."],
          ["Tom", "Too late, the truck has gone. Don't worry. Do you feel like getting a coffee?"],
          ["Luan", "I'd love to, but I'm trying to save money. I can't afford to spend much."],
          ["Tom", "Fair enough. Are you still looking for a job?"],
          ["Luan", "Yes. I managed to get an interview tomorrow. I'm really looking forward to it."],
          ["Tom", "Deadly! Try to relax and remember to bring your CV."],
          ["Luan", "I will. I'll stop to print it on the way."]
        ],
        questions: [
          ["What did Luan forget to do?", ["Put the bins out", "Buy coffee", "Print his CV"], 0],
          ["Why doesn't he want a coffee?", ["He's trying to save money.", "He doesn't like coffee.", "He's late."], 0],
          ["What has he managed to get?", ["An interview", "A job", "A new room"], 0],
          ["What will he stop to do on the way?", ["Print his CV", "Buy a coffee", "Take the bins out"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "I enjoy ___ new people.", o: ["meeting", "to meet", "meet"], a: 0, tag: "ger-inf" },
        { t: "mc", q: "We decided ___ a car.", o: ["to rent", "renting", "rent"], a: 0, tag: "ger-inf" },
        { t: "mc", q: "I'm looking forward to ___ you.", o: ["seeing", "see", "to see"], a: 0, tag: "ger-inf", ex: "<b>look forward to</b> + <b>-ing</b> (to aqui é preposição)." },
        { t: "mc", q: "He stopped ___. He doesn't smoke now.", o: ["smoking", "to smoke", "smoke"], a: 0, tag: "ger-inf" },
        { t: "mc", q: "On the way home, I stopped ___ some milk.", o: ["to buy", "buying", "buy"], a: 0, tag: "ger-inf", ex: "Parou <b>para</b> comprar → <b>stop to</b>." },
        { t: "mc", q: "Remember ___ the door when you leave!", o: ["to lock", "locking", "lock"], a: 0, tag: "ger-inf" },
        { t: "mc", q: "I came to Ireland ___ English.", o: ["to learn", "for learn", "for learning to"], a: 0, tag: "ger-inf" },
        { t: "fill", q: "I can't afford ___ a new phone. (buy)", a: ["to buy"], tag: "ger-inf" },
        { t: "fill", q: "Would you mind ___ the window? (open)", a: ["opening"], tag: "ger-inf" },
        { t: "fill", q: "I forgot ___ the rent! (pay)", a: ["to pay"], tag: "ger-inf" },
        { t: "fix", q: "I suggest to take the train.", a: ["I suggest taking the train."], tag: "ger-inf" },
        { t: "fix", q: "She managed finding a room.", a: ["She managed to find a room."], tag: "ger-inf" },
        { t: "order", w: ["I", "don't", "feel", "like", "going", "out."], tag: "ger-inf" },
        { t: "lmc", say: "If the internet doesn't work, try switching the router off for thirty seconds.", q: "What should you try?", o: ["Switching the router off", "Calling the company", "Buying a new router"], a: 0, tag: "listen" },
        { t: "dict", say: "I'm looking forward to it.", a: ["I am looking forward to it."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I came to Cork to improve my English.",
          "I can't afford to buy a car.",
          "I'm looking forward to starting my new job.",
          "Remember to put the bins out.",
          "I stopped to get a coffee on the way.",
          "I don't feel like going out tonight."
        ],
        task: "Fale 60 segundos: por que você vai para Cork (to + verbo), o que você está ansioso para fazer (looking forward to -ing), o que você evita (avoid -ing) e algo que você parou de fazer (stopped -ing)."
      },
      writing: {
        prompt: "Escreva um e-mail curto (6 frases) para a escola de inglês em Cork antes de chegar. Use pelo menos 3 verbos com to e 3 com -ing (would like to, hope to, look forward to -ing, enjoy -ing...).",
        min: 6,
        checks: [["Verbo + to (want/would like/hope/plan/decide...)", "\\b(want|would like|'d like|hope|plan|decided|need|manage|afford|agree|promise) to \\w+"], ["Verbo + -ing (enjoy/mind/avoid/finish/suggest...)", "\\b(enjoy|mind|avoid|finish|finished|suggest|consider|miss|practise|practice|keep) \\w+ing\\b"], ["look forward to + -ing", "\\blook(ing)? forward to \\w+ing\\b"]],
        avoid: [["Não usar \"for + verbo\" para finalidade (for learn)", "\\bfor (learn|study|improve|work|practise|practice|meet)\\b"], ["Não usar \"look forward to + verbo básico\"", "\\bforward to (meet|see|hear|start|study)\\b"]],
        model: "Dear Ms Murphy, I'm writing to confirm my place on the General English course. I decided to come to Cork to improve my speaking. I hope to reach B1 by the end of the year. I enjoy talking to people and I don't mind studying in the mornings. Could you suggest a good area to live in? I look forward to hearing from you. Best regards, Luan"
      },
      test: [
        { t: "mc", q: "I don't mind ___ on Sundays.", o: ["working", "to work", "work"], a: 0, tag: "ger-inf" },
        { t: "mc", q: "She refused ___ the extra charge.", o: ["to pay", "paying", "pay"], a: 0, tag: "ger-inf" },
        { t: "mc", q: "I'll never forget ___ the Cliffs of Moher for the first time.", o: ["seeing", "to see", "see"], a: 0, tag: "ger-inf" },
        { t: "mc", q: "I'm trying ___ the Cork accent.", o: ["to understand", "understanding", "understand"], a: 0, tag: "ger-inf" },
        { t: "mc", q: "It keeps ___! (não para de chover)", o: ["raining", "to rain", "rain"], a: 0, tag: "ger-inf" },
        { t: "mc", q: "We went to the shop ___ bread.", o: ["to buy", "for buy", "buying"], a: 0, tag: "ger-inf" },
        { t: "fill", q: "Avoid ___ the bus at rush hour. (take)", a: ["taking"], tag: "ger-inf" },
        { t: "fill", q: "I managed ___ a cheap flight. (find)", a: ["to find"], tag: "ger-inf" },
        { t: "fill", q: "I look forward to ___ from you. (hear)", a: ["hearing"], tag: "ger-inf" },
        { t: "fix", q: "I enjoy to walk by the river.", a: ["I enjoy walking by the river."], tag: "ger-inf" },
        { t: "fix", q: "He promised calling me.", a: ["He promised to call me."], tag: "ger-inf" },
        { t: "fix", q: "I came here for study English.", a: ["I came here to study English."], tag: "ger-inf" },
        { t: "order", w: ["Remember", "to", "bring", "your", "CV."], tag: "ger-inf" },
        { t: "lmc", say: "I stopped eating meat two years ago, so I'll have the vegetarian option, please.", q: "Does the speaker eat meat?", o: ["No", "Yes", "Only fish"], a: 0, tag: "listen" },
        { t: "lmc", say: "Sorry I'm late. I stopped to get petrol and there was a huge queue.", q: "Why is he late?", o: ["He stopped for petrol.", "He stopped driving.", "His car broke down."], a: 0, tag: "listen" },
        { t: "dict", say: "I can't afford it.", a: ["I cannot afford it."], tag: "listen" }
      ]
    },

    /* ===================== A2+.7 PHRASAL VERBS ===================== */
    {
      title: "Everyday phrasal verbs",
      goal: "Understand and use the phrasal verbs Irish people use all the time: get on, pick up, sort out, run out of, look after...",
      grammar:
        "<h2>What is a phrasal verb?</h2>" +
        "<p>Verb + small word (on, off, up, out...) = a <b>new meaning</b>. Natives prefer them to formal verbs: <i>find out</i> (not “discover”), <i>put off</i> (not “postpone”).</p>" +
        "<h2>The essential list</h2>" +
        '<div class="table-wrap"><table><tr><th>Phrasal verb</th><th>Meaning</th><th>Example</th></tr>' +
        "<tr><td>get up / wake up</td><td>levantar / acordar</td><td>I get up at seven.</td></tr>" +
        "<tr><td>get on / get off</td><td>subir / descer (ônibus, trem)</td><td>Get off at the next stop.</td></tr>" +
        "<tr><td>pick up</td><td>buscar, pegar</td><td>I'll pick you up at eight.</td></tr>" +
        "<tr><td>drop off</td><td>deixar (alguém/algo)</td><td>Can you drop me off in town?</td></tr>" +
        "<tr><td>look for</td><td>procurar</td><td>I'm looking for a job.</td></tr>" +
        "<tr><td>look after</td><td>cuidar de</td><td>Can you look after my plants?</td></tr>" +
        "<tr><td>find out</td><td>descobrir</td><td>I found out the price.</td></tr>" +
        "<tr><td>fill in / fill out</td><td>preencher</td><td>Fill in this form.</td></tr>" +
        "<tr><td>turn on / turn off</td><td>ligar / desligar</td><td>Turn off the heating.</td></tr>" +
        "<tr><td>turn up</td><td>aparecer, chegar</td><td>He didn't turn up.</td></tr>" +
        "<tr><td>run out of</td><td>ficar sem, acabar</td><td>We've run out of milk.</td></tr>" +
        "<tr><td>sort out</td><td>resolver, organizar</td><td>I'll sort it out.</td></tr>" +
        "<tr><td>give up</td><td>desistir, parar</td><td>Don't give up!</td></tr>" +
        "<tr><td>put off</td><td>adiar</td><td>Let's put off the meeting.</td></tr>" +
        "<tr><td>get on with</td><td>dar-se bem com</td><td>I get on well with my housemates.</td></tr>" +
        "<tr><td>hang out</td><td>passar tempo, sair com</td><td>We hang out at the weekend.</td></tr></table></div>" +
        "<h3>Where does the object go?</h3><p>Com muitos phrasal verbs o objeto pode ir no meio ou no fim: <i>Turn <b>the TV</b> off / Turn off <b>the TV</b></i>. Mas um <b>pronome</b> vai sempre no meio: <i>Turn <b>it</b> off</i> (não “turn off it”). <i>Pick <b>me</b> up</i>.</p>",
      examples: [
        "I'll pick you up at the airport.",
        "We've run out of milk again.",
        "Don't worry, I'll sort it out.",
        "I get on really well with my manager.",
        "Can you turn the heating off, please? Turn it off.",
        "I found out that the bus doesn't run on Sundays."
      ],
      pronunciation: "Em phrasal verbs, a força vai na partícula: get <b>UP</b>, pick <b>UP</b>, sort <b>OUT</b>. Na fala elas se juntam: “pi-kâ-pâp” (pick you up). Em Cork: <b>Sort it out there</b> = Resolve isso aí.",
      phrases: [
        ["I'll sort it out.", "Eu resolvo."],
        ["We've run out of milk.", "Acabou o leite."],
        ["Can you pick me up?", "Pode me buscar?"],
        ["Don't give up!", "Não desista!"],
        ["He didn't turn up.", "Ele não apareceu."]
      ],
      vocab: [
        ["pick up", "buscar", "I'll pick you up at six."],
        ["drop off", "deixar", "Drop me off at the corner."],
        ["look after", "cuidar de", "She looks after children."],
        ["find out", "descobrir", "I found out today."],
        ["turn up", "aparecer", "Only five people turned up."],
        ["run out of", "acabar (estoque)", "We ran out of bread."],
        ["sort out", "resolver", "Let's sort out the bills."],
        ["give up", "desistir", "I gave up smoking."],
        ["put off", "adiar", "Don't put it off!"],
        ["get on with", "dar-se bem", "I get on with everyone."],
        ["hang out", "sair, passar tempo", "Let's hang out on Friday."],
        ["turn off", "desligar", "Turn off the lights."],
        ["fill in", "preencher", "Fill in the form."],
        ["look for", "procurar", "I'm looking for my keys."]
      ],
      dialogue: {
        title: "A message from a housemate",
        lines: [
          ["Ciara", "Luan, we've run out of milk and bread. Can you pick some up on the way home?"],
          ["Luan", "Sure. Anything else?"],
          ["Ciara", "Also, the landlord didn't turn up to fix the shower again."],
          ["Luan", "Again? I'll call him and sort it out."],
          ["Ciara", "Thanks. And can you look after my cat this weekend? I'm going home to Kerry."],
          ["Luan", "No problem. When are you leaving?"],
          ["Ciara", "My brother is picking me up on Friday at six. He can drop you off in town if you want."],
          ["Luan", "Deadly, thanks!"]
        ],
        questions: [
          ["What have they run out of?", ["Milk and bread", "Coffee", "Toilet paper"], 0],
          ["What didn't the landlord do?", ["He didn't turn up to fix the shower.", "He didn't pay.", "He didn't call."], 0],
          ["What does Ciara ask Luan to do at the weekend?", ["Look after her cat", "Clean the house", "Go to Kerry"], 0],
          ["Who is picking Ciara up?", ["Her brother", "Luan", "The landlord"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "We have no more milk. We've ___ milk.", o: ["run out of", "given up", "put off"], a: 0, tag: "phrasal" },
        { t: "mc", q: "Can you ___ my dog while I'm away?", o: ["look after", "look for", "look up"], a: 0, tag: "phrasal" },
        { t: "mc", q: "He promised to come, but he didn't ___.", o: ["turn up", "turn off", "get up"], a: 0, tag: "phrasal" },
        { t: "mc", q: "The meeting is ___ until next week. (adiada)", o: ["put off", "picked up", "found out"], a: 0, tag: "phrasal" },
        { t: "mc", q: "I ___ well with my housemates.", o: ["get on", "get off", "get up"], a: 0, tag: "phrasal" },
        { t: "fill", q: "I'll pick you ___ at the station.", a: ["up"], tag: "phrasal" },
        { t: "fill", q: "Don't give ___! You can do it.", a: ["up"], tag: "phrasal" },
        { t: "fill", q: "I need to find ___ the price.", a: ["out"], tag: "phrasal" },
        { t: "fill", q: "Please fill ___ this form.", a: [["in", "out"]], tag: "phrasal" },
        { t: "fill", q: "Get ___ the bus at Patrick Street. (descer)", a: ["off"], tag: "phrasal" },
        { t: "fix", q: "The TV is on. Please turn off it.", a: ["The TV is on. Please turn it off."], tag: "phrasal", ex: "Pronome vai no meio: <b>turn it off</b>." },
        { t: "fix", q: "Can you pick up me at six?", a: ["Can you pick me up at six?"], tag: "phrasal" },
        { t: "order", w: ["I'll", "sort", "it", "out."], tag: "phrasal" },
        { t: "lmc", say: "Only three people turned up to the meeting, so we put it off until Thursday.", q: "When is the meeting now?", o: ["Thursday", "Today", "It's cancelled"], a: 0, tag: "listen" },
        { t: "dict", say: "We've run out of milk.", a: ["We have run out of milk."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I'll pick you up at the airport.",
          "We've run out of milk again.",
          "Don't worry, I'll sort it out.",
          "I get on really well with my housemates.",
          "Can you turn it off, please?",
          "He didn't turn up."
        ],
        task: "Conte em 60 segundos como foi um dia cheio usando pelo menos 6 phrasal verbs: get up, pick up, drop off, run out of, sort out, turn off..."
      },
      writing: {
        prompt: "Escreva uma mensagem (6 frases) para seu colega de casa sobre as tarefas da semana. Use pelo menos 5 phrasal verbs diferentes.",
        min: 6,
        checks: [["Phrasal verb 1-2 (pick up, drop off, look after, find out)", "\\b(pick|picked|picking) (\\w+ )?up\\b|\\bdrop(ped)? (\\w+ )?off\\b|\\blook(ing)? after\\b|\\bfound out|\\bfind out\\b"], ["Phrasal verb 3 (run out of, sort out, give up, put off)", "\\bran out of|\\brun out of|\\bsort(ed)? (\\w+ )?out|\\bgive up|\\bput (\\w+ )?off"], ["Phrasal verb 4 (turn on/off/up, fill in, get on, hang out)", "\\bturn(ed)? (\\w+ )?(on|off|up)\\b|\\bfill (\\w+ )?in\\b|\\bget on\\b|\\bhang out\\b"]],
        avoid: [["Pronome no meio (turn it off, não turn off it)", "\\b(turn|pick|sort|put|drop|fill) (off|up|out|in) (it|me|him|her|them|us)\\b"]],
        model: "Hi Tom! We've run out of washing-up liquid, so can you pick some up? I'll sort out the bills this week. The landlord is going to turn up on Thursday to fix the shower. Please remember to turn the heating off when you go out. I'm looking after Ciara's cat this weekend, so don't let him out! Let's hang out on Saturday night."
      },
      test: [
        { t: "mc", q: "I ___ smoking last year. (parei de vez)", o: ["gave up", "put off", "ran out"], a: 0, tag: "phrasal" },
        { t: "mc", q: "Can you ___ me ___ at the corner? (deixar)", o: ["drop / off", "pick / up", "turn / off"], a: 0, tag: "phrasal" },
        { t: "mc", q: "I'm ___ my keys. Have you seen them?", o: ["looking for", "looking after", "finding out"], a: 0, tag: "phrasal" },
        { t: "mc", q: "\"Hang out\" means:", o: ["spend time together", "hang clothes", "go out of the house alone"], a: 0, tag: "phrasal" },
        { t: "mc", q: "I'll ___ the problem tomorrow.", o: ["sort out", "give up", "turn up"], a: 0, tag: "phrasal" },
        { t: "fill", q: "We ran ___ of petrol on the motorway.", a: ["out"], tag: "phrasal" },
        { t: "fill", q: "Turn ___ the lights when you leave.", a: ["off"], tag: "phrasal" },
        { t: "fill", q: "I found ___ that my flight was cancelled.", a: ["out"], tag: "phrasal" },
        { t: "fill", q: "Do you get ___ with your boss?", a: ["on"], tag: "phrasal" },
        { t: "fix", q: "Please fill in it.", a: ["Please fill it in.", "Please fill it out."], tag: "phrasal" },
        { t: "fix", q: "I'll look after of the children.", a: ["I'll look after the children.", "I will look after the children."], tag: "phrasal" },
        { t: "fix", q: "Don't put off it!", a: ["Don't put it off!", "Do not put it off!"], tag: "phrasal" },
        { t: "order", w: ["Can", "you", "pick", "me", "up?"], tag: "phrasal" },
        { t: "lmc", say: "My sister looks after my kids on Tuesdays, so I can work late.", q: "Who looks after the kids on Tuesdays?", o: ["The sister", "The speaker", "A babysitter"], a: 0, tag: "listen" },
        { t: "lmc", say: "We've run out of the blue jumpers, but we'll get more in on Monday.", q: "When will the jumpers be available?", o: ["Monday", "Today", "Never"], a: 0, tag: "listen" },
        { t: "dict", say: "I'll sort it out.", a: ["I will sort it out."], tag: "listen" }
      ]
    },

    /* ===================== A2+.8 IRISH ENGLISH ===================== */
    {
      title: "Irish English expressions",
      goal: "Understand the English people actually speak in Cork: grand, craic, your man, I will yeah, giving out, and the Irish way of saying things.",
      grammar:
        "<h2>Words you will hear every day</h2>" +
        '<div class="table-wrap"><table><tr><th>Irish English</th><th>Meaning</th></tr>' +
        "<tr><td><b>grand</b></td><td>fine, okay (not “great”!): <i>How are you? — Grand.</i></td></tr>" +
        "<tr><td><b>the craic</b> (“crack”)</td><td>fun, news, atmosphere: <i>What's the craic? The craic was mighty.</i></td></tr>" +
        "<tr><td><b>How's it going? / What's the story?</b></td><td>How are you?</td></tr>" +
        "<tr><td><b>your man / your one</b></td><td>that man / that woman: <i>Your man at the bar is from Kerry.</i></td></tr>" +
        "<tr><td><b>giving out</b></td><td>complaining, scolding: <i>My boss was giving out to me.</i></td></tr>" +
        "<tr><td><b>I will, yeah</b></td><td>sarcasm = I definitely won't!</td></tr>" +
        "<tr><td><b>Thanks a million</b></td><td>thanks a lot</td></tr>" +
        "<tr><td><b>savage / deadly / class</b></td><td>excellent (Cork loves “deadly” and “langer”)</td></tr>" +
        "<tr><td><b>langer</b> (Cork)</td><td>idiot (between friends, joking)</td></tr>" +
        "<tr><td><b>gas</b></td><td>funny: <i>He's gas!</i></td></tr>" +
        "<tr><td><b>press</b></td><td>cupboard (armário): <i>The cups are in the press.</i></td></tr>" +
        "<tr><td><b>messages</b></td><td>shopping (old-fashioned): <i>I'm going to get the messages.</i></td></tr>" +
        "<tr><td><b>banjaxed</b></td><td>broken: <i>The washing machine is banjaxed.</i></td></tr>" +
        "<tr><td><b>Go way!</b></td><td>No way! / Really?!</td></tr>" +
        "<tr><td><b>No bother</b></td><td>No problem</td></tr></table></div>" +
        "<h2>Irish grammar habits</h2><ul>" +
        "<li><b>after + -ing</b> = just did: <i>I'm <b>after eating</b></i> = I've just eaten.</li>" +
        "<li><b>So</b> at the end: <i>I'll see you tomorrow, <b>so</b>.</i> (= então, ok)</li>" +
        "<li>Answering with the verb instead of yes/no: <i>Are you coming? — <b>I am.</b> / Did you eat? — <b>I did.</b></i></li>" +
        "<li><b>Will you have a cup of tea?</b> = offer (diga “I will, thanks” ou “Go on, so”).</li>" +
        "<li><b>yous / ye</b> = you (plural): <i>Are ye coming?</i></li></ul>" +
        '<div class="tip">Entenda tudo, mas use com moderação. Grand, craic, no bother e thanks a million soam naturais vindos de você. “Langer” só entre amigos!</div>',
      examples: [
        "How's it going? — Grand, thanks. And yourself?",
        "What's the craic? Any news?",
        "Your man over there is my manager.",
        "I'm after finishing my shift.",
        "The heater is banjaxed again.",
        "Thanks a million! — No bother."
      ],
      pronunciation: "O sotaque de Cork é “cantado”: a voz sobe e desce muito, e eles falam rápido. <b>Th</b> vira “t/d”: <i>three</i> = “tree”, <i>that</i> = “dat”. <b>Craic</b> soa exatamente como “crack”. <b>Like</b> aparece no fim das frases: <i>It's cold, like.</i>",
      phrases: [
        ["What's the craic?", "E aí, quais as novidades?"],
        ["Grand, thanks. And yourself?", "Tudo certo, e você?"],
        ["No bother.", "Sem problema."],
        ["Go way!", "Não acredito!"],
        ["I'll see you tomorrow, so.", "Até amanhã, então."]
      ],
      vocab: [
        ["grand", "tudo bem, ok", "It's grand."],
        ["the craic", "a diversão / as novidades", "The craic was great."],
        ["your man", "aquele cara", "Your man at the door."],
        ["your one", "aquela mulher", "Your one from the shop."],
        ["giving out", "reclamando, dando bronca", "She was giving out about the bus."],
        ["deadly", "excelente", "That's deadly!"],
        ["gas", "engraçado", "He's gas!"],
        ["press", "armário", "It's in the press."],
        ["banjaxed", "quebrado", "My phone is banjaxed."],
        ["no bother", "sem problema", "No bother at all."],
        ["thanks a million", "muito obrigado", "Thanks a million!"],
        ["I'm after eating", "acabei de comer", "I'm after eating, thanks."],
        ["ye", "vocês", "Are ye coming?"],
        ["go way", "não acredito", "Go way! Really?"]
      ],
      dialogue: {
        title: "At the pub with colleagues",
        lines: [
          ["Sean", "Luan! What's the craic?"],
          ["Luan", "Grand, thanks. And yourself?"],
          ["Sean", "Not bad. I'm after finishing a double shift. Will you have a pint?"],
          ["Luan", "I will, thanks a million."],
          ["Sean", "No bother. Do you see your man at the bar? He's the new chef."],
          ["Luan", "Is he? Go way! He looks very young."],
          ["Sean", "He's gas. Very funny. But the boss was giving out to him today, the oven is banjaxed."],
          ["Luan", "Ha! Right so, cheers!"]
        ],
        questions: [
          ["How is Luan?", ["Fine", "Tired", "Sick"], 0],
          ["What has Sean just done?", ["Finished a double shift", "Eaten dinner", "Started work"], 0],
          ["Who is \"your man at the bar\"?", ["The new chef", "The boss", "Sean's brother"], 0],
          ["What is broken?", ["The oven", "The fridge", "The bar"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "\"How are you?\" — \"Grand.\" means:", o: ["I'm fine.", "I'm amazing.", "I'm big."], a: 0, tag: "irish" },
        { t: "mc", q: "\"What's the craic?\" means:", o: ["What's new? / How are things?", "What's broken?", "What's the price?"], a: 0, tag: "irish" },
        { t: "mc", q: "\"Your man\" means:", o: ["that man (we're talking about)", "your husband", "your boss"], a: 0, tag: "irish" },
        { t: "mc", q: "\"I'm after eating\" means:", o: ["I've just eaten.", "I'm going to eat.", "I'm looking for food."], a: 0, tag: "irish" },
        { t: "mc", q: "\"The washing machine is banjaxed\":", o: ["It's broken.", "It's new.", "It's full."], a: 0, tag: "irish" },
        { t: "mc", q: "\"She was giving out to me\":", o: ["She was complaining at me.", "She was giving me presents.", "She was leaving."], a: 0, tag: "irish" },
        { t: "mc", q: "\"Clean the kitchen? I will, yeah.\" (sarcastic) means:", o: ["I definitely won't.", "Yes, I will.", "Maybe later."], a: 0, tag: "irish" },
        { t: "mc", q: "\"The cups are in the press\":", o: ["in the cupboard", "in the newspaper", "in the dishwasher"], a: 0, tag: "irish" },
        { t: "mc", q: "\"He's gas!\" means:", o: ["He's very funny.", "He's dangerous.", "He's tired."], a: 0, tag: "irish" },
        { t: "mc", q: "Someone says \"Thanks a million!\". You answer:", o: ["No bother.", "A million what?", "Grand craic."], a: 0, tag: "irish" },
        { t: "mc", q: "\"Are ye coming?\" is asking:", o: ["more than one person", "only one person", "nobody"], a: 0, tag: "irish" },
        { t: "lmc", say: "Ah, I'm after missing the bus. Typical!", q: "What happened?", o: ["She has just missed the bus.", "She's going to take the bus.", "The bus is late."], a: 0, tag: "listen" },
        { t: "lmc", say: "Will you have a cup of tea? — Go on so, I will.", q: "Does the person want tea?", o: ["Yes", "No", "Coffee instead"], a: 0, tag: "listen" },
        { t: "dict", say: "Grand, thanks. And yourself?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "What's the craic?",
          "Grand, thanks. And yourself?",
          "Thanks a million!",
          "No bother at all.",
          "I'm after finishing my shift.",
          "I'll see you tomorrow, so."
        ],
        task: "Simule uma conversa no pub (60 segundos): cumprimente à irlandesa, responda que está \"grand\", conte que acabou de terminar algo (I'm after...), aceite uma bebida (I will, thanks) e se despeça (See you tomorrow, so)."
      },
      writing: {
        prompt: "Escreva um diálogo curto (6 falas) entre você e um colega irlandês no trabalho, usando pelo menos 5 expressões irlandesas desta aula.",
        min: 6,
        checks: [["Usou grand ou craic", "\\b(grand|craic)\\b"], ["Usou no bother / thanks a million", "\\b(no bother|thanks a million)\\b"], ["Usou after + -ing ou your man/one", "\\bafter \\w+ing\\b|\\byour (man|one)\\b"], ["Usou outra expressão (deadly, gas, banjaxed, giving out, go way, so no fim)", "\\b(deadly|gas|banjaxed|giving out|go way|savage|class)\\b|, so[.!?]"]],
        model: "Sean: What's the craic, Luan?\nLuan: Grand, thanks. I'm after finishing my shift.\nSean: Deadly. Did you see your man from the kitchen? He's gas.\nLuan: I did! The boss was giving out to him, the oven is banjaxed again.\nSean: Typical. Will you have a coffee?\nLuan: I will, thanks a million. No bother if not, so!"
      },
      test: [
        { t: "mc", q: "\"Grand\" in Ireland usually means:", o: ["fine / okay", "enormous", "fantastic"], a: 0, tag: "irish" },
        { t: "mc", q: "\"The craic was mighty\":", o: ["It was great fun.", "It was very loud.", "It was broken."], a: 0, tag: "irish" },
        { t: "mc", q: "\"Your one from the shop\":", o: ["that woman from the shop", "your shop", "the first shop"], a: 0, tag: "irish" },
        { t: "mc", q: "\"I'm after finishing it\":", o: ["I've just finished it.", "I'll finish it later.", "I'm trying to finish it."], a: 0, tag: "irish" },
        { t: "mc", q: "\"My laptop is banjaxed\":", o: ["broken", "new", "slow but okay"], a: 0, tag: "irish" },
        { t: "mc", q: "\"Go way!\" expresses:", o: ["surprise", "anger", "goodbye"], a: 0, tag: "irish" },
        { t: "mc", q: "\"Stop giving out!\":", o: ["Stop complaining!", "Stop sharing!", "Stop leaving!"], a: 0, tag: "irish" },
        { t: "mc", q: "\"Did you finish the report?\" — Irish answer:", o: ["I did.", "Yes, I finished.", "I'm finished it."], a: 0, tag: "irish" },
        { t: "mc", q: "\"No bother\" means:", o: ["No problem", "Don't bother me", "Nobody"], a: 0, tag: "irish" },
        { t: "mc", q: "Cork slang \"deadly\" means:", o: ["excellent", "dangerous", "boring"], a: 0, tag: "irish" },
        { t: "mc", q: "\"I'll do the washing up? I will, yeah.\" (sarcastic tone)", o: ["I won't do it.", "I'll do it now.", "I already did it."], a: 0, tag: "irish" },
        { t: "lmc", say: "Your man at the door says the place is full, so we'll go somewhere else, so.", q: "Who said the place is full?", o: ["The man at the door", "The speaker's friend", "The barman"], a: 0, tag: "listen" },
        { t: "lmc", say: "What's the story? I'm after hearing you got the job. Fair play to you!", q: "What has the speaker just heard?", o: ["You got the job.", "You lost the job.", "You're moving."], a: 0, tag: "listen" },
        { t: "lmc", say: "Ah, she's gas. She had the whole office laughing all day.", q: "What is she like?", o: ["Very funny", "Very angry", "Very quiet"], a: 0, tag: "listen" },
        { t: "dict", say: "Thanks a million!", tag: "listen" },
        { t: "dict", say: "What's the craic?", a: ["What is the craic?"], tag: "listen" }
      ]
    },

    /* ===================== A2+.9 COMPLAINING ===================== */
    {
      title: "Complaining and solving problems",
      goal: "Complain politely but firmly (broken heating, wrong bill, bad service) and negotiate a solution.",
      grammar:
        "<h2>The polite-but-firm formula</h2>" +
        "<ol><li><b>Soften</b>: <i>Sorry to bother you, but... / I'm afraid there's a problem with...</i></li>" +
        "<li><b>Explain</b> (facts, Present Perfect for recent problems): <i>The heating <b>has stopped</b> working. I<b>'ve been charged</b> twice.</i></li>" +
        "<li><b>Ask</b> politely (indirect = more polite): <i><b>Could you</b> send someone? <b>Would it be possible to</b> get a refund? <b>I was wondering if</b> you could...</i></li>" +
        "<li><b>Insist</b> if needed: <i>I understand, but... / I'd like to speak to the manager, please. / This is the third time I've called.</i></li></ol>" +
        "<h3>Problem language</h3><ul>" +
        "<li>Something broken: <i>It <b>doesn't work</b>. It's <b>not working</b>. It's <b>broken</b>. There's a <b>leak</b>.</i></li>" +
        "<li>Wrong thing: <i>This <b>isn't what I ordered</b>. There's a <b>mistake</b> on the bill. I've been <b>overcharged</b>.</i></li>" +
        "<li>Solutions: <b>refund</b> (reembolso), <b>exchange</b> (troca), <b>discount</b>, <b>repair / fix</b>, <b>replace</b>.</li></ul>" +
        "<h3>Polite request scale</h3><p><b>Fix it!</b> (rude) → Can you fix it? → <b>Could you</b> fix it, please? → <b>Would you mind</b> fixing it? → <b>I was wondering if you could</b> fix it. (mais educado)</p>" +
        "<h3>Taking a complaint (at work)</h3><p><i>I'm <b>so sorry</b> about that. <b>I'll</b> sort it out right away. <b>Let me</b> check. Would you like a refund or an exchange?</i></p>",
      examples: [
        "Sorry to bother you, but the heating has stopped working.",
        "I'm afraid there's a mistake on my bill.",
        "I've been charged twice for the same thing.",
        "Could you send someone to fix it, please?",
        "Would it be possible to get a refund?",
        "This is the third time I've called about this."
      ],
      pronunciation: "Tom é tudo: fale devagar, com voz calma, e use <b>please</b>. <b>I'm afraid</b> (“âi-fréid”) = infelizmente (não é medo). Irlandeses evitam conflito direto: <i>It's not ideal, now</i> = é bem ruim.",
      phrases: [
        ["Sorry to bother you, but...", "Desculpe incomodar, mas..."],
        ["I'm afraid there's a problem with...", "Infelizmente há um problema com..."],
        ["Would it be possible to...?", "Seria possível...?"],
        ["I'd like to speak to the manager, please.", "Gostaria de falar com o gerente."],
        ["When can I expect it to be fixed?", "Quando posso esperar o conserto?"]
      ],
      vocab: [
        ["complain", "reclamar", "I'd like to complain."],
        ["complaint", "reclamação", "I want to make a complaint."],
        ["refund", "reembolso", "Can I get a refund?"],
        ["exchange", "troca, trocar", "Can I exchange it?"],
        ["receipt", "recibo", "Have you got the receipt?"],
        ["overcharged", "cobrado a mais", "I've been overcharged."],
        ["charged twice", "cobrado duas vezes", "I was charged twice."],
        ["leak", "vazamento", "There's a leak in the bathroom."],
        ["mould", "mofo", "There's mould on the wall."],
        ["faulty", "com defeito", "The charger is faulty."],
        ["repair", "conserto, consertar", "When will you repair it?"],
        ["replace", "substituir", "Can you replace it?"],
        ["I'm afraid", "infelizmente", "I'm afraid it's broken."],
        ["urgent", "urgente", "It's quite urgent."]
      ],
      dialogue: {
        title: "Calling the landlord about the heating",
        lines: [
          ["Landlord", "Hello, Tom speaking."],
          ["Luan", "Hi Tom, it's Luan from Douglas Road. Sorry to bother you, but the heating has stopped working."],
          ["Landlord", "Ah no. Since when?"],
          ["Luan", "Since Sunday. It's really cold, and there's also some mould in the bathroom."],
          ["Landlord", "Right. I'll try to get someone out next week."],
          ["Luan", "I understand, but it's quite urgent. Would it be possible to send someone tomorrow?"],
          ["Landlord", "I'll call the plumber now and get back to you."],
          ["Luan", "Thanks, Tom. And could you also look at the mould when you're here?"],
          ["Landlord", "No bother. I'll sort it out."]
        ],
        questions: [
          ["What's the main problem?", ["The heating doesn't work.", "The shower is broken.", "The rent is wrong."], 0],
          ["Since when?", ["Since Sunday", "Since last week", "Since yesterday"], 0],
          ["What else is wrong?", ["Mould in the bathroom", "A leak in the kitchen", "No wifi"], 0],
          ["What does Luan insist on?", ["Someone coming tomorrow", "A refund", "A new house"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "The most polite request:", o: ["I was wondering if you could fix it.", "Fix it now.", "You fix it?"], a: 0, tag: "complain" },
        { t: "mc", q: "\"I'm afraid there's a problem\" means:", o: ["Unfortunately there's a problem.", "I'm scared of the problem.", "There's no problem."], a: 0, tag: "complain" },
        { t: "mc", q: "You want your money back. You ask for a ___.", o: ["refund", "receipt", "repair"], a: 0, tag: "complain" },
        { t: "mc", q: "The bill is higher than it should be. You've been ___.", o: ["overcharged", "overpaid", "overcooked"], a: 0, tag: "complain" },
        { t: "fill", q: "The washing machine has ___ working. (stop)", a: ["stopped"], tag: "complain" },
        { t: "fill", q: "Would it be ___ to get a discount?", a: ["possible"], tag: "complain" },
        { t: "fill", q: "Sorry to ___ you, but the shower is leaking.", a: ["bother"], tag: "complain" },
        { t: "fill", q: "This isn't what I ___. I asked for chicken. (order)", a: ["ordered"], tag: "complain" },
        { t: "fix", q: "Would you mind to fix the light?", a: ["Would you mind fixing the light?"], tag: "complain", ex: "<b>Would you mind</b> + <b>-ing</b>." },
        { t: "fix", q: "The heating doesn't works.", a: ["The heating doesn't work.", "The heating does not work."], tag: "complain" },
        { t: "order", w: ["I'd", "like", "to", "speak", "to", "the", "manager."], tag: "complain" },
        { t: "order", w: ["Could", "you", "send", "someone,", "please?"], tag: "complain" },
        { t: "lmc", say: "I'm so sorry about that. Would you like a refund, or would you prefer to exchange it for a new one?", q: "What options does the shop offer?", o: ["Refund or exchange", "Only a discount", "Only a repair"], a: 0, tag: "listen" },
        { t: "lmc", say: "I've been charged twice for my last order. Could you check, please?", q: "What's the problem?", o: ["Double charge", "Wrong item", "Late delivery"], a: 0, tag: "listen" },
        { t: "dict", say: "Would it be possible to get a refund?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Sorry to bother you, but the heating has stopped working.",
          "I'm afraid there's a mistake on my bill.",
          "I've been charged twice.",
          "Would it be possible to send someone tomorrow?",
          "I understand, but it's quite urgent.",
          "I'd like to speak to the manager, please."
        ],
        task: "Simule duas reclamações (60 segundos cada): 1) ligue para a empresa de internet porque está sem conexão há 3 dias; 2) numa loja, o carregador que você comprou veio com defeito e você quer reembolso."
      },
      writing: {
        prompt: "Escreva um e-mail de reclamação (6 frases) para o landlord sobre 2 problemas na casa. Seja educado mas firme: suavize, explique (Present Perfect), peça uma solução e diga que é urgente.",
        min: 6,
        checks: [["Suavizou (Sorry to bother / I'm afraid / I'm writing)", "\\b(sorry to bother|i'm afraid|i am afraid|i'm writing|i am writing)\\b"], ["Present Perfect para o problema (has stopped / has been / have been)", "\\b(has|have|'s|'ve) (stopped|been|broken|started|got|had)\\b"], ["Pedido educado (Could you / Would it be possible / I was wondering)", "\\b(could you|would it be possible|i was wondering|would you mind)\\b"], ["Disse que é urgente ou deu um prazo", "\\b(urgent|as soon as possible|asap|tomorrow|this week|by \\w+day)\\b"]],
        avoid: [["Não usar \"Would you mind + verbo básico\"", "\\bwould you mind (fix|send|check|call|repair|come)\\b"]],
        model: "Dear Tom, I'm sorry to bother you, but I'm afraid there are two problems in the house. The heating has stopped working since Sunday, and it's very cold at night. There has also been a leak under the kitchen sink for a few days. Could you send someone to fix them, please? It's quite urgent because of the cold. Would it be possible for the plumber to come tomorrow? Thanks, Luan"
      },
      test: [
        { t: "mc", q: "\"Faulty\" means:", o: ["with a defect", "expensive", "late"], a: 0, tag: "complain" },
        { t: "mc", q: "You want a different size of the same shirt. You ask for an ___.", o: ["exchange", "refund", "receipt"], a: 0, tag: "complain" },
        { t: "mc", q: "\"There's mould on the wall\":", o: ["mofo", "vazamento", "rachadura"], a: 0, tag: "complain" },
        { t: "mc", q: "Most polite:", o: ["Would you mind checking the bill?", "Check the bill.", "You check the bill?"], a: 0, tag: "complain" },
        { t: "mc", q: "At work, a customer complains. You say:", o: ["I'm so sorry about that. I'll sort it out.", "Not my problem.", "Complain to the manager."], a: 0, tag: "complain" },
        { t: "fill", q: "I'm ___ there's a problem with my order. (infelizmente)", a: ["afraid"], tag: "complain" },
        { t: "fill", q: "I was ___ if you could help me. (educado)", a: ["wondering"], tag: "complain" },
        { t: "fill", q: "Have you got the ___? (recibo)", a: ["receipt"], tag: "complain" },
        { t: "fill", q: "There's a ___ in the bathroom. Water everywhere! (vazamento)", a: ["leak"], tag: "complain" },
        { t: "fix", q: "Would you mind to wait a moment?", a: ["Would you mind waiting a moment?"], tag: "complain" },
        { t: "fix", q: "I want a refund now!", a: ["Could I get a refund, please?", "Would it be possible to get a refund?", "I'd like a refund, please.", "Could I have a refund, please?"], tag: "complain" },
        { t: "fix", q: "The internet don't work since Monday.", a: ["The internet hasn't worked since Monday.", "The internet has not worked since Monday.", "The internet hasn't been working since Monday."], tag: "complain" },
        { t: "order", w: ["Sorry", "to", "bother", "you,", "but", "it's", "urgent."], tag: "complain" },
        { t: "lmc", say: "I'm afraid we can't give you a refund without a receipt, but we can offer you store credit.", q: "What can the shop offer?", o: ["Store credit", "A refund", "Nothing"], a: 0, tag: "listen" },
        { t: "lmc", say: "This is the third time I've called about the leak, and nobody has come yet.", q: "How does the caller feel?", o: ["Frustrated: it's the third call", "Happy with the service", "It's the first call"], a: 0, tag: "listen" },
        { t: "dict", say: "I'd like to speak to the manager, please.", a: ["I would like to speak to the manager, please."], tag: "listen" }
      ]
    },

    /* ===================== A2+.10 JOB INTERVIEWS & CV ===================== */
    {
      title: "Job interviews and your CV",
      goal: "Prepare a simple Irish-style CV and answer the most common interview questions with confidence.",
      grammar:
        "<h2>The Irish CV (2 pages max)</h2><ul>" +
        "<li><b>Personal details</b>: name, phone, email, Cork address (sem foto, idade ou estado civil).</li>" +
        "<li><b>Profile</b>: 2–3 lines. <i>Hard-working and friendly salesman with 15 years' experience in customer service.</i></li>" +
        "<li><b>Work experience</b> (most recent first), with <b>action verbs in the Past Simple</b>: <i>managed, sold, trained, improved, handled, achieved</i>.</li>" +
        "<li><b>Education</b>, <b>Skills</b> (languages, IT), <b>References</b>: <i>available on request</i>.</li></ul>" +
        "<h2>Interview tenses</h2>" +
        '<div class="table-wrap"><table><tr><th>Question</th><th>Tense to answer</th></tr>' +
        "<tr><td>Tell me about yourself.</td><td>Present Simple + Present Perfect: <i>I'm a salesman. I've worked in sales for 15 years.</i></td></tr>" +
        "<tr><td>Have you ever...?</td><td>Present Perfect + Past Simple detail</td></tr>" +
        "<tr><td>Tell me about a time when...</td><td>Past Simple (STAR: Situation, Task, Action, Result)</td></tr>" +
        "<tr><td>Why do you want this job?</td><td><i>I'd like to / I'm interested in + -ing</i></td></tr>" +
        "<tr><td>When can you start? / What's your availability?</td><td><i>I can start immediately. I'm available evenings and weekends.</i></td></tr></table></div>" +
        "<h3>Useful structures</h3><ul><li><b>I'm good at</b> + -ing: <i>I'm good at dealing with customers.</i></li>" +
        "<li><b>I'm used to</b> + -ing: <i>I'm used to working under pressure.</i></li>" +
        "<li><b>I'm responsible for</b> + -ing: <i>I was responsible for training new staff.</i></li>" +
        "<li>Strengths: <i>reliable, hard-working, a team player, organised, flexible, fast learner</i>.</li></ul>" +
        '<div class="tip">Na Irlanda, quem tem Stamp 2 (estudante) pode trabalhar 20h por semana nas aulas e 40h nas férias. Saiba dizer: <i>I have a Stamp 2, so I can work up to 20 hours a week.</i></div>',
      examples: [
        "I've worked in sales for fifteen years.",
        "I'm good at dealing with difficult customers.",
        "I managed a team of five people.",
        "I'm used to working under pressure.",
        "I'm available evenings and weekends.",
        "I have a Stamp 2, so I can work up to twenty hours a week."
      ],
      pronunciation: "Fale devagar e com frases curtas. Pratique os verbos com -ed: managed (“mé-nidjd”), handled (“hén-dâld”), improved (“im-prúvd”), achieved (“â-tchívd”). Termine com uma pergunta: <i>What does a typical day look like here?</i>",
      phrases: [
        ["Tell me about yourself.", "Fale sobre você."],
        ["What are your strengths?", "Quais são seus pontos fortes?"],
        ["Why do you want to work here?", "Por que quer trabalhar aqui?"],
        ["When can you start?", "Quando pode começar?"],
        ["Do you have any questions for us?", "Tem alguma pergunta para nós?"]
      ],
      vocab: [
        ["CV", "currículo", "Please send your CV."],
        ["cover letter", "carta de apresentação", "Write a short cover letter."],
        ["skills", "habilidades", "What skills do you have?"],
        ["strengths", "pontos fortes", "My strengths are..."],
        ["weakness", "ponto fraco", "My weakness is..."],
        ["reliable", "confiável", "I'm very reliable."],
        ["team player", "bom em equipe", "I'm a team player."],
        ["deal with", "lidar com", "I deal with customers every day."],
        ["under pressure", "sob pressão", "I work well under pressure."],
        ["availability", "disponibilidade", "What's your availability?"],
        ["part-time", "meio período", "A part-time job."],
        ["references", "referências", "References available on request."],
        ["salary / wage", "salário", "The wage is €13 an hour."],
        ["trial shift", "turno de teste", "Can you do a trial shift?"]
      ],
      dialogue: {
        title: "Interview at a hotel reception",
        lines: [
          ["Manager", "So, tell me about yourself."],
          ["Luan", "I'm from Brazil and I've lived in Cork since January. I've worked in sales for fifteen years."],
          ["Manager", "What are your strengths?"],
          ["Luan", "I'm reliable and I'm good at dealing with customers. I'm used to working under pressure."],
          ["Manager", "Tell me about a time when you dealt with a difficult customer."],
          ["Luan", "Once a client was very angry about a late delivery. I listened, apologised and offered a discount. In the end, he bought more from us."],
          ["Manager", "Great. What's your availability?"],
          ["Luan", "I have a Stamp 2, so I can work up to twenty hours a week, evenings and weekends."],
          ["Manager", "Perfect. Could you do a trial shift on Saturday?"]
        ],
        questions: [
          ["How long has Luan worked in sales?", ["Fifteen years", "Five years", "Since January"], 0],
          ["What did he do with the angry customer?", ["Listened, apologised and offered a discount", "Called the manager", "Refunded everything"], 0],
          ["How many hours can he work?", ["Up to 20 a week", "40 a week", "Only weekends"], 0],
          ["What does the manager ask at the end?", ["To do a trial shift", "To send references", "To come back next year"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "\"Tell me about yourself.\" Best start:", o: ["I'm a salesman and I've worked with customers for 15 years.", "I was born in 1988 in a hospital.", "I don't know."], a: 0, tag: "job" },
        { t: "mc", q: "I'm good at ___ with customers.", o: ["dealing", "deal", "to deal"], a: 0, tag: "job" },
        { t: "mc", q: "I'm used to ___ under pressure.", o: ["working", "work", "worked"], a: 0, tag: "job", ex: "<b>be used to</b> + -ing." },
        { t: "mc", q: "On a CV, describe past jobs with:", o: ["action verbs in the Past Simple (managed, trained)", "the Present Continuous", "Portuguese"], a: 0, tag: "job" },
        { t: "mc", q: "\"Reliable\" means:", o: ["confiável", "relaxado", "religioso"], a: 0, tag: "job" },
        { t: "fill", q: "I ___ a team of five people. (manage, passado)", a: ["managed"], tag: "job" },
        { t: "fill", q: "I've worked in sales ___ fifteen years.", a: ["for"], tag: "job" },
        { t: "fill", q: "I was responsible ___ training new staff.", a: ["for"], tag: "job" },
        { t: "fill", q: "I can start ___. (imediatamente)", a: [["immediately", "straight away", "right away"]], tag: "job" },
        { t: "fix", q: "I have experience of 15 years in sales.", a: ["I have 15 years' experience in sales.", "I've worked in sales for 15 years.", "I have worked in sales for 15 years.", "I have fifteen years of experience in sales."], tag: "job" },
        { t: "fix", q: "I am working in sales since 2010.", a: ["I have worked in sales since 2010.", "I've worked in sales since 2010.", "I have been working in sales since 2010.", "I've been working in sales since 2010."], tag: "job" },
        { t: "order", w: ["What", "does", "a", "typical", "day", "look", "like?"], tag: "job" },
        { t: "order", w: ["I'm", "available", "evenings", "and", "weekends."], tag: "job" },
        { t: "lmc", say: "We're looking for someone reliable who can work Friday and Saturday nights. The pay is thirteen fifty an hour.", q: "What's the hourly pay?", o: ["€13.50", "€30.50", "€13.15"], a: 0, tag: "listen" },
        { t: "dict", say: "Tell me about yourself.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I've worked in sales for fifteen years.",
          "I'm good at dealing with customers.",
          "I'm used to working under pressure.",
          "I managed a team of five people.",
          "I have a Stamp 2, so I can work up to twenty hours a week.",
          "What does a typical day look like here?"
        ],
        task: "Responda em voz alta (2 minutos no total): Tell me about yourself. What are your strengths? Tell me about a time when you dealt with a difficult customer. Why do you want this job? What's your availability?"
      },
      writing: {
        prompt: "Escreva o seu \"Profile\" de CV (2 frases) e uma resposta para \"Tell me about a time when you solved a problem at work\" (4 frases no Past Simple, modelo STAR).",
        min: 6,
        checks: [["Present Perfect com experiência (I've worked... for)", "\\b(I've|I have) (worked|been|managed|sold)\\b[^.]*\\b(for|since)\\b"], ["Verbos de ação no passado (managed, solved, handled...)", "\\b(managed|solved|handled|trained|improved|achieved|dealt|organised|organized|offered|listened|increased|sold|led)\\b"], ["Pontos fortes (reliable, hard-working, team player...)", "\\b(reliable|hard-working|team player|organised|organized|flexible|fast learner|friendly|good at)\\b"]],
        avoid: [["Não usar \"I am working since...\"", "\\b(I am|I'm) working [^.]*\\bsince\\b"], ["Não usar \"experience of X years\"", "\\bexperience of \\d+ years\\b"]],
        model: "Profile: Hard-working and friendly salesman with fifteen years' experience in customer service. I've worked in sales for fifteen years and I'm good at dealing with difficult customers.\nOnce, an important client was angry because his order was late. My task was to keep the client. I called him, listened to the problem and offered free delivery on his next order. In the end, he stayed with us and bought more."
      },
      test: [
        { t: "mc", q: "On an Irish CV you should NOT include:", o: ["a photo and your marital status", "your email", "your work experience"], a: 0, tag: "job" },
        { t: "mc", q: "\"What's your availability?\" asks:", o: ["when you can work", "if you are single", "your salary"], a: 0, tag: "job" },
        { t: "mc", q: "\"A team player\" is someone who:", o: ["works well with others", "plays football", "leads alone"], a: 0, tag: "job" },
        { t: "mc", q: "\"Tell me about a time when...\" answer in the:", o: ["Past Simple", "Present Simple", "Future"], a: 0, tag: "job" },
        { t: "mc", q: "\"Trial shift\" means:", o: ["a test shift to see if you're good", "a night shift", "a training course"], a: 0, tag: "job" },
        { t: "fill", q: "I'm good ___ solving problems.", a: ["at"], tag: "job" },
        { t: "fill", q: "I ___ new staff in my last job. (train, passado)", a: ["trained"], tag: "job" },
        { t: "fill", q: "I've lived in Cork ___ January.", a: ["since"], tag: "job" },
        { t: "fill", q: "References available ___ request.", a: ["on"], tag: "job" },
        { t: "fix", q: "I'm used to work at weekends.", a: ["I'm used to working at weekends.", "I am used to working at weekends."], tag: "job" },
        { t: "fix", q: "I am responsible to manage the shop.", a: ["I am responsible for managing the shop.", "I'm responsible for managing the shop."], tag: "job" },
        { t: "fix", q: "I can to start tomorrow.", a: ["I can start tomorrow."], tag: "job" },
        { t: "order", w: ["Do", "you", "have", "any", "questions", "for", "us?"], tag: "job" },
        { t: "lmc", say: "Thanks for coming in. We'll let you know by Friday. If you're successful, you'd start with a trial shift next week.", q: "When will they tell him the result?", o: ["By Friday", "Next week", "Today"], a: 0, tag: "listen" },
        { t: "lmc", say: "The role involves taking orders, handling payments and keeping the floor clean. Previous experience is an advantage, but not essential.", q: "Is experience required?", o: ["No, it's an advantage but not essential.", "Yes, essential.", "Only for payments."], a: 0, tag: "listen" },
        { t: "dict", say: "When can you start?", tag: "listen" }
      ]
    },

    /* ===================== A2+.11 SOMEONE / ANYTHING, MYSELF / EACH OTHER ===================== */
    {
      title: "someone / anything, myself / each other",
      goal: "Talk about unknown people, things and places (someone, anything, nowhere) and use reflexive pronouns correctly (I did it myself).",
      grammar:
        "<h2>Indefinite pronouns</h2>" +
        '<div class="table-wrap"><table><tr><th></th><th>people</th><th>things</th><th>places</th></tr>' +
        "<tr><td><b>some-</b> (affirmative, offers)</td><td>someone / somebody</td><td>something</td><td>somewhere</td></tr>" +
        "<tr><td><b>any-</b> (negative, questions)</td><td>anyone / anybody</td><td>anything</td><td>anywhere</td></tr>" +
        "<tr><td><b>no-</b> (negative meaning, positive verb)</td><td>no one / nobody</td><td>nothing</td><td>nowhere</td></tr>" +
        "<tr><td><b>every-</b> (all)</td><td>everyone / everybody</td><td>everything</td><td>everywhere</td></tr></table></div>" +
        "<ul><li><i>There's <b>someone</b> at the door. Is there <b>anything</b> to eat? I did<b>n't</b> see <b>anyone</b>. = I saw <b>no one</b>.</i></li>" +
        "<li>Nunca dupla negativa: <i>I don't know <b>anything</b></i> (não “I don't know nothing”).</li>" +
        "<li>Singular verb: <i><b>Everyone is</b> here. <b>Nobody knows</b>.</i></li>" +
        "<li>Offers with <b>some-</b>: <i>Would you like <b>something</b> to drink?</i> · <b>any-</b> in affirmative = qualquer: <i>Sit <b>anywhere</b>.</i></li></ul>" +
        "<h2>Reflexive pronouns</h2>" +
        '<div class="table-wrap"><table><tr><th>I</th><th>you</th><th>he</th><th>she</th><th>it</th><th>we</th><th>you (pl)</th><th>they</th></tr>' +
        "<tr><td>myself</td><td>yourself</td><td>himself</td><td>herself</td><td>itself</td><td>ourselves</td><td>yourselves</td><td>themselves</td></tr></table></div>" +
        "<ul><li>Same person does and receives: <i>I cut <b>myself</b>. Enjoy <b>yourselves</b>! Help <b>yourself</b> to coffee.</i></li>" +
        "<li>Alone / without help: <i>I fixed it <b>myself</b>. She lives <b>by herself</b>.</i></li>" +
        "<li><b>each other</b> = um ao outro: <i>We help <b>each other</b>.</i> (≠ ourselves)</li>" +
        "<li>Not used with: <i>relax, feel, meet, wash/shave</i> (usually): <i>I feel tired</i> (não “I feel myself tired”).</li></ul>",
      examples: [
        "There's someone at the door.",
        "I didn't eat anything this morning.",
        "Nobody knows the answer.",
        "Everyone in the house is from a different country.",
        "I fixed the bike myself.",
        "My housemates and I help each other."
      ],
      pronunciation: "<b>someone</b> = “sâm-uân”, <b>nothing</b> = “nâ-thin”. <b>Help yourself!</b> = Sirva-se! Muito comum em casas irlandesas. <b>Mind yourself</b> = Se cuida (despedida).",
      phrases: [
        ["Help yourself!", "Sirva-se!"],
        ["Enjoy yourselves!", "Divirtam-se!"],
        ["Is anyone sitting here?", "Tem alguém sentado aqui?"],
        ["Nothing much.", "Nada demais."],
        ["Mind yourself.", "Se cuida."]
      ],
      vocab: [
        ["someone", "alguém", "Someone called you."],
        ["anyone", "alguém (pergunta) / ninguém (neg.)", "Is anyone there?"],
        ["no one", "ninguém", "No one answered."],
        ["everyone", "todo mundo", "Everyone is here."],
        ["something", "alguma coisa", "I need something to eat."],
        ["anything", "qualquer coisa / nada (neg.)", "Do you need anything?"],
        ["nothing", "nada", "There's nothing in the fridge."],
        ["everything", "tudo", "Everything is fine."],
        ["somewhere", "algum lugar", "Let's go somewhere warm."],
        ["nowhere", "lugar nenhum", "There's nowhere to park."],
        ["myself", "eu mesmo", "I did it myself."],
        ["by herself", "sozinha", "She lives by herself."],
        ["each other", "um ao outro", "We help each other."],
        ["help yourself", "sirva-se", "Help yourself to tea."]
      ],
      dialogue: {
        title: "A party at the house",
        lines: [
          ["Ciara", "Come in! Help yourself to something to eat."],
          ["Luan", "Thanks! Is anyone from the school coming?"],
          ["Ciara", "Someone from your class said yes, I think Marta."],
          ["Luan", "Great. Do you need anything? I can go to the shop."],
          ["Ciara", "No, we've got everything. Tom made the pizzas himself!"],
          ["Luan", "Impressive. Where can I put my coat?"],
          ["Ciara", "Anywhere. There's nowhere left on the hooks, so just leave it on the bed."],
          ["Luan", "Perfect. Enjoy yourselves, everyone!"]
        ],
        questions: [
          ["Who from the school might come?", ["Marta", "Nobody", "Everyone"], 0],
          ["Does Ciara need anything from the shop?", ["No, they've got everything.", "Yes, drinks.", "Yes, pizza."], 0],
          ["Who made the pizzas?", ["Tom, by himself", "Ciara", "A restaurant"], 0],
          ["Where does Luan leave his coat?", ["On the bed", "On the hooks", "In the car"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "There's ___ at the door. Can you open it?", o: ["someone", "anyone", "no one"], a: 0, tag: "indef" },
        { t: "mc", q: "Is there ___ to eat?", o: ["anything", "nothing", "anyone"], a: 0, tag: "indef" },
        { t: "mc", q: "I didn't see ___.", o: ["anyone", "no one", "someone"], a: 0, tag: "indef", ex: "Negativa com <b>didn't</b> → <b>anyone</b> (sem dupla negativa)." },
        { t: "mc", q: "___ knows where the keys are. (ninguém)", o: ["Nobody", "Anybody", "Somebody"], a: 0, tag: "indef" },
        { t: "mc", q: "Everyone ___ here.", o: ["is", "are", "be"], a: 0, tag: "indef" },
        { t: "fill", q: "I fixed it ___. (eu mesmo)", a: ["myself"], tag: "reflexive" },
        { t: "fill", q: "She lives by ___.", a: ["herself"], tag: "reflexive" },
        { t: "fill", q: "Enjoy ___, guys!", a: ["yourselves"], tag: "reflexive" },
        { t: "fill", q: "Diego and I have known each ___ for years.", a: ["other"], tag: "reflexive" },
        { t: "fix", q: "I don't know nothing about it.", a: ["I don't know anything about it.", "I know nothing about it."], tag: "indef" },
        { t: "fix", q: "He cut himselves.", a: ["He cut himself."], tag: "reflexive" },
        { t: "order", w: ["Is", "anyone", "sitting", "here?"], tag: "indef" },
        { t: "lmc", say: "I looked everywhere for my wallet, but it was nowhere. In the end, someone handed it in at reception.", q: "Where was the wallet in the end?", o: ["At reception", "At home", "In the car"], a: 0, tag: "listen" },
        { t: "dict", say: "Help yourself!", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "There's someone at the door.",
          "Do you need anything?",
          "Nobody knows the answer.",
          "Help yourself to something to eat.",
          "I fixed the bike myself.",
          "We help each other."
        ],
        task: "Descreva em 60 segundos a sua casa compartilhada (real ou imaginada): todos fazem o quê (everyone), alguém que faz algo sozinho (by himself), algo que vocês fazem uns pelos outros (each other) e algo que não tem em lugar nenhum (nowhere / nothing)."
      },
      writing: {
        prompt: "Escreva 6 frases sobre uma festa ou um dia de mudança. Use pelo menos 4 pronomes indefinidos (someone, anything, nobody, everywhere...) e 2 reflexivos (myself, each other...).",
        min: 6,
        checks: [["some- / any- (someone, anything...)", "\\b(some|any)(one|body|thing|where)\\b"], ["no- / every- (nobody, everything...)", "\\b(no one|nobody|nothing|nowhere|everyone|everybody|everything|everywhere)\\b"], ["Reflexivo (myself, himself...)", "\\b(myself|yourself|himself|herself|itself|ourselves|yourselves|themselves)\\b"], ["each other ou by + reflexivo", "\\beach other\\b|\\bby (myself|himself|herself|themselves|ourselves|yourself)\\b"]],
        avoid: [["Sem dupla negativa (don't ... nothing / nobody)", "\\b(don't|didn't|doesn't|can't|won't|isn't|wasn't) \\w+ (nothing|nobody|no one|nowhere)\\b"]],
        model: "Last Saturday we moved to a new flat. Everyone helped: my housemates and I carried everything ourselves. Someone from the school lent us a van. We couldn't find anywhere to park, so it took ages. By the evening, nobody had any energy left. We ordered pizza and helped each other to build the furniture."
      },
      test: [
        { t: "mc", q: "Would you like ___ to drink?", o: ["something", "anyone", "nowhere"], a: 0, tag: "indef" },
        { t: "mc", q: "I looked ___, but I couldn't find my phone.", o: ["everywhere", "anywhere", "nowhere"], a: 0, tag: "indef" },
        { t: "mc", q: "There's ___ in the fridge. It's empty.", o: ["nothing", "anything", "something"], a: 0, tag: "indef" },
        { t: "mc", q: "Did ___ call me?", o: ["anyone", "no one", "nothing"], a: 0, tag: "indef" },
        { t: "mc", q: "Nobody ___ the password.", o: ["knows", "know", "don't know"], a: 0, tag: "indef" },
        { t: "mc", q: "They love ___ (um ao outro).", o: ["each other", "themselves", "theirselves"], a: 0, tag: "reflexive" },
        { t: "fill", q: "We painted the room ___. (nós mesmos)", a: ["ourselves"], tag: "reflexive" },
        { t: "fill", q: "Be careful, you'll hurt ___! (you)", a: ["yourself"], tag: "reflexive" },
        { t: "fill", q: "The door closes by ___. (it)", a: ["itself"], tag: "reflexive" },
        { t: "fill", q: "Let's go ___ quiet. (algum lugar)", a: ["somewhere"], tag: "indef" },
        { t: "fix", q: "I didn't see nobody.", a: ["I didn't see anybody.", "I didn't see anyone.", "I saw nobody.", "I saw no one."], tag: "indef" },
        { t: "fix", q: "Everybody are happy.", a: ["Everybody is happy."], tag: "indef" },
        { t: "fix", q: "I feel myself tired.", a: ["I feel tired."], tag: "reflexive" },
        { t: "order", w: ["Help", "yourself", "to", "some", "tea."], tag: "reflexive" },
        { t: "lmc", say: "Is anyone using this chair? — No, nobody's sitting there. Go ahead.", q: "Can the person take the chair?", o: ["Yes", "No", "Only later"], a: 0, tag: "listen" },
        { t: "lmc", say: "My daughter is only five, but she dresses herself every morning.", q: "What does the daughter do?", o: ["She dresses by herself.", "She dresses her mother.", "She can't dress."], a: 0, tag: "listen" },
        { t: "dict", say: "Nobody knows the answer.", tag: "listen" }
      ]
    }
  ],

  exam: {
    intro: "Final A2+ exam: Present Perfect (experiences, just/already/yet, for/since), modals, future forms, used to, verb patterns, phrasal verbs, Irish English, complaints, job interviews and indefinite/reflexive pronouns. Lots of real Cork listening.",
    speaking: [
      "Simulated job interview (5 minutes): tell me about yourself, strengths, a difficult customer, availability.",
      "Phone the landlord to complain about two problems and agree on a solution.",
      "Compare your life before and after moving to Cork (used to / now / be used to)."
    ],
    items: [
      { t: "lmc", say: "I've been in Cork for eight months. I used to work in a bank in São Paulo, but now I'm working in a hotel while I study.", q: "What did the speaker use to do?", o: ["Work in a bank", "Work in a hotel", "Study in Cork"], a: 0, tag: "listen" },
      { t: "lmc", say: "Sorry to bother you, but the heating has been broken since Friday. Could you send someone today?", q: "How long has the heating been broken?", o: ["Since Friday", "For a week", "Since this morning"], a: 0, tag: "listen" },
      { t: "lmc", say: "You don't have to wear a uniform, but you mustn't wear jeans. Black trousers and a white shirt are grand.", q: "What can't you wear?", o: ["Jeans", "Black trousers", "A white shirt"], a: 0, tag: "listen" },
      { t: "lmc", say: "I might go home for Christmas, but flights are so expensive. I'll decide next week.", q: "Has the speaker decided?", o: ["No, he'll decide next week.", "Yes, he's going home.", "Yes, he's staying."], a: 0, tag: "listen" },
      { t: "lmc", say: "Your man from the shop is after telling me they've run out of bread. I'll try the Centra.", q: "What has the shop run out of?", o: ["Bread", "Milk", "Everything"], a: 0, tag: "listen" },
      { t: "dict", say: "Have you ever worked in a team?", tag: "listen" },
      { t: "dict", say: "I'm used to working under pressure.", a: ["I am used to working under pressure."], tag: "listen" },
      { t: "fix", q: "I live in Cork since two months and I didn't find a job yet.", a: ["I have lived in Cork for two months and I haven't found a job yet.", "I've lived in Cork for two months and I haven't found a job yet.", "I've been in Cork for two months and I haven't found a job yet.", "I have been in Cork for two months and I haven't found a job yet."], tag: "for-since" },
      { t: "fix", q: "You must to fill in it.", a: ["You must fill it in.", "You have to fill it in."], tag: "phrasal" },
      { t: "mc", q: "Choose the correct sentence.", o: ["I'm looking forward to meeting you.", "I'm looking forward to meet you.", "I look forward meet you."], a: 0, tag: "ger-inf" }
    ]
  }
};
