/* A2 content. Same item format as a1.js. Explanations start mixing English in. */
window.COURSE_CONTENT = window.COURSE_CONTENT || {};
window.COURSE_CONTENT.a2 = {
  lessons: [
    /* ===================== A2.1 WAS / WERE ===================== */
    {
      title: "Past Simple: was / were",
      goal: "Contar como foi algo: o fim de semana, a viagem, o dia de trabalho. Responder \"How was your weekend?\"",
      grammar:
        "<h2>was / were: o passado do verbo to be</h2>" +
        "<p><b>am / is → was</b> · <b>are → were</b>. Use para dizer como algo <b>foi</b> ou onde alguém <b>estava</b>.</p>" +
        '<div class="table-wrap"><table><tr><th>Subject</th><th>Affirmative</th><th>Negative</th><th>Question</th></tr>' +
        "<tr><td>I / He / She / It</td><td>I <b>was</b> tired.</td><td>It <b>wasn't</b> cold.</td><td><b>Was</b> it good?</td></tr>" +
        "<tr><td>You / We / They</td><td>They <b>were</b> at home.</td><td>We <b>weren't</b> late.</td><td><b>Were</b> you there?</td></tr></table></div>" +
        "<h3>Palavras de tempo passado</h3><ul>" +
        "<li><b>yesterday</b> (ontem) · <b>last</b> night / week / weekend / year · two days <b>ago</b> (há dois dias)</li>" +
        "<li><b>at the weekend</b>, <b>on Saturday</b>, <b>in 2020</b> (as mesmas preposições do A1)</li></ul>" +
        "<h3>Expressões úteis</h3><ul>" +
        "<li><b>How was your weekend?</b> It was great / grand / quiet / busy.</li>" +
        "<li><b>Where were you?</b> I was at work.</li>" +
        "<li><b>There was / There were</b> = havia, tinha: <i>There was a party. There were a lot of people.</i></li>" +
        "<li>Nascer: <b>I was born in 1988.</b> (sempre com was)</li></ul>" +
        "<p>Short answers: <b>Yes, it was. / No, it wasn't. · Yes, we were. / No, we weren't.</b></p>",
      examples: [
        "How was your weekend? It was grand, thanks.",
        "I was at home on Saturday. It was very quiet.",
        "We were in Kinsale last Sunday.",
        "The weather wasn't great. It was really windy.",
        "There were a lot of people at the match.",
        "I was born in Rio in 1988."
      ],
      pronunciation: "<b>was</b> é fraco no meio da frase: “I was tired” soa “ai uâz taiârd”. <b>wasn't</b> e <b>weren't</b> são fortes. Na Irlanda: <i>The craic was mighty!</i> = Foi muito divertido!",
      phrases: [
        ["How was your weekend?", "Como foi seu fim de semana?"],
        ["It was grand, thanks.", "Foi ótimo, obrigado."],
        ["Where were you last night?", "Onde você estava ontem à noite?"],
        ["The craic was great.", "Foi muito divertido."]
      ],
      vocab: [
        ["yesterday", "ontem", "I was at work yesterday."],
        ["last night", "ontem à noite", "Where were you last night?"],
        ["last weekend", "fim de semana passado", "Last weekend was great."],
        ["ago", "atrás (tempo)", "I was in Dublin two weeks ago."],
        ["born", "nascido", "I was born in Rio."],
        ["quiet", "tranquilo, calmo", "Sunday was quiet."],
        ["busy", "movimentado, ocupado", "The pub was very busy."],
        ["windy", "com vento", "It was really windy."],
        ["sunny", "ensolarado", "It was sunny in Kinsale."],
        ["match", "jogo, partida", "The match was brilliant."],
        ["party", "festa", "There was a party at Sean's house."],
        ["boring", "chato, entediante", "The film was boring."],
        ["brilliant", "excelente", "The concert was brilliant."],
        ["the craic", "a diversão, o clima bom", "The craic was great."]
      ],
      dialogue: {
        title: "Monday morning at the English school",
        lines: [
          ["Aoife", "Morning, Luan! How was your weekend?"],
          ["Luan", "It was great, thanks. I was in Kinsale on Saturday."],
          ["Aoife", "Lovely! Was the weather good?"],
          ["Luan", "It was sunny in the morning, but it was very windy in the afternoon."],
          ["Aoife", "Typical! Were you there alone?"],
          ["Luan", "No, I wasn't. I was with Diego and his girlfriend."],
          ["Aoife", "And Sunday?"],
          ["Luan", "Sunday was quiet. I was at home. I was really tired!"]
        ],
        questions: [
          ["Where was Luan on Saturday?", ["In Kinsale", "At home", "In Dublin"], 0],
          ["How was the weather in the afternoon?", ["Very windy", "Sunny", "Rainy and cold"], 0],
          ["Who was with Luan?", ["Diego and his girlfriend", "Aoife", "Nobody"], 0],
          ["How was Sunday?", ["Quiet", "Busy", "Boring"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I ___ at home yesterday.", a: ["was"], tag: "past-be", ex: "I → <b>was</b>." },
        { t: "fill", q: "They ___ in Dublin last week.", a: ["were"], tag: "past-be", ex: "They → <b>were</b>." },
        { t: "fill", q: "The film ___ very boring.", a: ["was"], tag: "past-be" },
        { t: "fill", q: "We ___ late. We were on time. (negativa)", a: [["weren't", "were not"]], tag: "past-be" },
        { t: "fill", q: "___ you at the party last night?", a: ["Were"], tag: "past-be" },
        { t: "mc", q: "How ___ your weekend?", o: ["was", "were", "is"], a: 0, tag: "past-be", ex: "Your weekend = it → <b>was</b>." },
        { t: "mc", q: "There ___ a lot of people at the match.", o: ["were", "was", "are"], a: 0, tag: "past-be", ex: "A lot of people = plural → <b>There were</b>." },
        { t: "mc", q: "I ___ born in 1988.", o: ["was", "were", "am"], a: 0, tag: "past-be" },
        { t: "mc", q: "Was it cold? (short answer: no)", o: ["No, it wasn't.", "No, it weren't.", "No, it didn't."], a: 0, tag: "past-be" },
        { t: "fix", q: "We was very tired.", a: ["We were very tired."], tag: "past-be" },
        { t: "fix", q: "Where you were yesterday?", a: ["Where were you yesterday?"], tag: "past-be", ex: "Pergunta: <b>were</b> antes de you." },
        { t: "order", w: ["The", "weather", "wasn't", "great."], tag: "past-be" },
        { t: "order", w: ["I", "was", "in", "Kinsale", "two", "weeks", "ago."], tag: "past-be" },
        { t: "lmc", say: "Last night was brilliant. There were about fifty people at the party.", q: "How many people were at the party?", o: ["About fifty", "About fifteen", "Five"], a: 0, tag: "listen" },
        { t: "dict", say: "How was your weekend?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "How was your weekend?",
          "It was grand, thanks.",
          "I was at home on Saturday.",
          "The weather wasn't great.",
          "There were a lot of people at the match.",
          "I was born in Rio in 1988."
        ],
        task: "Grave 30 segundos respondendo \"How was your weekend?\": onde você estava, com quem, como estava o tempo e como foi."
      },
      writing: {
        prompt: "Escreva 5 frases sobre o seu último fim de semana: onde você estava, com quem, como estava o tempo e como foi. Use was, were e pelo menos uma negativa.",
        min: 5,
        checks: [["Usou was", "\\bwas\\b"], ["Usou were", "\\bwere\\b"], ["Usou uma negativa (wasn't / weren't)", "\\b(wasn't|weren't|was not|were not)\\b"], ["Usou uma palavra de passado (last, yesterday, ago)", "\\b(last|yesterday|ago)\\b"]],
        avoid: [["Não usar \"we was / they was / you was\"", "\\b(we|they|you) was\\b"], ["Não usar \"I were / he were / it were\"", "\\b(I|he|she|it) were\\b"]],
        model: "Last weekend was great. On Saturday I was at the beach with my wife. The weather was sunny, but it wasn't very hot. There were a lot of people there. On Sunday we were at home and it was very quiet."
      },
      test: [
        { t: "fill", q: "She ___ at work yesterday.", a: ["was"], tag: "past-be" },
        { t: "fill", q: "My parents ___ in Cork last year.", a: ["were"], tag: "past-be" },
        { t: "fill", q: "It ___ cold last night. It was warm. (negativa)", a: [["wasn't", "was not"]], tag: "past-be" },
        { t: "fill", q: "___ the bus late this morning?", a: ["Was"], tag: "past-be" },
        { t: "fill", q: "There ___ two people in the shop.", a: ["were"], tag: "past-be" },
        { t: "mc", q: "Where ___ you last night?", o: ["were", "was", "did"], a: 0, tag: "past-be" },
        { t: "mc", q: "The concert ___ brilliant.", o: ["was", "were", "is been"], a: 0, tag: "past-be" },
        { t: "mc", q: "Were they at home? (short answer: yes)", o: ["Yes, they were.", "Yes, they was.", "Yes, they did."], a: 0, tag: "past-be" },
        { t: "mc", q: "Choose the correct sentence.", o: ["I was in Dublin two days ago.", "I was in Dublin ago two days.", "I were in Dublin two days ago."], a: 0, tag: "past-be" },
        { t: "fix", q: "They was at the pub.", a: ["They were at the pub."], tag: "past-be" },
        { t: "fix", q: "There was many people.", a: ["There were many people.", "There were a lot of people."], tag: "past-be" },
        { t: "fix", q: "Was you tired?", a: ["Were you tired?"], tag: "past-be" },
        { t: "order", w: ["Where", "were", "you", "last", "night?"], tag: "past-be" },
        { t: "order", w: ["It", "wasn't", "very", "busy."], tag: "past-be" },
        { t: "lmc", say: "My weekend was quiet. I was at home on Saturday and I was at work on Sunday.", q: "Where was the person on Sunday?", o: ["At work", "At home", "At the beach"], a: 0, tag: "listen" },
        { t: "lmc", say: "The match was brilliant, but the weather was terrible.", q: "How was the weather?", o: ["Terrible", "Brilliant", "Sunny"], a: 0, tag: "listen" },
        { t: "dict", say: "Where were you last night?", tag: "listen" },
        { t: "dict", say: "It was really windy.", tag: "listen" }
      ]
    },

    /* ===================== A2.2 PAST SIMPLE VERBS ===================== */
    {
      title: "Past Simple: regular and irregular verbs",
      goal: "Contar uma história curta: o que você fez ontem, na viagem, no primeiro dia em Cork.",
      grammar:
        "<h2>Past Simple: actions that finished</h2>" +
        "<p>Use para ações <b>terminadas</b> no passado: <i>yesterday, last week, in 2020, two days ago</i>.</p>" +
        "<h3>Regular verbs: + ed</h3><ul>" +
        "<li>work → work<b>ed</b> · watch → watch<b>ed</b> · live → live<b>d</b> · study → stud<b>ied</b> · stop → sto<b>pped</b></li></ul>" +
        "<h3>Irregular verbs (memorize!)</h3>" +
        '<div class="table-wrap"><table><tr><th>Verb</th><th>Past</th><th>Verb</th><th>Past</th></tr>' +
        "<tr><td>go</td><td><b>went</b></td><td>have</td><td><b>had</b></td></tr><tr><td>get</td><td><b>got</b></td><td>make</td><td><b>made</b></td></tr>" +
        "<tr><td>see</td><td><b>saw</b></td><td>buy</td><td><b>bought</b></td></tr><tr><td>eat</td><td><b>ate</b></td><td>drink</td><td><b>drank</b></td></tr>" +
        "<tr><td>take</td><td><b>took</b></td><td>come</td><td><b>came</b></td></tr><tr><td>meet</td><td><b>met</b></td><td>leave</td><td><b>left</b></td></tr>" +
        "<tr><td>say</td><td><b>said</b></td><td>tell</td><td><b>told</b></td></tr><tr><td>find</td><td><b>found</b></td><td>lose</td><td><b>lost</b></td></tr>" +
        "<tr><td>pay</td><td><b>paid</b></td><td>spend</td><td><b>spent</b></td></tr></table></div>" +
        "<h3>Negative and questions: did</h3>" +
        '<div class="table-wrap"><table><tr><th>Affirmative</th><th>Negative</th><th>Question</th></tr>' +
        "<tr><td>I <b>went</b> to Dublin.</td><td>I <b>didn't go</b> to Dublin.</td><td><b>Did</b> you <b>go</b> to Dublin?</td></tr></table></div>" +
        "<p>Regra de ouro: com <b>did / didn't</b> o verbo volta à forma básica: <i>Did you <b>see</b>? I didn't <b>buy</b></i> (nunca “did you saw”, “didn't bought”).</p>" +
        "<p>Short answers: <b>Yes, I did. / No, I didn't.</b></p>",
      examples: [
        "I arrived in Cork on a Monday.",
        "I went to the city centre and bought a phone card.",
        "We had dinner at a pub and watched the match.",
        "I didn't sleep well last night.",
        "Did you see the message? Yes, I did.",
        "She lost her keys and called the landlord."
      ],
      pronunciation: "O <b>-ed</b> tem 3 sons: <b>/t/</b> depois de som surdo: worked (“uôrkt”), watched, stopped · <b>/d/</b> na maioria: lived (“livd”), called, played · <b>/id/</b> só depois de t ou d: wanted (“uón-tid”), needed. Não diga “uórkéd”!",
      phrases: [
        ["What did you do at the weekend?", "O que você fez no fim de semana?"],
        ["I didn't do much.", "Não fiz muita coisa."],
        ["Did you have a good time?", "Você se divertiu?"],
        ["What happened?", "O que aconteceu?"]
      ],
      vocab: [
        ["arrive", "chegar", "I arrived on Monday."],
        ["went", "foi (go)", "I went to the beach."],
        ["had", "teve, comeu (have)", "We had pizza."],
        ["got", "conseguiu, pegou (get)", "I got the bus at eight."],
        ["saw", "viu (see)", "I saw a great film."],
        ["bought", "comprou (buy)", "She bought a new jacket."],
        ["met", "conheceu, encontrou (meet)", "I met Diego at the pub."],
        ["took", "pegou, levou (take)", "We took a taxi."],
        ["left", "saiu, deixou (leave)", "I left work at six."],
        ["lost", "perdeu (lose)", "He lost his wallet."],
        ["found", "achou (find)", "I found a room!"],
        ["paid", "pagou (pay)", "I paid the deposit."],
        ["spent", "gastou, passou (spend)", "I spent the day at home."],
        ["happen", "acontecer", "What happened?"]
      ],
      dialogue: {
        title: "Telling a friend about the first week",
        lines: [
          ["Sean", "So, how was your first week in Cork?"],
          ["Luan", "Busy! I arrived on Monday and I went to the school on Tuesday."],
          ["Sean", "Did you find a room?"],
          ["Luan", "Yes, I did. I saw five rooms and I took one in Ballintemple."],
          ["Sean", "Nice one. Did you open a bank account?"],
          ["Luan", "No, I didn't. I didn't have proof of address. I got it yesterday."],
          ["Sean", "And what did you do at the weekend?"],
          ["Luan", "I met some Brazilians at a pub and we watched the match. I had a great time."]
        ],
        questions: [
          ["When did Luan arrive?", ["On Monday", "On Tuesday", "At the weekend"], 0],
          ["How many rooms did he see?", ["Five", "Four", "One"], 0],
          ["Why didn't he open a bank account?", ["He didn't have proof of address.", "The bank was closed.", "He lost his passport."], 0],
          ["What did he do at the weekend?", ["He watched a match at a pub.", "He stayed at home.", "He went to Dublin."], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I ___ in Brazil for 38 years. (live)", a: ["lived"], tag: "past" },
        { t: "fill", q: "We ___ to the beach yesterday. (go)", a: ["went"], tag: "past-irr" },
        { t: "fill", q: "She ___ a new phone last week. (buy)", a: ["bought"], tag: "past-irr" },
        { t: "fill", q: "I ___ English at school. (study)", a: ["studied"], tag: "past" },
        { t: "fill", q: "They ___ dinner at a pub. (have)", a: ["had"], tag: "past-irr" },
        { t: "fill", q: "I ___ sleep well. (negativa)", a: [["didn't", "did not"]], tag: "past-neg" },
        { t: "mc", q: "___ you see the match?", o: ["Did", "Were", "Do"], a: 0, tag: "past-q" },
        { t: "mc", q: "Choose the correct sentence.", o: ["Did you go out?", "Did you went out?", "Do you went out?"], a: 0, tag: "past-q", ex: "Com <b>did</b>, verbo básico: go." },
        { t: "mc", q: "Choose the correct sentence.", o: ["I didn't buy it.", "I didn't bought it.", "I not bought it."], a: 0, tag: "past-neg" },
        { t: "mc", q: "Did she call you? (short answer: no)", o: ["No, she didn't.", "No, she wasn't.", "No, she don't."], a: 0, tag: "past-q" },
        { t: "fix", q: "Yesterday I go to the bank.", a: ["Yesterday I went to the bank."], tag: "past-irr" },
        { t: "fix", q: "Did you saw my message?", a: ["Did you see my message?"], tag: "past-q" },
        { t: "order", w: ["What", "did", "you", "do", "at", "the", "weekend?"], tag: "past-q" },
        { t: "order", w: ["I", "met", "Diego", "at", "the", "pub."], tag: "past-irr" },
        { t: "lmc", say: "I lost my wallet on the bus, but a woman found it and gave it to the driver.", q: "Who found the wallet?", o: ["A woman", "The driver", "The speaker"], a: 0, tag: "listen" },
        { t: "dict", say: "What happened?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "What did you do at the weekend?",
          "I went to the city centre.",
          "I bought a new jacket.",
          "I didn't sleep well last night.",
          "Did you have a good time?",
          "I worked, I lived, I wanted."
        ],
        task: "Grave 45 segundos contando o que você fez ontem, do acordar até dormir. Use pelo menos 5 verbos diferentes no passado (went, had, got, worked, watched...)."
      },
      writing: {
        prompt: "Conte em 6 frases o que você fez no último fim de semana. Use verbos regulares e irregulares, uma negativa com didn't e uma pergunta com Did no final.",
        min: 6,
        checks: [["Verbo regular com -ed", "\\b\\w+ed\\b"], ["Verbo irregular (went, had, got, saw, bought, met, took...)", "\\b(went|had|got|saw|bought|met|took|ate|drank|made|came|left|spent|paid|found|lost)\\b"], ["Negativa com didn't", "\\b(didn't|did not) \\w+"], ["Pergunta com Did", "\\bdid you \\w+[^?]*\\?"]],
        avoid: [["Depois de did/didn't o verbo fica básico (não \"didn't went\")", "\\b(did|didn't|did not) (\\w+ )?(went|had|got|saw|bought|met|took|ate|made|came|\\w+ed)\\b"]],
        model: "On Saturday I got up late. I had breakfast and I went to the gym. In the afternoon I watched a film with my wife. I didn't go out at night because it rained a lot. On Sunday we visited my parents and had lunch together. Did you have a good weekend?"
      },
      test: [
        { t: "fill", q: "I ___ the bus at eight. (get)", a: ["got"], tag: "past-irr" },
        { t: "fill", q: "We ___ a film last night. (watch)", a: ["watched"], tag: "past" },
        { t: "fill", q: "He ___ his keys yesterday. (lose)", a: ["lost"], tag: "past-irr" },
        { t: "fill", q: "I ___ Sean at the school. (meet)", a: ["met"], tag: "past-irr" },
        { t: "fill", q: "She ___ work at six. (leave)", a: ["left"], tag: "past-irr" },
        { t: "fill", q: "They ___ come to the party. (negativa)", a: [["didn't", "did not"]], tag: "past-neg" },
        { t: "mc", q: "Choose the correct sentence.", o: ["Did he pay the rent?", "Did he paid the rent?", "Does he paid the rent?"], a: 0, tag: "past-q" },
        { t: "mc", q: "Choose the correct sentence.", o: ["We didn't see him.", "We didn't saw him.", "We don't saw him."], a: 0, tag: "past-neg" },
        { t: "mc", q: "The past of \"take\" is:", o: ["took", "taked", "taken"], a: 0, tag: "past-irr" },
        { t: "mc", q: "The past of \"stop\" is:", o: ["stopped", "stoped", "stopt"], a: 0, tag: "past" },
        { t: "fix", q: "Last week I buy a bike.", a: ["Last week I bought a bike."], tag: "past-irr" },
        { t: "fix", q: "I didn't went to work.", a: ["I didn't go to work.", "I did not go to work."], tag: "past-neg" },
        { t: "fix", q: "Where you went yesterday?", a: ["Where did you go yesterday?"], tag: "past-q" },
        { t: "order", w: ["Did", "you", "have", "a", "good", "time?"], tag: "past-q" },
        { t: "order", w: ["I", "didn't", "do", "much."], tag: "past-neg" },
        { t: "lmc", say: "I wanted to go to Blarney, but I missed the bus, so I stayed in the city.", q: "Did the person go to Blarney?", o: ["No, he missed the bus.", "Yes, by bus.", "Yes, by taxi."], a: 0, tag: "listen" },
        { t: "dict", say: "I didn't sleep well.", a: ["I did not sleep well."], tag: "listen" },
        { t: "dict", say: "Did you see my message?", tag: "listen" }
      ]
    },

    /* ===================== A2.3 WH- QUESTIONS & DIRECTIONS ===================== */
    {
      title: "Wh- questions and directions",
      goal: "Pedir informações e entender direções na rua: onde fica, como chego, quanto tempo leva.",
      grammar:
        "<h2>Wh- questions</h2>" +
        '<div class="table-wrap"><table><tr><th>Word</th><th>Asks about</th><th>Example</th></tr>' +
        "<tr><td><b>What</b></td><td>coisa</td><td>What's your address?</td></tr><tr><td><b>Where</b></td><td>lugar</td><td>Where is the post office?</td></tr>" +
        "<tr><td><b>When</b></td><td>momento</td><td>When does the shop open?</td></tr><tr><td><b>What time</b></td><td>hora</td><td>What time is the train?</td></tr>" +
        "<tr><td><b>Who</b></td><td>pessoa</td><td>Who is your landlord?</td></tr><tr><td><b>Why</b></td><td>motivo</td><td>Why are you late? <i>Because</i>...</td></tr>" +
        "<tr><td><b>How</b></td><td>modo</td><td>How do I get to UCC?</td></tr><tr><td><b>How long</b></td><td>duração</td><td>How long does it take?</td></tr>" +
        "<tr><td><b>How far</b></td><td>distância</td><td>How far is it?</td></tr><tr><td><b>Which</b></td><td>qual (entre opções)</td><td>Which bus goes to the airport?</td></tr></table></div>" +
        "<h3>Word order</h3><p><b>Wh- + auxiliary + subject + verb</b>:<br><i>Where <b>do</b> you live? · What time <b>does</b> it open? · Where <b>did</b> you go? · Where <b>is</b> the station?</i></p>" +
        "<h3>Directions</h3><ul>" +
        "<li><b>Go straight on</b> (siga em frente) · <b>Turn left / right</b> · <b>Take the second left</b></li>" +
        "<li><b>It's on your left / right</b> · <b>at the end of the street</b> · <b>at the traffic lights</b> · <b>at the roundabout</b></li>" +
        "<li><b>next to</b> (ao lado de) · <b>opposite</b> (em frente a, do outro lado) · <b>between</b> (entre) · <b>behind</b> (atrás) · <b>in front of</b> (na frente de) · <b>beside</b> (ao lado)</li>" +
        "<li>Polite start: <b>Excuse me, could you tell me where ... is?</b> → depois de <i>could you tell me</i> a ordem é normal: <i>where the station <b>is</b></i>.</li></ul>",
      examples: [
        "Excuse me, where is the post office?",
        "Go straight on and take the second left.",
        "It's opposite the library, next to a café.",
        "How long does it take to walk to UCC?",
        "Which bus goes to the airport?",
        "Could you tell me where the station is?"
      ],
      pronunciation: "Em perguntas Wh- a entonação <b>desce</b> no final: <i>Where do you live?</i> ↘. Os irlandeses dizem distâncias em minutos: <i>It's only a five-minute walk</i>. E “<b>sure look, you can't miss it</b>” = é fácil de achar.",
      phrases: [
        ["Excuse me, how do I get to the city centre?", "Com licença, como chego ao centro?"],
        ["Is it far from here?", "É longe daqui?"],
        ["It's a ten-minute walk.", "São dez minutos a pé."],
        ["Sorry, I'm not from around here.", "Desculpe, não sou daqui."],
        ["You can't miss it.", "Não tem como errar."]
      ],
      vocab: [
        ["straight on", "em frente", "Go straight on."],
        ["turn left", "vire à esquerda", "Turn left at the bank."],
        ["turn right", "vire à direita", "Turn right after the bridge."],
        ["traffic lights", "semáforo", "Turn left at the traffic lights."],
        ["roundabout", "rotatória", "Take the first exit at the roundabout."],
        ["opposite", "em frente a, do outro lado", "It's opposite the church."],
        ["next to", "ao lado de", "The café is next to the bank."],
        ["between", "entre", "It's between the bank and the pub."],
        ["behind", "atrás de", "The car park is behind the shop."],
        ["far", "longe", "Is it far?"],
        ["walk", "caminhada, andar", "It's a five-minute walk."],
        ["post office", "correios", "Where's the post office?"],
        ["library", "biblioteca", "The library is on Grand Parade."],
        ["pharmacy", "farmácia", "Is there a pharmacy near here?"]
      ],
      dialogue: {
        title: "Asking the way to the post office",
        lines: [
          ["Luan", "Excuse me, could you tell me where the post office is?"],
          ["Woman", "The post office? Sure. Go straight on to the end of this street."],
          ["Luan", "Okay, to the end of the street."],
          ["Woman", "Then turn left at the traffic lights. It's on your right, opposite the bank."],
          ["Luan", "Opposite the bank. Is it far?"],
          ["Woman", "Not at all. It's about a five-minute walk. You can't miss it."],
          ["Luan", "Brilliant. And what time does it close?"],
          ["Woman", "Half five, I think. Good luck!"]
        ],
        questions: [
          ["Where does Luan want to go?", ["The post office", "The bank", "The bus station"], 0],
          ["What does he do at the traffic lights?", ["Turn left", "Turn right", "Go straight on"], 0],
          ["Where is it?", ["Opposite the bank", "Next to the bank", "Behind the bank"], 0],
          ["What time does it close?", ["5:30", "5:00", "6:30"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "___ do you live? In Douglas.", o: ["Where", "When", "Who"], a: 0, tag: "wh" },
        { t: "mc", q: "___ does the shop open? At nine.", o: ["What time", "How long", "Where"], a: 0, tag: "wh" },
        { t: "mc", q: "___ does it take? About twenty minutes.", o: ["How long", "How far", "How much"], a: 0, tag: "wh" },
        { t: "mc", q: "___ bus goes to the airport? The 226.", o: ["Which", "Who", "Why"], a: 0, tag: "wh" },
        { t: "mc", q: "___ are you late? Because the bus didn't come.", o: ["Why", "How", "When"], a: 0, tag: "wh" },
        { t: "fill", q: "Where ___ you go yesterday?", a: ["did"], tag: "wh", ex: "Passado: Wh- + <b>did</b> + sujeito + verbo." },
        { t: "fill", q: "What time ___ the train leave?", a: ["does"], tag: "wh" },
        { t: "fix", q: "Where you live?", a: ["Where do you live?"], tag: "wh" },
        { t: "fix", q: "Could you tell me where is the station?", a: ["Could you tell me where the station is?"], tag: "wh", ex: "Depois de <i>could you tell me</i>, ordem normal: <b>where the station is</b>." },
        { t: "mc", q: "The café is ___ the bank and the pub.", o: ["between", "opposite", "next"], a: 0, tag: "dir" },
        { t: "mc", q: "\"Siga em frente\" =", o: ["Go straight on.", "Turn straight.", "Go in front."], a: 0, tag: "dir" },
        { t: "order", w: ["Turn", "left", "at", "the", "traffic", "lights."], tag: "dir" },
        { t: "order", w: ["How", "do", "I", "get", "to", "UCC?"], tag: "wh" },
        { t: "lmc", say: "Take the second right, and the pharmacy is next to the supermarket.", q: "Where is the pharmacy?", o: ["Next to the supermarket", "Opposite the supermarket", "Behind the supermarket"], a: 0, tag: "dir" },
        { t: "dict", say: "Is it far from here?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Excuse me, how do I get to the city centre?",
          "Could you tell me where the post office is?",
          "Go straight on and turn left.",
          "It's opposite the bank.",
          "How long does it take?",
          "Is it far from here?"
        ],
        task: "Explique em voz alta (30 segundos) como ir da sua casa até a padaria ou o mercado mais próximo: go straight on, turn left, it's next to..."
      },
      writing: {
        prompt: "Um colega novo em Cork pergunta como chegar da escola até a sua casa. Escreva 5 frases com direções e uma pergunta para ele no final.",
        min: 5,
        checks: [["Usou turn left / right", "\\bturn (left|right)\\b"], ["Usou go straight on / go along", "\\bgo (straight|along|down|up)\\b"], ["Usou uma preposição de lugar (next to, opposite, between...)", "\\b(next to|opposite|between|behind|in front of|beside|on your (left|right))\\b"], ["Fez uma pergunta com Wh-", "\\b(what|where|when|why|how|which|who)\\b[^?]*\\?"]],
        model: "Take the 208 bus from the school and get off at Douglas Road. Then go straight on for two minutes. Turn right at the traffic lights. My house is on your left, opposite a small park. It's the blue door next to the shop. What time are you coming?"
      },
      test: [
        { t: "mc", q: "___ is your landlord? A man called Tom.", o: ["Who", "What", "Which"], a: 0, tag: "wh" },
        { t: "mc", q: "___ is it? It's about two kilometres.", o: ["How far", "How long", "How many"], a: 0, tag: "wh" },
        { t: "mc", q: "___ did you arrive? Last Monday.", o: ["When", "Where", "Why"], a: 0, tag: "wh" },
        { t: "mc", q: "\"Do outro lado / em frente a\" =", o: ["opposite", "behind", "between"], a: 0, tag: "dir" },
        { t: "mc", q: "\"Rotatória\" =", o: ["roundabout", "traffic lights", "corner"], a: 0, tag: "dir" },
        { t: "fill", q: "How ___ does it take to get there?", a: ["long"], tag: "wh" },
        { t: "fill", q: "Where ___ you work?", a: ["do"], tag: "wh" },
        { t: "fill", q: "Go straight ___ and turn right.", a: ["on"], tag: "dir" },
        { t: "fix", q: "What time the shop opens?", a: ["What time does the shop open?"], tag: "wh" },
        { t: "fix", q: "Where did you went?", a: ["Where did you go?"], tag: "wh" },
        { t: "fix", q: "Can you tell me where is the bank?", a: ["Can you tell me where the bank is?"], tag: "wh" },
        { t: "order", w: ["It's", "a", "five-minute", "walk."], tag: "dir" },
        { t: "order", w: ["Which", "bus", "goes", "to", "the", "airport?"], tag: "wh" },
        { t: "lmc", say: "Go straight on, turn left at the roundabout, and the library is on your right.", q: "Where do you turn left?", o: ["At the roundabout", "At the traffic lights", "At the library"], a: 0, tag: "dir" },
        { t: "lmc", say: "It's not far. It's about a ten-minute walk, behind the cathedral.", q: "Where is it?", o: ["Behind the cathedral", "Next to the cathedral", "Ten kilometres away"], a: 0, tag: "dir" },
        { t: "dict", say: "Turn right at the traffic lights.", tag: "listen" },
        { t: "dict", say: "Where is the post office?", a: ["Where's the post office?"], tag: "listen" }
      ]
    },

    /* ===================== A2.4 FOOD: COUNTABLE / SOME / ANY ===================== */
    {
      title: "Food and ordering: some / any, countable",
      goal: "Fazer compras no supermercado, pedir comida num café ou pub e entender o que o atendente pergunta.",
      grammar:
        "<h2>Countable and uncountable nouns</h2>" +
        "<ul><li><b>Countable</b> (dá para contar): an apple, two eggs, three sandwiches → têm plural.</li>" +
        "<li><b>Uncountable</b> (não se conta): water, milk, bread, rice, money, cheese, coffee (a bebida em geral) → sem plural, sem <i>a/an</i>.</li>" +
        "<li>Para contar incontáveis use uma medida: <b>a bottle of</b> water, <b>a slice of</b> bread, <b>a cup of</b> tea, <b>a loaf of</b> bread, <b>a kilo of</b> rice.</li></ul>" +
        "<h2>some / any</h2>" +
        '<div class="table-wrap"><table><tr><th></th><th>Use</th><th>Example</th></tr>' +
        "<tr><td>Affirmative</td><td><b>some</b></td><td>I need some milk. We have some eggs.</td></tr>" +
        "<tr><td>Negative</td><td><b>any</b></td><td>There isn't any bread. We don't have any eggs.</td></tr>" +
        "<tr><td>Question</td><td><b>any</b></td><td>Do you have any oat milk?</td></tr>" +
        "<tr><td>Offer / request</td><td><b>some</b></td><td>Would you like some tea? Can I have some water?</td></tr></table></div>" +
        "<h2>much / many / a lot of</h2><ul>" +
        "<li><b>How many</b> + countable: <i>How many eggs?</i> · <b>How much</b> + uncountable: <i>How much milk?</i> · <b>How much is it?</b> = preço.</li>" +
        "<li>Negativa/pergunta: <b>many</b> (countable), <b>much</b> (uncountable): <i>I don't have much time.</i></li>" +
        "<li>Afirmativa: <b>a lot of</b> serve para os dois: <i>a lot of people, a lot of rain</i>.</li></ul>" +
        "<h2>Ordering politely</h2><ul><li><b>Can I get / Can I have / I'd like</b> a chicken wrap, please.</li>" +
        "<li><b>Would you like...?</b> = Você gostaria...? → <i>Yes, please. / No, thanks.</i></li></ul>",
      examples: [
        "Can I get a chicken wrap and a bottle of water, please?",
        "I'd like some chips, please.",
        "Do you have any vegetarian options?",
        "There isn't any milk in the fridge.",
        "How many eggs do we need?",
        "Would you like some sauce with that?"
      ],
      pronunciation: "Atendentes falam rápido: <b>Anything else?</b> (“éni-thin-els”) · <b>Eat in or take away?</b> · <b>Do you want sauce with that?</b> · <b>Are you okay there?</b> (= posso ajudar?). Na Irlanda <b>chips</b> = batata frita; <b>crisps</b> = batata de pacote.",
      phrases: [
        ["Can I get a coffee, please?", "Me vê um café, por favor?"],
        ["I'd like the fish and chips, please.", "Eu queria o fish and chips."],
        ["Could we have the bill, please?", "A conta, por favor?"],
        ["Is service included?", "O serviço está incluído?"],
        ["That's all, thanks.", "Só isso, obrigado."]
      ],
      vocab: [
        ["bread", "pão", "Can you buy some bread?"],
        ["milk", "leite", "There isn't any milk."],
        ["eggs", "ovos", "We need six eggs."],
        ["cheese", "queijo", "A ham and cheese sandwich."],
        ["chicken", "frango", "I'd like the chicken curry."],
        ["chips", "batata frita", "Fish and chips, please."],
        ["crisps", "batata chips (pacote)", "A packet of crisps."],
        ["vegetables", "legumes", "I eat a lot of vegetables."],
        ["fruit", "fruta", "Do you have any fruit?"],
        ["a bottle of", "uma garrafa de", "A bottle of water, please."],
        ["a slice of", "uma fatia de", "A slice of cake."],
        ["the bill", "a conta", "Could we have the bill?"],
        ["take away", "para viagem", "Eat in or take away?"],
        ["sauce", "molho", "Any sauce with that?"]
      ],
      dialogue: {
        title: "Ordering at a chipper and shopping list",
        lines: [
          ["Staff", "Hiya, what can I get you?"],
          ["Luan", "Hi. Can I get a fish and chips, please?"],
          ["Staff", "Sure. Do you want any sauce with that?"],
          ["Luan", "Yes, some garlic sauce, please."],
          ["Staff", "Anything to drink?"],
          ["Luan", "A bottle of water. Do you have any sparkling water?"],
          ["Staff", "Sorry, we don't have any. Only still."],
          ["Luan", "That's fine. That's all, thanks."],
          ["Staff", "Eat in or take away?"],
          ["Luan", "Take away, please."]
        ],
        questions: [
          ["What does Luan order to eat?", ["Fish and chips", "A chicken wrap", "A burger"], 0],
          ["Which sauce does he want?", ["Garlic sauce", "Curry sauce", "No sauce"], 0],
          ["Do they have sparkling water?", ["No, only still water.", "Yes, they do.", "Only in cans."], 0],
          ["Does he eat there?", ["No, it's take away.", "Yes, he eats in.", "He doesn't decide."], 0]
        ]
      },
      practice: [
        { t: "mc", q: "I'd like ___ water, please.", o: ["some", "a", "any"], a: 0, tag: "some-any", ex: "Pedido / afirmativa com incontável → <b>some</b>." },
        { t: "mc", q: "There isn't ___ bread.", o: ["any", "some", "a"], a: 0, tag: "some-any" },
        { t: "mc", q: "Do you have ___ eggs?", o: ["any", "a", "much"], a: 0, tag: "some-any" },
        { t: "mc", q: "How ___ eggs do we need?", o: ["many", "much", "lot"], a: 0, tag: "much-many", ex: "Eggs (contável) → <b>How many</b>." },
        { t: "mc", q: "How ___ milk is there?", o: ["much", "many", "a lot"], a: 0, tag: "much-many" },
        { t: "mc", q: "Choose the correct sentence.", o: ["Can I have some bread?", "Can I have a bread?", "Can I have breads?"], a: 0, tag: "count", ex: "<b>bread</b> é incontável: some bread / a loaf of bread." },
        { t: "fill", q: "Can I have a ___ of water, please?", a: ["bottle"], tag: "count" },
        { t: "fill", q: "I don't have ___ time. (pouco tempo)", a: ["much"], tag: "much-many" },
        { t: "fill", q: "Would you ___ some tea?", a: ["like"], tag: "order-food" },
        { t: "fix", q: "I want a chips.", a: ["I'd like some chips.", "I would like some chips.", "Can I have some chips?", "Can I get some chips?", "I want some chips."], tag: "count" },
        { t: "fix", q: "Do you have some vegetarian options?", a: ["Do you have any vegetarian options?"], tag: "some-any" },
        { t: "order", w: ["Could", "we", "have", "the", "bill,", "please?"], tag: "order-food" },
        { t: "order", w: ["Eat", "in", "or", "take", "away?"], tag: "order-food" },
        { t: "lmc", say: "We need some milk, six eggs and a loaf of bread. We don't need any cheese.", q: "What don't they need?", o: ["Cheese", "Eggs", "Bread"], a: 0, tag: "listen" },
        { t: "dict", say: "Anything else?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Can I get a chicken wrap, please?",
          "Do you have any vegetarian options?",
          "Some garlic sauce, please.",
          "That's all, thanks.",
          "Could we have the bill, please?",
          "Take away, please."
        ],
        task: "Simule em voz alta um pedido completo num pub: cumprimente, peça um prato e uma bebida, responda \"Anything else?\" e peça a conta."
      },
      writing: {
        prompt: "Escreva sua lista de compras da semana em Cork em 5 frases (I need some... / We don't have any... / I need a bottle of...) e termine com um pedido educado num café.",
        min: 5,
        checks: [["Usou some", "\\bsome\\b"], ["Usou any em negativa ou pergunta", "\\b(don't|doesn't|isn't|aren't|haven't|any)\\b.*\\bany\\b|\\bany\\b"], ["Usou uma medida (a bottle / slice / loaf / kilo / packet of)", "\\ba (bottle|slice|loaf|kilo|packet|cup|carton|bag|box) of\\b"], ["Pedido educado (Can I get / Can I have / I'd like)", "\\b(can i get|can i have|i'd like|i would like)\\b"]],
        avoid: [["Não usar \"a bread / a milk / a water\"", "\\ba (bread|milk|water|rice|cheese|money)\\b"], ["Não usar some em pergunta tipo \"Do you have some\"", "\\bdo you have some\\b"]],
        model: "This week I need some milk and a loaf of bread. I need a dozen eggs and a kilo of rice. We don't have any cheese. There isn't any fruit in the fridge. I also need a bottle of olive oil. In the café: Can I get a cappuccino and a slice of carrot cake, please?"
      },
      test: [
        { t: "mc", q: "We need ___ potatoes.", o: ["some", "any", "a"], a: 0, tag: "some-any" },
        { t: "mc", q: "Is there ___ coffee left?", o: ["any", "some", "many"], a: 0, tag: "some-any" },
        { t: "mc", q: "How ___ people are coming?", o: ["many", "much", "lot of"], a: 0, tag: "much-many" },
        { t: "mc", q: "How ___ is the fish and chips?", o: ["much", "many", "price"], a: 0, tag: "much-many" },
        { t: "mc", q: "Which is uncountable?", o: ["rice", "apple", "sandwich"], a: 0, tag: "count" },
        { t: "mc", q: "In Ireland, \"crisps\" are:", o: ["batata de pacote", "batata frita quente", "biscoitos"], a: 0, tag: "vocab" },
        { t: "fill", q: "There aren't ___ tomatoes.", a: ["any"], tag: "some-any" },
        { t: "fill", q: "Can I have a ___ of cake, please?", a: [["slice", "piece"]], tag: "count" },
        { t: "fill", q: "I'd ___ the chicken curry, please.", a: ["like"], tag: "order-food" },
        { t: "fix", q: "Can I have a milk?", a: ["Can I have some milk?", "Can I have a glass of milk?", "Can I have a bottle of milk?", "Can I have a carton of milk?"], tag: "count" },
        { t: "fix", q: "How much eggs do you need?", a: ["How many eggs do you need?"], tag: "much-many" },
        { t: "fix", q: "We don't have some bread.", a: ["We don't have any bread.", "We do not have any bread."], tag: "some-any" },
        { t: "order", w: ["Would", "you", "like", "some", "sauce?"], tag: "order-food" },
        { t: "order", w: ["Can", "I", "get", "a", "bottle", "of", "water?"], tag: "order-food" },
        { t: "lmc", say: "Are you okay there? Do you want to eat in or take away?", q: "What is the staff asking?", o: ["If you eat there or take the food", "If you are sick", "If you want sauce"], a: 0, tag: "listen" },
        { t: "lmc", say: "Sorry, we don't have any chicken left. Would you like the beef instead?", q: "What's the problem?", o: ["There's no chicken.", "There's no beef.", "The kitchen is closed."], a: 0, tag: "listen" },
        { t: "dict", say: "Could we have the bill, please?", tag: "listen" },
        { t: "dict", say: "Do you have any oat milk?", tag: "listen" }
      ]
    },

    /* ===================== A2.5 COMPARATIVES / SUPERLATIVES ===================== */
    {
      title: "Comparatives and superlatives",
      goal: "Comparar quartos, bairros, preços e empregos para tomar decisões: mais barato, mais perto, o melhor.",
      grammar:
        "<h2>Comparing two things: comparatives</h2>" +
        '<div class="table-wrap"><table><tr><th>Adjective</th><th>Rule</th><th>Comparative</th></tr>' +
        "<tr><td>short (1 syllable): cheap, near, big</td><td><b>+ er</b> (+ than)</td><td>cheap<b>er</b> than · near<b>er</b> · bi<b>gg</b>er</td></tr>" +
        "<tr><td>ends in -y: easy, busy</td><td><b>y → ier</b></td><td>eas<b>ier</b>, bus<b>ier</b></td></tr>" +
        "<tr><td>long (2+ syllables): expensive, modern</td><td><b>more</b> + adj</td><td><b>more</b> expensive than</td></tr>" +
        "<tr><td>irregular</td><td></td><td>good → <b>better</b> · bad → <b>worse</b> · far → <b>further</b></td></tr></table></div>" +
        "<p><i>The room in Douglas is <b>cheaper than</b> the room in the city centre.</i></p>" +
        "<h2>The top of the group: superlatives</h2>" +
        '<div class="table-wrap"><table><tr><th>Comparative</th><th>Superlative</th></tr>' +
        "<tr><td>cheaper</td><td><b>the cheapest</b></td></tr><tr><td>busier</td><td><b>the busiest</b></td></tr>" +
        "<tr><td>more expensive</td><td><b>the most expensive</b></td></tr><tr><td>better / worse / further</td><td><b>the best / the worst / the furthest</b></td></tr></table></div>" +
        "<p><i>This is <b>the cheapest</b> room in the house. Cork is <b>the best</b> city in Ireland! (says every Corkonian)</i></p>" +
        "<h3>Equal / not equal</h3><ul><li><b>as ... as</b>: <i>Douglas is <b>as</b> safe <b>as</b> Ballincollig.</i></li>" +
        "<li><b>not as ... as</b>: <i>The bus isn't <b>as</b> fast <b>as</b> the train.</i></li></ul>" +
        '<div class="tip">Nunca junte os dois: <b>cheaper</b> ou <b>more expensive</b>, nunca “more cheaper”.</div>',
      examples: [
        "The room in Douglas is cheaper than the room in the city centre.",
        "The city centre is more expensive, but it's nearer to the school.",
        "Lidl is the cheapest supermarket on my street.",
        "My English is better than last year.",
        "The weather in Cork is worse than in Rio.",
        "The bus isn't as fast as a motorcycle."
      ],
      pronunciation: "<b>than</b> é fraco: “cheaper than” soa “tchí-pâr-dhân”. Em Cork, a cidade é chamada de <b>the real capital</b> pelos moradores, e eles adoram comparar com Dublin.",
      phrases: [
        ["Which one is cheaper?", "Qual é mais barato?"],
        ["It's further from the city.", "É mais longe da cidade."],
        ["What's the best way to get there?", "Qual é o melhor jeito de chegar?"],
        ["It's not as good as the other one.", "Não é tão bom quanto o outro."]
      ],
      vocab: [
        ["cheap", "barato", "This room is cheap."],
        ["expensive", "caro", "Dublin is more expensive."],
        ["near", "perto", "It's nearer to the school."],
        ["far", "longe", "It's further from the centre."],
        ["big", "grande", "This room is bigger."],
        ["small", "pequeno", "The kitchen is smaller."],
        ["safe", "seguro", "Is the area safe?"],
        ["quiet", "silencioso", "Douglas is quieter."],
        ["noisy", "barulhento", "The city centre is noisier."],
        ["modern", "moderno", "This flat is more modern."],
        ["old", "velho, antigo", "The house is older."],
        ["better", "melhor", "This one is better."],
        ["worse", "pior", "The traffic is worse at five."],
        ["the best", "o melhor", "It's the best café in Cork."]
      ],
      dialogue: {
        title: "Choosing between two rooms",
        lines: [
          ["Diego", "So, which room do you prefer?"],
          ["Luan", "The room in Douglas is cheaper. It's 650 a month."],
          ["Diego", "And the one in the city centre?"],
          ["Luan", "That one is more expensive, 800, but it's nearer to the school."],
          ["Diego", "Douglas is quieter and safer, I think."],
          ["Luan", "True, but the bus from Douglas is slower in the morning. The traffic is the worst at eight."],
          ["Diego", "Which room is bigger?"],
          ["Luan", "The Douglas one. It's the biggest room I saw."],
          ["Diego", "Then Douglas is the best option for you!"]
        ],
        questions: [
          ["Which room is cheaper?", ["The room in Douglas", "The room in the city centre", "They are the same price."], 0],
          ["Why is the city centre room good?", ["It's nearer to the school.", "It's bigger.", "It's quieter."], 0],
          ["When is the traffic the worst?", ["At eight", "At six", "At night"], 0],
          ["What does Diego think is the best option?", ["Douglas", "The city centre", "Neither"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "Lidl is ___ than Dunnes. (cheap)", a: ["cheaper"], tag: "comp" },
        { t: "fill", q: "Dublin is ___ than Cork. (expensive)", a: ["more expensive"], tag: "comp", ex: "Adjetivo longo → <b>more</b> expensive." },
        { t: "fill", q: "My room is ___ than yours. (big)", a: ["bigger"], tag: "comp", ex: "big → dobra o g → <b>bigger</b>." },
        { t: "fill", q: "The city centre is ___ than Douglas. (busy)", a: ["busier"], tag: "comp" },
        { t: "fill", q: "My English is ___ now. (good)", a: ["better"], tag: "comp" },
        { t: "fill", q: "This is ___ café in Cork. (good)", a: ["the best"], tag: "sup" },
        { t: "fill", q: "It's ___ room in the house. (cheap)", a: ["the cheapest"], tag: "sup" },
        { t: "mc", q: "The weather today is ___ than yesterday.", o: ["worse", "badder", "more bad"], a: 0, tag: "comp" },
        { t: "mc", q: "Choose the correct sentence.", o: ["It's cheaper than the other one.", "It's more cheaper than the other one.", "It's cheaper that the other one."], a: 0, tag: "comp" },
        { t: "mc", q: "The bus isn't ___ fast ___ the train.", o: ["as / as", "more / than", "so / that"], a: 0, tag: "comp" },
        { t: "fix", q: "This flat is more big than the other.", a: ["This flat is bigger than the other.", "This flat is bigger than the other one."], tag: "comp" },
        { t: "fix", q: "It's the most cheap option.", a: ["It's the cheapest option.", "It is the cheapest option."], tag: "sup" },
        { t: "order", w: ["Which", "one", "is", "nearer", "to", "the", "school?"], tag: "comp" },
        { t: "lmc", say: "The first job pays more, but the second one is closer to home and the hours are better.", q: "What's better about the second job?", o: ["Closer to home and better hours", "More money", "Nothing"], a: 0, tag: "listen" },
        { t: "dict", say: "Which one is cheaper?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "The room in Douglas is cheaper.",
          "The city centre is more expensive.",
          "It's nearer to the school.",
          "The traffic is the worst at eight.",
          "It's the best option for me.",
          "The bus isn't as fast as the train."
        ],
        task: "Compare em voz alta (45 segundos) o Rio e Cork: o tempo, os preços, o trânsito, a comida. Use comparativos e um superlativo."
      },
      writing: {
        prompt: "Compare duas opções de moradia em Cork (ou dois bairros do Rio) em 5 frases. Use comparativos (-er, more), um superlativo e decida qual é a melhor.",
        min: 5,
        checks: [["Comparativo com -er + than", "\\b\\w+er than\\b"], ["Comparativo com more + than", "\\bmore \\w+ than\\b"], ["Superlativo (the -est / the most / the best)", "\\bthe (\\w+est|most \\w+|best|worst)\\b"], ["Usou better ou worse", "\\b(better|worse)\\b"]],
        avoid: [["Não usar \"more cheaper / more bigger\"", "\\bmore \\w+er\\b"], ["Não usar \"that\" no lugar de than", "\\b\\w+er that\\b"]],
        model: "The room in Douglas is cheaper than the room in the city centre. The city centre room is more expensive than the Douglas room, but it's nearer to my school. The location is better. Douglas is quieter and safer. The bus from Douglas is slower in the morning. I think Douglas is the best option for me because it's bigger and cheaper."
      },
      test: [
        { t: "fill", q: "Cork is ___ than Dublin. (small)", a: ["smaller"], tag: "comp" },
        { t: "fill", q: "This sofa is ___ than the old one. (comfortable)", a: ["more comfortable"], tag: "comp" },
        { t: "fill", q: "Today is ___ than yesterday. (hot)", a: ["hotter"], tag: "comp" },
        { t: "fill", q: "Is your new job ___ than the old one? (easy)", a: ["easier"], tag: "comp" },
        { t: "fill", q: "It's ___ restaurant in town. (expensive)", a: ["the most expensive"], tag: "sup" },
        { t: "fill", q: "That was ___ day of my life! (bad)", a: ["the worst"], tag: "sup" },
        { t: "mc", q: "Ballincollig is ___ from the city than Blackrock.", o: ["further", "farer", "more far"], a: 0, tag: "comp" },
        { t: "mc", q: "Choose the correct sentence.", o: ["She's taller than me.", "She's more tall than me.", "She's taller that me."], a: 0, tag: "comp" },
        { t: "mc", q: "Choose the correct sentence.", o: ["It's the busiest street in Cork.", "It's the most busy street in Cork.", "It's the busier street in Cork."], a: 0, tag: "sup" },
        { t: "mc", q: "My flat is ___ big ___ yours. (igual)", o: ["as / as", "so / as", "more / than"], a: 0, tag: "comp" },
        { t: "fix", q: "The weather is more bad in winter.", a: ["The weather is worse in winter."], tag: "comp" },
        { t: "fix", q: "This is the more good pizza.", a: ["This is the best pizza."], tag: "sup" },
        { t: "order", w: ["What's", "the", "best", "way", "to", "get", "there?"], tag: "sup" },
        { t: "order", w: ["It's", "more", "expensive", "than", "the", "other", "one."], tag: "comp" },
        { t: "lmc", say: "The bus is cheaper, but the train is faster and more comfortable.", q: "What's the advantage of the bus?", o: ["It's cheaper.", "It's faster.", "It's more comfortable."], a: 0, tag: "listen" },
        { t: "lmc", say: "Of the three flats, the one on Western Road is the biggest, but it's also the most expensive.", q: "Which flat is the biggest?", o: ["The one on Western Road", "The cheapest one", "We don't know"], a: 0, tag: "listen" },
        { t: "dict", say: "It's the cheapest room in the house.", a: ["It is the cheapest room in the house."], tag: "listen" }
      ]
    },

    /* ===================== A2.6 FUTURE: GOING TO + PLANS ===================== */
    {
      title: "Future: going to and plans",
      goal: "Falar de planos e combinar programas com amigos: o que você vai fazer no fim de semana, quando vai viajar.",
      grammar:
        "<h2>going to: plans and intentions</h2>" +
        "<p><b>am / is / are + going to + verb</b> = o que você <b>já decidiu</b> fazer.</p>" +
        '<div class="table-wrap"><table><tr><th>Affirmative</th><th>Negative</th><th>Question</th></tr>' +
        "<tr><td>I'm <b>going to</b> study tonight.</td><td>She <b>isn't going to</b> come.</td><td><b>Are</b> you <b>going to</b> look for a job?</td></tr></table></div>" +
        "<p>Também para algo que você <b>vê</b> que vai acontecer: <i>Look at those clouds. It's <b>going to</b> rain.</i></p>" +
        "<h2>Present Continuous for arrangements</h2>" +
        "<p>Para compromissos <b>com dia e hora marcados</b>, use o Present Continuous com uma palavra de futuro:</p>" +
        "<ul><li><i>I'm <b>meeting</b> Diego <b>on Saturday</b>.</i></li><li><i>We're <b>flying</b> to Dublin <b>next week</b>.</i></li>" +
        "<li><i>What are you <b>doing tonight</b>?</i> = Que você vai fazer hoje à noite?</li></ul>" +
        "<h3>Future time words</h3><p><b>tonight · tomorrow · this weekend · next week / month / year · in two weeks · soon</b></p>" +
        "<h3>Making plans with friends</h3><ul>" +
        "<li>Invite: <b>Are you free on Saturday? · Do you want to go for a pint? · Fancy a coffee?</b> (Irish/British: fancy = quer?)</li>" +
        "<li>Accept: <b>Sounds good! · I'd love to. · Deadly!</b> (Cork slang: excelente)</li>" +
        "<li>Refuse: <b>Sorry, I can't. I'm working on Saturday. · Maybe next time.</b></li></ul>",
      examples: [
        "I'm going to look for a part-time job next month.",
        "We're going to visit Kinsale this weekend.",
        "Look at the sky. It's going to rain.",
        "I'm meeting Sean at seven tonight.",
        "Are you free on Saturday? Do you want to go to the match?",
        "Sorry, I can't. I'm working on Saturday."
      ],
      pronunciation: "Na fala, <b>going to</b> vira <b>gonna</b>: “I'm gonna study”. Entenda, mas escreva <i>going to</i>. <b>Fancy a pint?</b> = Quer tomar uma cerveja? <b>Grand so</b> = Combinado então.",
      phrases: [
        ["What are you doing this weekend?", "O que você vai fazer no fim de semana?"],
        ["Are you free on Saturday?", "Você está livre no sábado?"],
        ["Fancy a coffee?", "Quer um café?"],
        ["Sounds good!", "Boa ideia!"],
        ["Maybe next time.", "Quem sabe na próxima."]
      ],
      vocab: [
        ["plan", "plano, planejar", "What are your plans?"],
        ["tonight", "hoje à noite", "I'm studying tonight."],
        ["tomorrow", "amanhã", "See you tomorrow."],
        ["next week", "semana que vem", "I'm going to Dublin next week."],
        ["soon", "em breve", "I'm going to find a job soon."],
        ["free", "livre, grátis", "Are you free tonight?"],
        ["fancy", "estar a fim de (Irl/UK)", "Fancy a pint?"],
        ["invite", "convidar", "Sean invited me to his party."],
        ["look for", "procurar", "I'm going to look for a job."],
        ["visit", "visitar", "We're going to visit Kinsale."],
        ["trip", "viagem curta", "We're planning a trip to Galway."],
        ["book", "reservar", "I'm going to book a hostel."],
        ["sounds good", "parece bom, boa", "A coffee? Sounds good!"],
        ["deadly", "excelente (gíria Cork)", "The concert was deadly!"]
      ],
      dialogue: {
        title: "Making weekend plans",
        lines: [
          ["Aoife", "Luan, what are you doing this weekend?"],
          ["Luan", "I'm working on Saturday morning, but I'm free in the afternoon."],
          ["Aoife", "A few of us are going to Kinsale on Saturday. Fancy coming?"],
          ["Luan", "Sounds good! What time are you leaving?"],
          ["Aoife", "We're getting the two o'clock bus from Parnell Place."],
          ["Luan", "Perfect, I finish at one. Are you going to stay there for dinner?"],
          ["Aoife", "Yeah, we're going to have seafood. Then we're getting the last bus back."],
          ["Luan", "Deadly. I'm going to bring my jacket. It's going to rain, as usual!"]
        ],
        questions: [
          ["When is Luan working?", ["On Saturday morning", "On Saturday afternoon", "On Sunday"], 0],
          ["Where are they going?", ["Kinsale", "Galway", "Dublin"], 0],
          ["What time is the bus?", ["Two o'clock", "One o'clock", "Twelve o'clock"], 0],
          ["What are they going to eat?", ["Seafood", "Pizza", "Fish and chips"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I'm ___ to study tonight.", a: ["going"], tag: "going-to" },
        { t: "fill", q: "She ___ going to come. She's sick. (negativa)", a: [["isn't", "is not", "'s not"]], tag: "going-to" },
        { t: "fill", q: "___ you going to look for a job?", a: ["Are"], tag: "going-to" },
        { t: "fill", q: "We're going ___ visit Galway.", a: ["to"], tag: "going-to" },
        { t: "mc", q: "Look at those clouds! It ___ rain.", o: ["is going to", "goes to", "going"], a: 0, tag: "going-to" },
        { t: "mc", q: "I ___ Sean at seven tonight. (combinado)", o: ["am meeting", "meet", "meeting"], a: 0, tag: "future-pc" },
        { t: "mc", q: "What ___ this weekend?", o: ["are you doing", "do you do", "you are doing"], a: 0, tag: "future-pc" },
        { t: "mc", q: "\"Fancy a coffee?\" means:", o: ["Do you want a coffee?", "Is the coffee expensive?", "Do you like fancy coffee?"], a: 0, tag: "vocab" },
        { t: "mc", q: "A friend invites you, but you work. You say:", o: ["Sorry, I can't. I'm working.", "No.", "I don't want."], a: 0, tag: "going-to" },
        { t: "fix", q: "I going to buy a bike.", a: ["I'm going to buy a bike.", "I am going to buy a bike."], tag: "going-to" },
        { t: "fix", q: "We are going to visiting Blarney.", a: ["We are going to visit Blarney.", "We're going to visit Blarney."], tag: "going-to" },
        { t: "order", w: ["Are", "you", "free", "on", "Saturday?"], tag: "future-pc" },
        { t: "order", w: ["I'm", "going", "to", "book", "a", "hostel."], tag: "going-to" },
        { t: "lmc", say: "I'm not going to the party on Friday. I'm flying to Lisbon on Thursday night.", q: "Why isn't the person going to the party?", o: ["He's travelling.", "He's working.", "He's sick."], a: 0, tag: "listen" },
        { t: "dict", say: "What are you doing this weekend?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "What are you doing this weekend?",
          "I'm going to look for a part-time job.",
          "I'm meeting Sean at seven tonight.",
          "Are you free on Saturday?",
          "Sounds good! What time are you leaving?",
          "Sorry, I can't. I'm working on Saturday."
        ],
        task: "Grave 45 segundos sobre seus planos para o intercâmbio: quando você vai para Cork, onde vai morar, o que vai estudar e o que vai fazer no primeiro fim de semana."
      },
      writing: {
        prompt: "Mande uma mensagem (5 frases) convidando um colega para um programa no fim de semana. Diga o que vocês vão fazer, a que horas, e pergunte se ele está livre.",
        min: 5,
        checks: [["Usou going to + verbo", "\\bgoing to \\w+"], ["Usou Present Continuous com futuro (I'm meeting / We're leaving...)", "\\b(I'm|we're|they're|he's|she's|I am|we are) \\w+ing\\b"], ["Palavra de futuro (tomorrow, tonight, next, this weekend, on Saturday...)", "\\b(tomorrow|tonight|next|this weekend|on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|soon)\\b"], ["Fez uma pergunta / convite", "\\?"]],
        avoid: [["Não esquecer am/is/are antes de going to", "\\b(I|we|they|he|she) going to\\b", ""], ["Depois de going to, verbo básico (não going to visiting)", "\\bgoing to \\w+ing\\b"]],
        model: "Hi Sean! Are you free on Saturday? Diego and I are going to watch the match at a pub on Oliver Plunkett Street. We're meeting at the Grand Parade at seven. After the match we're going to have dinner. Fancy coming?"
      },
      test: [
        { t: "fill", q: "They're going to ___ a car. (buy)", a: ["buy"], tag: "going-to" },
        { t: "fill", q: "I ___ going to work tomorrow. I'm off. (negativa)", a: [["am not", "'m not"]], tag: "going-to" },
        { t: "fill", q: "___ she going to stay in Cork?", a: ["Is"], tag: "going-to" },
        { t: "fill", q: "We're ___ the 10 a.m. train tomorrow. (take)", a: ["taking"], tag: "future-pc" },
        { t: "mc", q: "Choose the correct sentence.", o: ["I'm going to call the landlord.", "I going to call the landlord.", "I'm going call the landlord."], a: 0, tag: "going-to" },
        { t: "mc", q: "Choose the correct sentence.", o: ["What are you doing tonight?", "What do you doing tonight?", "What you are doing tonight?"], a: 0, tag: "future-pc" },
        { t: "mc", q: "The sky is black. It ___.", o: ["is going to rain", "rains", "rained"], a: 0, tag: "going-to" },
        { t: "mc", q: "Sean: \"Fancy a pint tonight?\" You accept:", o: ["Sounds good!", "Maybe next time.", "I'm fancy."], a: 0, tag: "going-to" },
        { t: "mc", q: "\"Next week\" is:", o: ["a semana que vem", "a semana passada", "esta semana"], a: 0, tag: "vocab" },
        { t: "fix", q: "She going to start a new job.", a: ["She's going to start a new job.", "She is going to start a new job."], tag: "going-to" },
        { t: "fix", q: "Are you going to working tomorrow?", a: ["Are you going to work tomorrow?"], tag: "going-to" },
        { t: "fix", q: "I meet Diego tomorrow at six. (combinado)", a: ["I'm meeting Diego tomorrow at six.", "I am meeting Diego tomorrow at six."], tag: "future-pc" },
        { t: "order", w: ["What", "are", "you", "going", "to", "do?"], tag: "going-to" },
        { t: "order", w: ["We're", "flying", "to", "Dublin", "next", "week."], tag: "future-pc" },
        { t: "lmc", say: "I can't make it on Friday, but I'm free on Sunday afternoon. Is that okay?", q: "When is the person free?", o: ["Sunday afternoon", "Friday", "Saturday afternoon"], a: 0, tag: "listen" },
        { t: "lmc", say: "We're going to rent a car and drive around West Cork for three days.", q: "How are they going to travel?", o: ["By car", "By bus", "By train"], a: 0, tag: "listen" },
        { t: "dict", say: "Are you free on Saturday?", tag: "listen" }
      ]
    },

    /* ===================== A2.7 HEALTH ===================== */
    {
      title: "Health: pharmacy and GP",
      goal: "Explicar o que você está sentindo, marcar consulta no GP (clínico geral) e pedir remédio na farmácia.",
      grammar:
        "<h2>Saying what's wrong</h2>" +
        '<div class="table-wrap"><table><tr><th>Structure</th><th>Examples</th></tr>' +
        "<tr><td><b>I have / I've got</b> a + problem</td><td>I have <b>a headache</b> / <b>a sore throat</b> / <b>a cold</b> / <b>a temperature</b> / <b>a cough</b>.</td></tr>" +
        "<tr><td><b>My ... hurts</b> / <b>... hurt</b></td><td>My back hurts. My feet hurt. <b>It hurts here.</b></td></tr>" +
        "<tr><td><b>I feel</b> + adjective</td><td>I feel sick (enjoado) / dizzy (tonto) / tired / better.</td></tr>" +
        "<tr><td><b>I'm</b> + adjective</td><td>I'm allergic to penicillin. I'm not feeling well.</td></tr></table></div>" +
        "<p><b>-ache</b> = dor contínua: <i>headache, toothache, stomach ache, backache</i>. <b>sore</b> = dolorido: <i>sore throat, sore eyes</i>.</p>" +
        "<h2>How long? → for / since</h2>" +
        "<ul><li><b>for</b> + período: <i>I've had a cough <b>for</b> three days.</i></li>" +
        "<li><b>since</b> + ponto de início: <i>... <b>since</b> Monday.</i></li>" +
        "<li>Forma simples para A2: <i>It started <b>three days ago</b>.</i></li></ul>" +
        "<h2>Advice: should</h2><p>O médico ou farmacêutico vai dizer: <i>You <b>should</b> rest. You <b>should</b> drink a lot of water. You <b>shouldn't</b> go to work.</i> (should + verbo básico)</p>" +
        "<h3>Ireland tips</h3><ul><li><b>GP</b> = clínico geral. Você liga para marcar: <i>I'd like to make an appointment, please.</i></li>" +
        "<li><b>Prescription</b> = receita. Remédios simples: peça ao <b>pharmacist</b>. Emergência: <b>112 / 999</b>; pronto-socorro = <b>A&amp;E</b>.</li></ul>",
      examples: [
        "I'd like to make an appointment with the GP, please.",
        "I have a sore throat and a temperature.",
        "My back hurts when I lift things.",
        "It started three days ago.",
        "Do you have anything for a headache?",
        "You should rest and drink a lot of water."
      ],
      pronunciation: "<b>ache</b> soa “eik”: headache = “hé-deik”. <b>throat</b> = “throut” (língua entre os dentes). Os irlandeses dizem <b>I'm not great</b> ou <b>I'm feeling a bit off</b> quando não estão bem.",
      phrases: [
        ["I'd like to make an appointment, please.", "Gostaria de marcar uma consulta."],
        ["I'm not feeling well.", "Não estou me sentindo bem."],
        ["Do you have anything for a cold?", "Tem algo para resfriado?"],
        ["How often should I take it?", "De quanto em quanto tempo devo tomar?"],
        ["Do I need a prescription?", "Preciso de receita?"]
      ],
      vocab: [
        ["headache", "dor de cabeça", "I have a headache."],
        ["sore throat", "dor de garganta", "She has a sore throat."],
        ["cough", "tosse", "I've got a bad cough."],
        ["cold", "resfriado", "I think I have a cold."],
        ["temperature", "febre", "He has a temperature."],
        ["stomach ache", "dor de barriga", "I have a stomach ache."],
        ["hurt", "doer, machucar", "My knee hurts."],
        ["dizzy", "tonto", "I feel dizzy."],
        ["appointment", "consulta, horário marcado", "I have an appointment at ten."],
        ["prescription", "receita médica", "You need a prescription."],
        ["tablets", "comprimidos", "Take two tablets a day."],
        ["pharmacist", "farmacêutico", "Ask the pharmacist."],
        ["rest", "descansar", "You should rest."],
        ["allergic to", "alérgico a", "I'm allergic to penicillin."]
      ],
      dialogue: {
        title: "Calling the GP and at the pharmacy",
        lines: [
          ["Receptionist", "Good morning, Douglas Medical Centre."],
          ["Luan", "Hi. I'd like to make an appointment with a GP, please. I'm not feeling well."],
          ["Receptionist", "What's the problem?"],
          ["Luan", "I have a sore throat and a temperature. It started three days ago."],
          ["Receptionist", "Okay. The doctor can see you today at quarter to four."],
          ["Luan", "Great, thanks. Is it 60 euro?"],
          ["Receptionist", "It's 65. Can I have your name and date of birth?"],
          ["Luan", "It's Luan, L-U-A-N. My date of birth is the fifth of March, 1988."]
        ],
        questions: [
          ["What's wrong with Luan?", ["Sore throat and temperature", "Headache and cough", "Back pain"], 0],
          ["When did it start?", ["Three days ago", "Yesterday", "A week ago"], 0],
          ["What time is the appointment?", ["3:45", "4:15", "3:15"], 0],
          ["How much is it?", ["€65", "€60", "€56"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I have a ___. My head hurts.", a: ["headache"], tag: "health" },
        { t: "fill", q: "My back ___. (doer)", a: ["hurts"], tag: "health", ex: "My back = it → <b>hurts</b>." },
        { t: "fill", q: "You ___ rest and drink water. (conselho)", a: ["should"], tag: "health" },
        { t: "fill", q: "I've had a cough ___ three days.", a: ["for"], tag: "health", ex: "Período → <b>for</b>." },
        { t: "fill", q: "I've had a cough ___ Monday.", a: ["since"], tag: "health", ex: "Ponto de início → <b>since</b>." },
        { t: "mc", q: "\"Febre\" in English:", o: ["a temperature", "a fever hot", "a cold"], a: 0, tag: "health" },
        { t: "mc", q: "\"Dor de garganta\":", o: ["a sore throat", "a throat ache pain", "a neck hurt"], a: 0, tag: "health" },
        { t: "mc", q: "To book a doctor you say:", o: ["I'd like to make an appointment.", "I want a doctor now.", "Give me a consultation."], a: 0, tag: "health" },
        { t: "mc", q: "Choose the correct sentence.", o: ["You should take these tablets.", "You should to take these tablets.", "You should taking these tablets."], a: 0, tag: "health" },
        { t: "fix", q: "I am with headache.", a: ["I have a headache.", "I've got a headache.", "I have got a headache."], tag: "health" },
        { t: "fix", q: "My feet hurts.", a: ["My feet hurt."], tag: "health", ex: "feet = plural → <b>hurt</b>." },
        { t: "order", w: ["Do", "you", "have", "anything", "for", "a", "cold?"], tag: "health" },
        { t: "order", w: ["I'm", "allergic", "to", "penicillin."], tag: "health" },
        { t: "lmc", say: "Take one tablet three times a day after meals, for five days.", q: "How many tablets a day?", o: ["Three", "One", "Five"], a: 0, tag: "listen" },
        { t: "dict", say: "I'm not feeling well.", a: ["I am not feeling well."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I'd like to make an appointment, please.",
          "I have a sore throat and a temperature.",
          "It started three days ago.",
          "My back hurts.",
          "Do you have anything for a headache?",
          "I'm allergic to penicillin."
        ],
        task: "Simule a ligação para o GP (45 segundos): diga que quer marcar consulta, explique 2 sintomas, há quanto tempo começou e dê seu nome e data de nascimento."
      },
      writing: {
        prompt: "Escreva um e-mail curto (5 frases) para a sua escola dizendo que você não vai à aula hoje porque está doente. Explique os sintomas, desde quando, e o que vai fazer (vai ao GP?).",
        min: 5,
        checks: [["Usou um sintoma com have / have got", "\\b(have|have got|'ve got|'ve had|has) (a |an )?\\w*(ache|sore throat|cold|cough|temperature|flu)"], ["Usou hurt(s) ou feel", "\\b(hurts?|feel|feeling)\\b"], ["Disse quando começou (ago / since / for)", "\\b(ago|since|for (two|three|four|\\d) )"], ["Usou going to / appointment", "\\b(going to|appointment)\\b"]],
        avoid: [["Não usar \"I am with...\" para sintomas", "\\bI('m| am) with (a |an )?\\w*(ache|throat|cold|cough|fever|temperature)"]],
        model: "Dear Mary, I'm sorry, but I can't come to class today. I'm not feeling well. I have a sore throat and a temperature. It started two days ago. I'm going to see the GP this afternoon. I hope to be back on Wednesday. Best regards, Luan"
      },
      test: [
        { t: "fill", q: "I've got a bad ___. (tosse)", a: ["cough"], tag: "health" },
        { t: "fill", q: "My stomach ___.", a: ["hurts"], tag: "health" },
        { t: "fill", q: "You ___ go to work today. Stay at home. (conselho negativo)", a: [["shouldn't", "should not"]], tag: "health" },
        { t: "fill", q: "It started two days ___.", a: ["ago"], tag: "health" },
        { t: "mc", q: "I feel ___. Everything is spinning.", o: ["dizzy", "sore", "allergic"], a: 0, tag: "health" },
        { t: "mc", q: "In Ireland, the family doctor is called:", o: ["the GP", "the A&E", "the pharmacist"], a: 0, tag: "health" },
        { t: "mc", q: "\"Receita médica\":", o: ["prescription", "recipe", "receipt"], a: 0, tag: "health" },
        { t: "mc", q: "Choose the correct sentence.", o: ["I have a toothache.", "I have a tooth pain hurt.", "I am toothache."], a: 0, tag: "health" },
        { t: "mc", q: "I've had this headache ___ Friday.", o: ["since", "for", "ago"], a: 0, tag: "health" },
        { t: "fix", q: "I am with a cold.", a: ["I have a cold.", "I've got a cold.", "I have got a cold."], tag: "health" },
        { t: "fix", q: "You should to rest.", a: ["You should rest."], tag: "health" },
        { t: "fix", q: "My eyes hurts.", a: ["My eyes hurt."], tag: "health" },
        { t: "order", w: ["How", "often", "should", "I", "take", "it?"], tag: "health" },
        { t: "order", w: ["Do", "I", "need", "a", "prescription?"], tag: "health" },
        { t: "lmc", say: "The earliest appointment is on Thursday at ten past nine. Is that okay?", q: "When is the appointment?", o: ["Thursday 9:10", "Tuesday 9:10", "Thursday 8:50"], a: 0, tag: "listen" },
        { t: "lmc", say: "You don't need a prescription for these. Take two every four hours, but no more than eight a day.", q: "What's the maximum per day?", o: ["Eight", "Four", "Two"], a: 0, tag: "listen" },
        { t: "dict", say: "I have a sore throat.", a: ["I've got a sore throat."], tag: "listen" }
      ]
    },

    /* ===================== A2.8 PHONE CALLS & MESSAGES ===================== */
    {
      title: "Phone calls and messages",
      goal: "Fazer e receber ligações (landlord, banco, trabalho), entender áudio rápido, pedir para repetir e deixar recado.",
      grammar:
        "<h2>Phone English: fixed phrases</h2>" +
        "<p>Ao telefone não há gestos nem leitura labial, então as frases são quase sempre as mesmas. Aprenda-as como blocos prontos.</p>" +
        '<div class="table-wrap"><table><tr><th>Situation</th><th>What to say</th></tr>' +
        "<tr><td>Start the call</td><td>Hi, <b>this is</b> Luan. (não “I am Luan”) · <b>I'm calling about</b> the room.</td></tr>" +
        "<tr><td>Ask for someone</td><td><b>Can I speak to</b> Mary, please? · <b>Is</b> Tom <b>there</b>?</td></tr>" +
        "<tr><td>Wait</td><td><b>Hold on</b> a second. · <b>Hang on.</b> · I'll <b>put you through</b>.</td></tr>" +
        "<tr><td>Didn't understand</td><td><b>Sorry, I didn't catch that.</b> · Could you <b>say that again</b>? · Could you <b>speak up</b>? · The line is bad.</td></tr>" +
        "<tr><td>Spelling / numbers</td><td><b>Could you spell that</b>, please? · <b>Let me read it back</b>: 087...</td></tr>" +
        "<tr><td>Leave a message</td><td>Can I <b>leave a message</b>? · Could you <b>ask her to call me back</b>?</td></tr>" +
        "<tr><td>Finish</td><td>Thanks for your help. · <b>Talk to you soon.</b> · Bye, bye, bye! (os irlandeses dizem bye várias vezes!)</td></tr></table></div>" +
        "<h3>Will for quick offers</h3><p>No telefone você ouve muito <b>I'll</b> (= I will) para ofertas na hora: <i>I'll check. I'll call you back. I'll send you an email.</i></p>" +
        "<h3>Text messages</h3><p>Mensagens são curtas e informais: <i>Running 10 mins late, sorry! · Grand, see you at 7. · Thanks a mil!</i></p>",
      examples: [
        "Hi, this is Luan. I'm calling about the room on Western Road.",
        "Sorry, I didn't catch that. Could you say that again?",
        "Could you spell your surname, please?",
        "Hold on a second, I'll check.",
        "Could you ask him to call me back?",
        "Thanks for your help. Talk to you soon. Bye!"
      ],
      pronunciation: "Ao telefone, peça devagar sem vergonha: <b>Sorry, my English isn't perfect. Could you speak more slowly?</b> Soletrar: aprenda as vogais A (“ei”), E (“í”), I (“ai”), O (“ou”), U (“iú”). Os irlandeses terminam ligações com <b>bye bye bye bye</b>!",
      phrases: [
        ["Hi, this is Luan.", "Oi, é o Luan."],
        ["I'm calling about the room.", "Estou ligando sobre o quarto."],
        ["Sorry, I didn't catch that.", "Desculpe, não entendi."],
        ["Could you ask her to call me back?", "Pode pedir para ela me ligar?"],
        ["Talk to you soon.", "Falamos em breve."]
      ],
      vocab: [
        ["call", "ligar, ligação", "I'll call you later."],
        ["call back", "retornar a ligação", "Can you call me back?"],
        ["hold on", "aguarde", "Hold on a second."],
        ["catch", "pegar, entender (ouvir)", "I didn't catch your name."],
        ["spell", "soletrar", "Could you spell that?"],
        ["message", "recado, mensagem", "Can I leave a message?"],
        ["voicemail", "caixa postal", "I left a voicemail."],
        ["missed call", "chamada perdida", "I have a missed call from the bank."],
        ["speak up", "falar mais alto", "Could you speak up?"],
        ["the line is bad", "a ligação está ruim", "Sorry, the line is bad."],
        ["text", "mandar mensagem, SMS", "I'll text you the address."],
        ["available", "disponível", "Is the room still available?"],
        ["viewing", "visita (a imóvel)", "Can I book a viewing?"],
        ["I'll", "eu vou (decisão na hora)", "I'll send you an email."]
      ],
      dialogue: {
        title: "Calling about a room",
        lines: [
          ["Landlady", "Hello?"],
          ["Luan", "Hi, this is Luan. I'm calling about the room on Western Road. Is it still available?"],
          ["Landlady", "It is, yeah. Do you want to come and see it?"],
          ["Luan", "Yes, please. When can I book a viewing?"],
          ["Landlady", "How about tomorrow at half six?"],
          ["Luan", "Sorry, I didn't catch that. Could you say that again?"],
          ["Landlady", "Tomorrow, at half six in the evening."],
          ["Luan", "Perfect. Could you text me the address, please?"],
          ["Landlady", "No problem, I'll text you now. What's your name again?"],
          ["Luan", "Luan. L-U-A-N. Thanks a million. Bye!"]
        ],
        questions: [
          ["Why is Luan calling?", ["About a room", "About a job", "About a bank account"], 0],
          ["When is the viewing?", ["Tomorrow at 6:30 p.m.", "Today at 6:30 p.m.", "Tomorrow at 5:30 p.m."], 0],
          ["What does Luan ask her to do?", ["Text him the address", "Call him back", "Send an email"], 0],
          ["What does Luan spell?", ["His name", "The street", "His email"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "On the phone, you introduce yourself:", o: ["Hi, this is Luan.", "Hi, I am the Luan.", "Hi, here speaks Luan."], a: 0, tag: "phone" },
        { t: "mc", q: "You didn't understand. You say:", o: ["Sorry, I didn't catch that.", "I no understand.", "What you said?"], a: 0, tag: "phone" },
        { t: "mc", q: "\"Hold on a second\" means:", o: ["Wait a second.", "Hang up the phone.", "Call back later."], a: 0, tag: "phone" },
        { t: "mc", q: "Someone says \"I'll put you through\". They are:", o: ["transferring your call", "ending the call", "taking a message"], a: 0, tag: "phone" },
        { t: "fill", q: "I'm calling ___ the room on Western Road.", a: ["about"], tag: "phone" },
        { t: "fill", q: "Could you ___ me back, please?", a: ["call"], tag: "phone" },
        { t: "fill", q: "Could you ___ your surname, please? (soletrar)", a: ["spell"], tag: "phone" },
        { t: "fill", q: "Can I ___ a message?", a: ["leave"], tag: "phone" },
        { t: "fill", q: "Don't worry, ___ send you an email. (decisão na hora)", a: [["I'll", "I will"]], tag: "phone" },
        { t: "fix", q: "Can I talk with Mary?", a: ["Can I speak to Mary?", "Can I speak to Mary, please?", "Can I talk to Mary?"], tag: "phone" },
        { t: "order", w: ["Is", "the", "room", "still", "available?"], tag: "phone" },
        { t: "order", w: ["Could", "you", "ask", "her", "to", "call", "me", "back?"], tag: "phone" },
        { t: "lmc", say: "Hi Luan, it's Mark from the restaurant. Can you call me back before five? It's about your shift on Saturday.", q: "What does Mark want?", o: ["Luan to call back before five", "Luan to come at five", "Luan to work on Sunday"], a: 0, tag: "listen" },
        { t: "lmc", say: "My email is sean dot murphy at gmail dot com.", q: "What's the email?", o: ["sean.murphy@gmail.com", "seanmurphy@gmail.com", "sean@murphy.gmail.com"], a: 0, tag: "listen" },
        { t: "dict", say: "Sorry, I didn't catch that.", a: ["Sorry, I did not catch that."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Hi, this is Luan. I'm calling about the room.",
          "Is it still available?",
          "Sorry, I didn't catch that. Could you say that again?",
          "Could you text me the address, please?",
          "Could you ask her to call me back?",
          "Thanks for your help. Talk to you soon."
        ],
        task: "Simule uma ligação para um restaurante pedindo informações sobre uma vaga de meio período (60 segundos): apresente-se, diga por que está ligando, peça para repetir algo, soletre seu nome e combine um horário."
      },
      writing: {
        prompt: "Você recebeu uma chamada perdida do landlord. Escreva uma mensagem de texto (5 frases) se apresentando, dizendo por que você não atendeu, perguntando o que ele queria e sugerindo um horário para ligar.",
        min: 5,
        checks: [["Se apresentou (Hi, this is... / It's...)", "\\b(this is|it's) [A-Z]"], ["Mencionou a ligação (call, missed call)", "\\b(call|called|missed call)\\b"], ["Usou I'll", "\\bI'll\\b|\\bI will\\b"], ["Fez uma pergunta", "\\?"]],
        avoid: [["Ao telefone/mensagem não use \"I am Luan\" para se apresentar", "\\bI am luan\\b|\\bI'm luan\\b"]],
        model: "Hi Tom, this is Luan from the room on Western Road. Sorry, I missed your call. I was in class and my phone was off. What did you want to talk about? I'll call you back at six, if that's okay. Thanks!"
      },
      test: [
        { t: "mc", q: "To start a phone call:", o: ["Hi, this is Luan.", "Hello, I'm calling me Luan.", "Hello, it speaks Luan."], a: 0, tag: "phone" },
        { t: "mc", q: "\"Could you speak up?\" means:", o: ["Speak louder.", "Speak faster.", "Speak English."], a: 0, tag: "phone" },
        { t: "mc", q: "You want to repeat a number to check it:", o: ["Let me read it back.", "Let me read it again you.", "I repeat you."], a: 0, tag: "phone" },
        { t: "mc", q: "The person isn't there. You ask:", o: ["Can I leave a message?", "Can I stay a message?", "Can I put a message?"], a: 0, tag: "phone" },
        { t: "mc", q: "\"I'll check\" means:", o: ["Vou verificar (agora).", "Eu verifiquei.", "Eu sempre verifico."], a: 0, tag: "phone" },
        { t: "fill", q: "Hold ___ a second, please.", a: ["on"], tag: "phone" },
        { t: "fill", q: "Sorry, I didn't ___ that. (entender ao ouvir)", a: [["catch", "get", "understand"]], tag: "phone" },
        { t: "fill", q: "Can I speak ___ the manager, please?", a: ["to"], tag: "phone" },
        { t: "fill", q: "Is the room still ___? (disponível)", a: ["available"], tag: "phone" },
        { t: "fix", q: "Hello, I am Luan, I call for the job.", a: ["Hello, this is Luan. I'm calling about the job.", "Hello, this is Luan, I'm calling about the job.", "Hi, this is Luan. I'm calling about the job."], tag: "phone" },
        { t: "fix", q: "Can you call back me?", a: ["Can you call me back?"], tag: "phone" },
        { t: "order", w: ["Could", "you", "spell", "that,", "please?"], tag: "phone" },
        { t: "order", w: ["I'll", "text", "you", "the", "address."], tag: "phone" },
        { t: "lmc", say: "Hi, this is a message for Luan. Your bank card is ready. You can collect it at the branch on Patrick Street from Monday.", q: "Where can Luan collect the card?", o: ["At the branch on Patrick Street", "At home by post", "At the school"], a: 0, tag: "listen" },
        { t: "lmc", say: "Sorry, she's not in at the moment. Can I take a message?", q: "What's the situation?", o: ["The person isn't there.", "The line is bad.", "Wrong number."], a: 0, tag: "listen" },
        { t: "dict", say: "Could you call me back?", tag: "listen" },
        { t: "dict", say: "I'm calling about the room.", a: ["I am calling about the room."], tag: "listen" }
      ]
    },

    /* ===================== A2.9 DESCRIBING PEOPLE AND PLACES ===================== */
    {
      title: "Describing people and places: adverbs, too / enough",
      goal: "Descrever a aparência e a personalidade das pessoas, descrever lugares e dizer como alguém faz algo (quickly, well).",
      grammar:
        "<h2>Describing people</h2>" +
        '<div class="table-wrap"><table><tr><th>Question</th><th>Answer</th></tr>' +
        "<tr><td><b>What does he look like?</b> (aparência)</td><td>He's <b>tall</b> and <b>slim</b>. He <b>has</b> short dark hair and a beard.</td></tr>" +
        "<tr><td><b>What is she like?</b> (personalidade)</td><td>She's <b>friendly</b> and <b>funny</b>, but a bit <b>shy</b>.</td></tr>" +
        "<tr><td><b>How old is he?</b></td><td>He's in his <b>thirties</b> / about 35.</td></tr></table></div>" +
        "<p>Ordem: tamanho → cor: <i>long <b>dark</b> hair, short <b>grey</b> hair, big <b>blue</b> eyes</i>. Use <b>has</b> para cabelo, olhos, barba; use <b>is</b> para altura, corpo e personalidade.</p>" +
        "<h2>Adverbs of manner: how you do something</h2>" +
        "<ul><li>adjective + <b>-ly</b>: quick → quick<b>ly</b>, slow → slow<b>ly</b>, careful → careful<b>ly</b>, easy → eas<b>ily</b></li>" +
        "<li>Irregular: good → <b>well</b> · fast → <b>fast</b> · hard → <b>hard</b></li>" +
        "<li>Adjective describes a <b>noun</b>: <i>She's a <b>good</b> driver.</i> Adverb describes a <b>verb</b>: <i>She drives <b>well</b>.</i></li></ul>" +
        "<h2>too / enough</h2><ul>" +
        "<li><b>too</b> + adjective = demais (problema): <i>The room is <b>too</b> small.</i></li>" +
        "<li>adjective + <b>enough</b> = suficiente: <i>It isn't big <b>enough</b>.</i> · <b>enough</b> + noun: <i>We don't have <b>enough</b> time.</i></li>" +
        "<li>Cuidado: <b>very</b> = muito (sem problema) · <b>too</b> = demais (com problema): <i>It's very cold</i> × <i>It's too cold to go out.</i></li></ul>",
      examples: [
        "What does your landlord look like? He's tall and he has grey hair.",
        "My manager is very friendly, but she's a bit strict.",
        "She speaks English really well.",
        "Could you speak more slowly, please?",
        "The flat is nice, but it's too far from the city.",
        "I don't have enough money for a car."
      ],
      pronunciation: "<b>What's he like?</b> soa “uóts-i-laik”. Elogio irlandês: <b>He's sound</b> = ele é gente boa. <b>She's a dote</b> = ela é um amor. <b>He's a bit of a messer</b> = ele é meio palhaço/bagunceiro.",
      phrases: [
        ["What does she look like?", "Como ela é (fisicamente)?"],
        ["What's he like?", "Como ele é (personalidade)?"],
        ["He's sound.", "Ele é gente boa."],
        ["It's too expensive for me.", "É caro demais pra mim."],
        ["Is it big enough?", "É grande o suficiente?"]
      ],
      vocab: [
        ["tall", "alto", "He's very tall."],
        ["short", "baixo, curto", "She's short with short hair."],
        ["slim", "magro", "He's tall and slim."],
        ["beard", "barba", "He has a beard."],
        ["curly hair", "cabelo cacheado", "She has curly hair."],
        ["friendly", "simpático", "The neighbours are friendly."],
        ["funny", "engraçado", "My boss is really funny."],
        ["shy", "tímido", "He's a bit shy."],
        ["strict", "rigoroso, exigente", "The teacher is strict."],
        ["lazy", "preguiçoso", "My housemate is lazy."],
        ["hard-working", "trabalhador", "She's very hard-working."],
        ["quickly", "rapidamente", "He eats quickly."],
        ["well", "bem", "You speak English well."],
        ["enough", "suficiente", "Is there enough space?"]
      ],
      dialogue: {
        title: "Talking about new housemates",
        lines: [
          ["Diego", "So, what are your new housemates like?"],
          ["Luan", "They're sound. Ciara is really friendly and funny."],
          ["Diego", "What does she look like?"],
          ["Luan", "She's short, she has long curly red hair. She's a nurse."],
          ["Diego", "And the other guy?"],
          ["Luan", "Tom. He's tall, he has a beard. He's a bit shy, but he cooks really well."],
          ["Diego", "And the house?"],
          ["Luan", "It's grand, but the kitchen is too small for three people, and there isn't enough hot water in the morning!"]
        ],
        questions: [
          ["What is Ciara like?", ["Friendly and funny", "Shy", "Lazy"], 0],
          ["What does Ciara look like?", ["Short with long curly red hair", "Tall with a beard", "Tall with short hair"], 0],
          ["What does Tom do well?", ["He cooks well.", "He sings well.", "He drives well."], 0],
          ["What's the problem with the house?", ["Small kitchen and not enough hot water", "It's too far", "It's too expensive"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "\"What does he look like?\" asks about:", o: ["appearance", "personality", "his job"], a: 0, tag: "describe" },
        { t: "mc", q: "\"What's she like?\" — ___", o: ["She's very friendly.", "She likes pizza.", "She's 1.60 m and has dark hair."], a: 0, tag: "describe", ex: "<b>What's she like?</b> = personalidade." },
        { t: "mc", q: "She ___ long dark hair.", o: ["has", "is", "have"], a: 0, tag: "describe" },
        { t: "mc", q: "Choose the correct order:", o: ["short grey hair", "grey short hair", "hair short grey"], a: 0, tag: "describe" },
        { t: "fill", q: "He drives very ___. (careful)", a: ["carefully"], tag: "adverb" },
        { t: "fill", q: "You speak English very ___. (good)", a: ["well"], tag: "adverb", ex: "good → <b>well</b> (irregular)." },
        { t: "fill", q: "Please speak more ___. (slow)", a: ["slowly"], tag: "adverb" },
        { t: "fill", q: "I can't buy it. It's ___ expensive.", a: ["too"], tag: "too-enough" },
        { t: "fill", q: "The room isn't big ___ for two people.", a: ["enough"], tag: "too-enough" },
        { t: "mc", q: "We don't have ___ chairs for everyone.", o: ["enough", "too", "very"], a: 0, tag: "too-enough" },
        { t: "fix", q: "He is a beard.", a: ["He has a beard."], tag: "describe", ex: "Barba, cabelo e olhos usam <b>has</b>." },
        { t: "fix", q: "He speaks English very good.", a: ["He speaks English very well."], tag: "adverb" },
        { t: "order", w: ["What", "does", "your", "boss", "look", "like?"], tag: "describe" },
        { t: "lmc", say: "My new manager is in her forties. She's very hard-working, but she's quite strict about being on time.", q: "What is the manager strict about?", o: ["Being on time", "The uniform", "Phones"], a: 0, tag: "listen" },
        { t: "dict", say: "He's tall and he has a beard.", a: ["He is tall and he has a beard."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "What does your landlord look like?",
          "He's tall and he has short grey hair.",
          "She's really friendly and funny.",
          "Could you speak more slowly, please?",
          "The flat is too far from the city.",
          "It isn't big enough for us."
        ],
        task: "Descreva em 45 segundos duas pessoas importantes para você: aparência (tall, hair, eyes) e personalidade (friendly, funny...). Diga também algo que cada uma faz bem (she cooks really well)."
      },
      writing: {
        prompt: "Escreva 6 frases descrevendo um colega de trabalho e o lugar onde você trabalha: aparência, personalidade, algo que ele faz bem (advérbio) e um problema do lugar (too / enough).",
        min: 6,
        checks: [["Aparência com has (hair, eyes, beard)", "\\bhas (\\w+ )*(hair|eyes|beard|glasses)\\b"], ["Personalidade com is (friendly, funny...)", "\\b(is|'s) (very |really |quite |a bit )?(friendly|funny|shy|strict|lazy|hard-working|kind|nice|quiet|serious|sound)\\b"], ["Advérbio de modo (-ly ou well)", "\\b\\w+ly\\b|\\bwell\\b"], ["Usou too ou enough", "\\b(too|enough)\\b"]],
        avoid: [["Não usar \"is ... hair\" (cabelo usa has)", "\\b(is|'s) (long|short|dark|curly|blond|grey|red) hair\\b"], ["Não usar \"very good\" depois de verbo (speaks very good)", "\\b(speaks|works|cooks|drives|plays|sings) (\\w+ )?(very )?good\\b"]],
        model: "My colleague Marcos is in his thirties. He's tall and slim, and he has short black hair. He's very friendly and hard-working. He speaks to clients really well and he works quickly. Our office is nice, but it's too hot in summer. There aren't enough parking spaces for everyone."
      },
      test: [
        { t: "mc", q: "\"What's your new boss like?\"", o: ["She's very nice, but a bit strict.", "She likes coffee.", "She's like her mother."], a: 0, tag: "describe" },
        { t: "mc", q: "He ___ blue eyes.", o: ["has", "is", "are"], a: 0, tag: "describe" },
        { t: "mc", q: "\"Tímido\" in English:", o: ["shy", "lazy", "strict"], a: 0, tag: "describe" },
        { t: "mc", q: "In Cork, \"He's sound\" means:", o: ["He's a nice guy.", "He's noisy.", "He's sleeping."], a: 0, tag: "describe" },
        { t: "fill", q: "She works very ___. (hard)", a: ["hard"], tag: "adverb" },
        { t: "fill", q: "Drive ___! It's raining. (careful)", a: ["carefully"], tag: "adverb" },
        { t: "fill", q: "He did the test ___. (easy)", a: ["easily"], tag: "adverb" },
        { t: "fill", q: "I'm ___ tired to go out tonight.", a: ["too"], tag: "too-enough" },
        { t: "fill", q: "Are you old ___ to drive?", a: ["enough"], tag: "too-enough" },
        { t: "mc", q: "Choose the correct sentence.", o: ["We don't have enough time.", "We don't have time enough too.", "We don't have too time."], a: 0, tag: "too-enough" },
        { t: "fix", q: "She is long hair.", a: ["She has long hair."], tag: "describe" },
        { t: "fix", q: "He runs very quick.", a: ["He runs very quickly.", "He runs very fast."], tag: "adverb" },
        { t: "fix", q: "This coat is enough big.", a: ["This coat is big enough."], tag: "too-enough" },
        { t: "order", w: ["What", "is", "your", "teacher", "like?"], tag: "describe" },
        { t: "lmc", say: "The house is lovely, but the rooms are too small and there isn't enough light.", q: "What are the problems?", o: ["Small rooms and not enough light", "Too expensive", "Noisy neighbours"], a: 0, tag: "listen" },
        { t: "lmc", say: "He's in his twenties, quite tall, with curly blond hair and glasses.", q: "Which is true?", o: ["He wears glasses.", "He has a beard.", "He's in his forties."], a: 0, tag: "listen" },
        { t: "dict", say: "Could you speak more slowly, please?", tag: "listen" }
      ]
    },

    /* ===================== A2.10 PAST CONTINUOUS ===================== */
    {
      title: "Past Continuous: when / while",
      goal: "Contar o que estava acontecendo quando algo aconteceu: um imprevisto, um acidente, uma surpresa.",
      grammar:
        "<h2>Past Continuous: was / were + -ing</h2>" +
        "<p>Use for an action <b>in progress</b> at a moment in the past (o que estava acontecendo).</p>" +
        '<div class="table-wrap"><table><tr><th>Subject</th><th>Affirmative</th><th>Negative</th><th>Question</th></tr>' +
        "<tr><td>I / He / She / It</td><td>I <b>was working</b>.</td><td>She <b>wasn't listening</b>.</td><td><b>Was</b> it <b>raining</b>?</td></tr>" +
        "<tr><td>You / We / They</td><td>We <b>were waiting</b>.</td><td>They <b>weren't sleeping</b>.</td><td>What <b>were</b> you <b>doing</b>?</td></tr></table></div>" +
        "<h2>Past Continuous + Past Simple</h2>" +
        "<p>The long action (background) = <b>Past Continuous</b>. The short action that interrupts = <b>Past Simple</b>.</p>" +
        "<ul><li><i>I <b>was walking</b> home <b>when</b> it <b>started</b> to rain.</i></li>" +
        "<li><i><b>While</b> I <b>was waiting</b> for the bus, I <b>met</b> Sean.</i></li>" +
        "<li><b>when</b> + short action (Past Simple) · <b>while</b> + long action (Past Continuous)</li></ul>" +
        "<h3>Two long actions at the same time</h3><p><i>While I <b>was cooking</b>, my housemate <b>was watching</b> TV.</i></p>" +
        "<h3>Story starters</h3><p><i>It <b>was raining</b> and I <b>was walking</b> to work...</i> → depois a história continua no Past Simple: <i>Suddenly, a dog <b>ran</b> in front of me.</i></p>" +
        '<div class="tip">Verbos de estado (know, like, want) não usam -ing: <i>I <b>knew</b> the answer</i> (não “was knowing”).</div>',
      examples: [
        "I was riding to work when my phone rang.",
        "While I was waiting for the bus, it started to rain.",
        "What were you doing at eight last night?",
        "She wasn't listening when the teacher explained it.",
        "We were having dinner when the lights went out.",
        "While I was cooking, my housemate was cleaning."
      ],
      pronunciation: "<b>was</b> e <b>were</b> ficam fracos: <i>I was waiting</i> soa “ai uâz uêitin”. <i>What were you doing?</i> soa “uót-uâr-iu-dúin”.",
      phrases: [
        ["What were you doing?", "O que você estava fazendo?"],
        ["I was just leaving.", "Eu estava saindo."],
        ["Sorry, I wasn't listening.", "Desculpe, não estava prestando atenção."],
        ["You'll never guess what happened!", "Você não vai acreditar no que aconteceu!"]
      ],
      vocab: [
        ["while", "enquanto", "While I was sleeping..."],
        ["suddenly", "de repente", "Suddenly, the bus stopped."],
        ["ring (rang)", "tocar (telefone)", "My phone rang."],
        ["fall (fell)", "cair", "I fell off my bike."],
        ["break (broke)", "quebrar", "I broke my phone."],
        ["crash", "bater (veículo)", "A car crashed into a wall."],
        ["slip", "escorregar", "I slipped on the wet road."],
        ["happen", "acontecer", "What happened?"],
        ["accident", "acidente", "There was an accident."],
        ["lights went out", "a luz acabou", "The lights went out."],
        ["luckily", "por sorte", "Luckily, nobody was hurt."],
        ["meanwhile", "enquanto isso", "Meanwhile, the bus left."],
        ["on my way", "no caminho", "I was on my way home."],
        ["guess", "adivinhar", "Guess what happened!"]
      ],
      dialogue: {
        title: "A bad morning",
        lines: [
          ["Aoife", "Luan, you're late! What happened?"],
          ["Luan", "You'll never guess! I was cycling to school when it started to rain really hard."],
          ["Aoife", "Oh no!"],
          ["Luan", "And while I was going down Barrack Street, I slipped and fell off the bike."],
          ["Aoife", "Are you okay? Were you going fast?"],
          ["Luan", "No, luckily I wasn't. I'm fine, but my phone broke."],
          ["Aoife", "Poor you! What were you doing on a bike in this weather?"],
          ["Luan", "It was sunny when I left the house! Typical Cork."]
        ],
        questions: [
          ["What was Luan doing when it started to rain?", ["Cycling to school", "Walking home", "Waiting for the bus"], 0],
          ["Where did he fall?", ["On Barrack Street", "At school", "At home"], 0],
          ["Was he going fast?", ["No, he wasn't.", "Yes, he was.", "He doesn't remember."], 0],
          ["What broke?", ["His phone", "His bike", "His arm"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I ___ working when you called.", a: ["was"], tag: "past-cont" },
        { t: "fill", q: "They ___ watching the match at nine.", a: ["were"], tag: "past-cont" },
        { t: "fill", q: "She was ___ when the phone rang. (sleep)", a: ["sleeping"], tag: "past-cont" },
        { t: "fill", q: "We ___ having dinner when the lights went out. ", a: ["were"], tag: "past-cont" },
        { t: "mc", q: "I was walking home when I ___ Diego.", o: ["met", "was meeting", "meet"], a: 0, tag: "past-cont", ex: "Ação curta que interrompe → Past Simple: <b>met</b>." },
        { t: "mc", q: "___ I was waiting, it started to rain.", o: ["While", "When", "During"], a: 0, tag: "past-cont", ex: "<b>while</b> + ação longa." },
        { t: "mc", q: "What ___ you doing at 8 p.m. yesterday?", o: ["were", "did", "was"], a: 0, tag: "past-cont" },
        { t: "mc", q: "Choose the correct sentence.", o: ["She wasn't listening.", "She didn't listening.", "She wasn't listen."], a: 0, tag: "past-cont" },
        { t: "mc", q: "I ___ the answer. (state verb)", o: ["knew", "was knowing", "was know"], a: 0, tag: "past-cont" },
        { t: "fix", q: "I was cook when you called.", a: ["I was cooking when you called."], tag: "past-cont" },
        { t: "fix", q: "When I was walking, I was seeing an accident.", a: ["When I was walking, I saw an accident.", "While I was walking, I saw an accident."], tag: "past-cont" },
        { t: "order", w: ["What", "were", "you", "doing", "last", "night?"], tag: "past-cont" },
        { t: "order", w: ["It", "was", "raining", "when", "I", "left."], tag: "past-cont" },
        { t: "lmc", say: "I was driving to work when a cat ran in front of the car. Luckily I stopped in time.", q: "What happened?", o: ["A cat ran in front of the car.", "He crashed the car.", "He was late for work."], a: 0, tag: "listen" },
        { t: "dict", say: "What were you doing?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I was riding to work when my phone rang.",
          "While I was waiting for the bus, it started to rain.",
          "What were you doing last night?",
          "We were having dinner when the lights went out.",
          "Sorry, I wasn't listening.",
          "You'll never guess what happened!"
        ],
        task: "Conte em 60 segundos um imprevisto que aconteceu com você (no trânsito, no trabalho, numa viagem). Comece com o cenário (It was raining, I was riding...) e depois conte o que aconteceu (Suddenly...)."
      },
      writing: {
        prompt: "Escreva uma história curta (6 frases) sobre um imprevisto. Use o Past Continuous para o cenário e o Past Simple para o que aconteceu. Use when e while.",
        min: 6,
        checks: [["Past Continuous (was/were + -ing)", "\\b(was|were) \\w+ing\\b"], ["Usou when", "\\bwhen\\b"], ["Usou while", "\\bwhile\\b"], ["Past Simple (verbo no passado)", "\\b(\\w+ed|went|saw|met|fell|broke|rang|ran|came|took|got|had|left|found|lost|said|told)\\b"]],
        avoid: [["Não esquecer o -ing (was walk)", "\\b(was|were) (walk|go|ride|drive|cook|wait|work|sleep|watch|rain)\\b"], ["Estado não usa -ing (was knowing / was wanting)", "\\b(was|were) (knowing|wanting|liking|understanding)\\b"]],
        model: "Last winter I was riding my motorcycle to work. It was raining and the road was wet. While I was going down the avenue, a car stopped suddenly in front of me. I braked, but I slipped and fell. Luckily, I wasn't going fast and I was fine. When I arrived at work, everyone was laughing at my wet clothes!"
      },
      test: [
        { t: "fill", q: "He ___ sleeping when I arrived.", a: ["was"], tag: "past-cont" },
        { t: "fill", q: "You ___ listening to me! (negativa)", a: [["weren't", "were not"]], tag: "past-cont" },
        { t: "fill", q: "I was ___ for the bus when I saw her. (wait)", a: ["waiting"], tag: "past-cont" },
        { t: "fill", q: "___ I was cooking, he was cleaning.", a: ["While"], tag: "past-cont" },
        { t: "mc", q: "She was crossing the road when the car ___.", o: ["stopped", "was stopping", "stops"], a: 0, tag: "past-cont" },
        { t: "mc", q: "___ it raining when you left?", o: ["Was", "Did", "Were"], a: 0, tag: "past-cont" },
        { t: "mc", q: "Choose the correct sentence.", o: ["I was having a shower when the phone rang.", "I had a shower when the phone was ringing all the time.", "I was have a shower when the phone rang."], a: 0, tag: "past-cont" },
        { t: "mc", q: "What were they doing? — They ___ football.", o: ["were playing", "played", "was playing"], a: 0, tag: "past-cont" },
        { t: "fix", q: "I were working all day.", a: ["I was working all day."], tag: "past-cont" },
        { t: "fix", q: "While I walked home, it was starting to snow.", a: ["While I was walking home, it started to snow."], tag: "past-cont" },
        { t: "fix", q: "What you were doing?", a: ["What were you doing?"], tag: "past-cont" },
        { t: "order", w: ["I", "slipped", "while", "I", "was", "running."], tag: "past-cont" },
        { t: "order", w: ["Sorry,", "I", "wasn't", "listening."], tag: "past-cont" },
        { t: "lmc", say: "While we were having lunch, someone stole my bag from the chair.", q: "When was the bag stolen?", o: ["During lunch", "On the bus", "At night"], a: 0, tag: "listen" },
        { t: "lmc", say: "I was just leaving the office when my boss asked me to stay for a meeting.", q: "What was he doing when the boss asked?", o: ["Leaving the office", "Having a meeting", "Arriving"], a: 0, tag: "listen" },
        { t: "dict", say: "It was raining when I left.", a: ["It was raining when I left the house."], tag: "listen" }
      ]
    },

    /* ===================== A2.11 VERB PATTERNS, QUANTIFIERS, TIME CLAUSES ===================== */
    {
      title: "want to / enjoy -ing, a few / a little, mine / yours",
      goal: "Falar de desejos e necessidades (want to, need to), do que você curte fazer, de pequenas quantidades, de quem é algo (mine, yours) e da ordem das ações (before, after, when).",
      grammar:
        "<h2>Verb patterns: to + verb or -ing?</h2>" +
        '<div class="table-wrap"><table><tr><th>+ to + verb</th><th>+ -ing</th></tr>' +
        "<tr><td><b>want</b> to · <b>need</b> to · <b>would like</b> to · <b>decide</b> to · <b>hope</b> to · <b>try</b> to · <b>learn</b> to · <b>plan</b> to</td>" +
        "<td><b>enjoy</b> · <b>finish</b> · <b>stop</b> · <b>don't mind</b> · <b>keep</b> · <b>like/love/hate</b> (also with to)</td></tr></table></div>" +
        "<p><i>I <b>want to</b> find a job. I <b>need to</b> open a bank account. I <b>enjoy living</b> here. <b>Stop talking</b>!</i></p>" +
        "<p>Depois de preposição, sempre <b>-ing</b>: <i>I'm good <b>at cooking</b>. Thanks <b>for helping</b>. Before <b>leaving</b>...</i></p>" +
        "<h2>a few / a little</h2><ul>" +
        "<li><b>a few</b> + countable (plural): <i>a few friends, a few days</i></li>" +
        "<li><b>a little</b> + uncountable: <i>a little money, a little time, a little English</i></li></ul>" +
        "<h2>Possessive pronouns: mine, yours...</h2>" +
        '<div class="table-wrap"><table><tr><th>my</th><th>your</th><th>his</th><th>her</th><th>our</th><th>their</th></tr>' +
        "<tr><td><b>mine</b></td><td><b>yours</b></td><td><b>his</b></td><td><b>hers</b></td><td><b>ours</b></td><td><b>theirs</b></td></tr></table></div>" +
        "<p>Ficam <b>sozinhos</b>, sem nome depois: <i>This is <b>my</b> bag. → This bag is <b>mine</b>.</i> · <i>Is this <b>yours</b>?</i></p>" +
        "<h2>before / after / when / as soon as</h2>" +
        "<p><i><b>Before</b> I go to work, I have breakfast. <b>After</b> I finish work, I go to the gym. Call me <b>as soon as</b> you arrive.</i><br>Atenção: falando do futuro, depois dessas palavras use o <b>presente</b>: <i>Call me when you <b>arrive</b></i> (não “will arrive”).</p>",
      examples: [
        "I want to find a part-time job.",
        "I need to renew my visa before December.",
        "I really enjoy living in Cork.",
        "I speak a little Spanish and I have a few Irish friends.",
        "Is this phone yours? No, it's not mine.",
        "Text me as soon as you get home."
      ],
      pronunciation: "<b>want to</b> vira <b>wanna</b> e <b>going to</b> vira <b>gonna</b> na fala rápida: “I wanna go”. <b>Need to</b> soa “nîd-tâ”. <b>Grand so, text me when you're home.</b>",
      phrases: [
        ["I'd like to book a table.", "Gostaria de reservar uma mesa."],
        ["I need to go.", "Preciso ir."],
        ["Thanks for helping me.", "Obrigado por me ajudar."],
        ["Is this yours?", "Isso é seu?"],
        ["Text me when you get home.", "Me manda mensagem quando chegar em casa."]
      ],
      vocab: [
        ["want to", "querer", "I want to travel."],
        ["need to", "precisar", "I need to pay the rent."],
        ["decide to", "decidir", "I decided to move to Cork."],
        ["try to", "tentar", "I'm trying to save money."],
        ["enjoy", "curtir", "I enjoy cooking."],
        ["finish", "terminar", "I finished studying at ten."],
        ["stop", "parar", "Stop worrying!"],
        ["a few", "alguns, poucos (contáveis)", "A few days ago."],
        ["a little", "um pouco (incontáveis)", "I speak a little Irish."],
        ["mine", "meu (sozinho)", "That's mine."],
        ["yours", "seu (sozinho)", "Is this yours?"],
        ["before", "antes", "Before work, I run."],
        ["after", "depois", "After dinner, I study."],
        ["as soon as", "assim que", "Call me as soon as you can."]
      ],
      dialogue: {
        title: "Plans and a lost key",
        lines: [
          ["Tom", "Luan, is this key yours? It was on the kitchen table."],
          ["Luan", "No, it's not mine. Mine is in my bag. Maybe it's Ciara's."],
          ["Tom", "Okay. So, what do you want to do this year?"],
          ["Luan", "I want to find a part-time job and I need to save a little money."],
          ["Tom", "Do you enjoy working in restaurants?"],
          ["Luan", "I don't mind it. I tried to get a job at a café a few weeks ago."],
          ["Tom", "My cousin needs a few people for his bar. I'll ask him after I finish work."],
          ["Luan", "Brilliant! Text me as soon as you know. Thanks for helping me!"]
        ],
        questions: [
          ["Whose key is it?", ["Probably Ciara's", "Luan's", "Tom's"], 0],
          ["What does Luan want to do?", ["Find a part-time job", "Move house", "Buy a car"], 0],
          ["When did he try to get a job at a café?", ["A few weeks ago", "Yesterday", "Last year"], 0],
          ["When will Tom ask his cousin?", ["After he finishes work", "Tomorrow morning", "Next week"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I want ___ find a job.", a: ["to"], tag: "verb-pattern" },
        { t: "fill", q: "I enjoy ___ in Cork. (live)", a: ["living"], tag: "verb-pattern" },
        { t: "fill", q: "She decided ___ to Dublin. (move)", a: ["to move"], tag: "verb-pattern" },
        { t: "fill", q: "Have you finished ___ ? (eat)", a: ["eating"], tag: "verb-pattern" },
        { t: "mc", q: "Thanks for ___ me.", o: ["helping", "help", "to help"], a: 0, tag: "verb-pattern", ex: "Depois de preposição (for) → <b>-ing</b>." },
        { t: "mc", q: "I have ___ friends in Cork.", o: ["a few", "a little", "much"], a: 0, tag: "quant" },
        { t: "mc", q: "Can I have ___ milk in my tea?", o: ["a little", "a few", "many"], a: 0, tag: "quant" },
        { t: "mc", q: "This isn't my umbrella. ___ is black.", o: ["Mine", "My", "Me"], a: 0, tag: "poss-pron" },
        { t: "mc", q: "Is this coat ___?", o: ["yours", "your", "you"], a: 0, tag: "poss-pron" },
        { t: "mc", q: "Call me when you ___.", o: ["arrive", "will arrive", "arriving"], a: 0, tag: "time-clause", ex: "Depois de <b>when</b> (futuro) → presente." },
        { t: "fix", q: "I need open a bank account.", a: ["I need to open a bank account."], tag: "verb-pattern" },
        { t: "fix", q: "This book is my.", a: ["This book is mine.", "This is my book."], tag: "poss-pron" },
        { t: "order", w: ["Text", "me", "as", "soon", "as", "you", "get", "home."], tag: "time-clause" },
        { t: "lmc", say: "Before you leave, can you close the windows? And after you finish, put the keys in the box.", q: "Where should the keys go?", o: ["In the box", "On the table", "Under the door"], a: 0, tag: "listen" },
        { t: "dict", say: "I need to go.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I want to find a part-time job.",
          "I need to save a little money.",
          "I really enjoy living in Cork.",
          "Is this yours? No, it's not mine.",
          "Thanks for helping me.",
          "Text me as soon as you get home."
        ],
        task: "Fale 45 segundos sobre seus objetivos: 2 coisas que você quer fazer (want to), 2 que você precisa fazer antes da viagem (need to... before I go), e 2 coisas que você curte fazer (enjoy -ing)."
      },
      writing: {
        prompt: "Escreva 6 frases sobre a sua preparação para o intercâmbio: o que você quer e precisa fazer, o que você curte, e a ordem das coisas (before / after / as soon as). Use também a few ou a little.",
        min: 6,
        checks: [["want to / need to + verbo", "\\b(want|wants|need|needs|would like|'d like) to \\w+"], ["enjoy / finish / don't mind + -ing", "\\b(enjoy|enjoys|finish|finished|mind|stop|stopped) \\w+ing\\b"], ["Usou before / after / as soon as / when", "\\b(before|after|as soon as|when)\\b"], ["Usou a few ou a little", "\\ba (few|little)\\b"]],
        avoid: [["Não usar \"want/need\" sem to (I need open)", "\\b(want|need|needs|wants) (go|open|find|buy|save|study|learn|get|have|work|pay)\\b"], ["Não usar \"enjoy to\"", "\\benjoy to\\b"], ["Depois de when/as soon as no futuro, não use will", "\\b(when|as soon as|before|after) (I|you|we|he|she|they) will\\b"]],
        model: "I want to live in Cork next year. Before I go, I need to save a little money and renew my passport. I also need to find a room. I enjoy studying English, but I need to practise speaking more. I have a few friends in Ireland, and they want to help me. As soon as I arrive, I'm going to look for a part-time job."
      },
      test: [
        { t: "fill", q: "I'd like ___ a table for two. (book)", a: ["to book"], tag: "verb-pattern" },
        { t: "fill", q: "Stop ___ ! It's fine. (worry)", a: ["worrying"], tag: "verb-pattern" },
        { t: "fill", q: "I'm trying ___ money. (save)", a: ["to save"], tag: "verb-pattern" },
        { t: "fill", q: "She's good at ___ . (cook)", a: ["cooking"], tag: "verb-pattern" },
        { t: "mc", q: "I don't mind ___ on Saturdays.", o: ["working", "to work", "work"], a: 0, tag: "verb-pattern" },
        { t: "mc", q: "I speak ___ Irish.", o: ["a little", "a few", "many"], a: 0, tag: "quant" },
        { t: "mc", q: "We stayed in Galway for ___ days.", o: ["a few", "a little", "much"], a: 0, tag: "quant" },
        { t: "mc", q: "That's not her phone. ___ is pink.", o: ["Hers", "Her", "She"], a: 0, tag: "poss-pron" },
        { t: "mc", q: "Our flat is smaller than ___.", o: ["theirs", "their", "them"], a: 0, tag: "poss-pron" },
        { t: "mc", q: "I'll call you after I ___ work.", o: ["finish", "will finish", "finishing"], a: 0, tag: "time-clause" },
        { t: "fix", q: "I enjoy to cook.", a: ["I enjoy cooking."], tag: "verb-pattern" },
        { t: "fix", q: "Is this bag your?", a: ["Is this bag yours?", "Is this your bag?"], tag: "poss-pron" },
        { t: "fix", q: "I have a little friends here.", a: ["I have a few friends here."], tag: "quant" },
        { t: "order", w: ["Thanks", "for", "helping", "me."], tag: "verb-pattern" },
        { t: "lmc", say: "I decided to leave my job because I wanted to study full-time for a few months.", q: "Why did the person leave the job?", o: ["To study full-time", "To travel", "The pay was bad"], a: 0, tag: "listen" },
        { t: "lmc", say: "As soon as you get the keys, send me a photo of the contract.", q: "When should you send the photo?", o: ["When you get the keys", "Before you sign", "Next week"], a: 0, tag: "listen" },
        { t: "dict", say: "Is this yours?", tag: "listen" }
      ]
    }
,

    /* ===================== A2.12 TRAVEL ===================== */
    {
      title: "Travel: airport, hotel, into / out of, Let's, could",
      goal: "Viajar com segurança: aeroporto, hotel e passeios; dar e entender direções com movimento (into, across, through); sugerir planos (Let's, Why don't we); contar uma viagem em ordem (first, then, after that).",
      grammar:
        "<h2>Prepositions of movement</h2>" +
        '<div class="table-wrap"><table><tr><th>Preposition</th><th>Example</th></tr>' +
        "<tr><td><b>into / out of</b></td><td>Get <b>into</b> the taxi. Get <b>out of</b> the car.</td></tr>" +
        "<tr><td><b>across</b> (de um lado ao outro)</td><td>Walk <b>across</b> the bridge.</td></tr>" +
        "<tr><td><b>through</b> (por dentro)</td><td>Go <b>through</b> security. Walk <b>through</b> the park.</td></tr>" +
        "<tr><td><b>along</b> (ao longo)</td><td>Walk <b>along</b> the river.</td></tr>" +
        "<tr><td><b>up / down</b></td><td>Go <b>up</b> the stairs. Walk <b>down</b> the street.</td></tr>" +
        "<tr><td><b>past</b> (passar por)</td><td>Go <b>past</b> the church.</td></tr>" +
        "<tr><td><b>towards</b> (em direção a)</td><td>Walk <b>towards</b> the station.</td></tr></table></div>" +
        "<h2>Suggestions</h2><ul>" +
        "<li><b>Let's</b> + verb: <i>Let's take the train.</i></li>" +
        "<li><b>Why don't we</b> + verb? <i>Why don't we rent a car?</i></li>" +
        "<li><b>How about</b> + -ing? <i>How about visiting Kinsale?</i></li>" +
        "<li>Answer: <i>Good idea! / I'm not sure. / I'd rather take the bus.</i></li></ul>" +
        "<h2>could / couldn't: past ability</h2>" +
        "<p><b>could</b> = conseguia, podia (passado de can): <i>I <b>couldn't</b> find the hotel. I <b>could</b> swim when I was five.</i></p>" +
        "<h2>Sequencing a story</h2>" +
        "<p><b>First</b>, ... <b>Then</b>, ... <b>After that</b>, ... <b>Finally</b>, ... <i>First, we checked in. Then we left our bags. After that, we walked along the river. Finally, we had dinner.</i></p>" +
        "<h3>Airport & hotel</h3><p><b>check in / check out · boarding pass · gate · luggage / bags · delayed · cancelled · book a room · single / double room · reservation</b></p>",
      examples: [
        "Go through security and walk towards gate 12.",
        "Let's take the bus to the airport.",
        "Why don't we book a double room?",
        "I couldn't find my boarding pass.",
        "Walk across the bridge and go past the church.",
        "First, we checked in. Then, we walked along the river."
      ],
      pronunciation: "Anúncios de aeroporto são rápidos: <b>Flight EI 712 to Lisbon is now boarding at gate 4</b> · <b>delayed</b> (“di-lêid”) · <b>final call</b>. Na Irlanda: <i>We'll go for a spin</i> = vamos dar uma volta de carro.",
      phrases: [
        ["I'd like to check in, please.", "Gostaria de fazer o check-in."],
        ["I have a reservation under the name Luan.", "Tenho uma reserva no nome Luan."],
        ["What time is check-out?", "Que horas é o check-out?"],
        ["My flight is delayed.", "Meu voo está atrasado."],
        ["Why don't we go by train?", "Por que não vamos de trem?"]
      ],
      vocab: [
        ["flight", "voo", "My flight is at six."],
        ["boarding pass", "cartão de embarque", "Have your boarding pass ready."],
        ["gate", "portão", "Go to gate 12."],
        ["luggage", "bagagem", "Is this all your luggage?"],
        ["security", "segurança / raio-x", "Go through security."],
        ["delayed", "atrasado", "The flight is delayed."],
        ["cancelled", "cancelado", "The train was cancelled."],
        ["check in", "fazer check-in", "Can I check in now?"],
        ["check out", "fazer check-out", "Check-out is at eleven."],
        ["reservation", "reserva", "I have a reservation."],
        ["double room", "quarto de casal", "A double room for two nights."],
        ["across", "atravessando", "Walk across the bridge."],
        ["through", "através de", "Walk through the park."],
        ["towards", "em direção a", "Walk towards the river."]
      ],
      dialogue: {
        title: "A weekend in Galway",
        lines: [
          ["Receptionist", "Good evening. Welcome to the Harbour Hotel."],
          ["Luan", "Hi. I have a reservation under the name Luan, a double room for two nights."],
          ["Receptionist", "Yes, here it is. Can I see your passport?"],
          ["Luan", "Sure. Sorry we're late, our train was delayed and then we couldn't find a taxi."],
          ["Receptionist", "No problem. Breakfast is from seven to ten, and check-out is at eleven."],
          ["Luan", "Great. How do we get to the Latin Quarter?"],
          ["Receptionist", "Walk along the river, go across the bridge and through the square. Five minutes."],
          ["Luan", "Thanks! Let's leave the bags and go for dinner, Carla."]
        ],
        questions: [
          ["How many nights is the reservation?", ["Two", "One", "Three"], 0],
          ["Why were they late?", ["The train was delayed and no taxi.", "The flight was cancelled.", "They got lost."], 0],
          ["What time is check-out?", ["11:00", "10:00", "7:00"], 0],
          ["How do they get to the Latin Quarter?", ["Along the river, across the bridge, through the square", "By taxi", "Up the hill past the church"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "Get ___ the taxi.", o: ["into", "on", "across"], a: 0, tag: "prep-move" },
        { t: "mc", q: "Walk ___ the bridge to the other side.", o: ["across", "into", "up"], a: 0, tag: "prep-move" },
        { t: "mc", q: "Go ___ security with your boarding pass.", o: ["through", "along", "past"], a: 0, tag: "prep-move" },
        { t: "mc", q: "We walked ___ the river for an hour.", o: ["along", "into", "out of"], a: 0, tag: "prep-move" },
        { t: "fill", q: "___ take the train. It's faster.", a: ["Let's"], tag: "suggest" },
        { t: "fill", q: "Why ___ we rent a car?", a: ["don't"], tag: "suggest" },
        { t: "fill", q: "How about ___ Kinsale? (visit)", a: ["visiting"], tag: "suggest" },
        { t: "fill", q: "I ___ find my passport. I looked everywhere! (negativa, passado)", a: [["couldn't", "could not"]], tag: "could" },
        { t: "mc", q: "When I was ten, I ___ swim very well.", o: ["could", "can", "could to"], a: 0, tag: "could" },
        { t: "mc", q: "First, we checked in. ___, we had dinner.", o: ["Then", "First", "Before"], a: 0, tag: "sequence" },
        { t: "fix", q: "Let's to go to the beach.", a: ["Let's go to the beach."], tag: "suggest" },
        { t: "fix", q: "I can't find the hotel yesterday.", a: ["I couldn't find the hotel yesterday.", "I could not find the hotel yesterday."], tag: "could" },
        { t: "order", w: ["I", "have", "a", "reservation", "for", "two", "nights."], tag: "travel" },
        { t: "lmc", say: "This is the final call for flight EI 241 to Barcelona. Please go to gate 9 immediately.", q: "Which gate?", o: ["9", "4", "24"], a: 0, tag: "listen" },
        { t: "dict", say: "My flight is delayed.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I have a reservation under the name Luan.",
          "What time is check-out?",
          "My flight is delayed.",
          "Why don't we rent a car?",
          "Walk across the bridge and go past the church.",
          "I couldn't find my boarding pass."
        ],
        task: "Conte em 60 segundos uma viagem que você fez, em ordem: First... Then... After that... Finally... Inclua algo que você não conseguiu fazer (I couldn't...)."
      },
      writing: {
        prompt: "Escreva 6 frases para um amigo sugerindo um fim de semana fora de Cork e contando uma viagem anterior. Use Let's / Why don't we, could/couldn't, uma preposição de movimento e First / Then / After that.",
        min: 6,
        checks: [["Sugestão (Let's / Why don't we / How about)", "\\b(let's|why don't we|how about)\\b"], ["Usou could ou couldn't", "\\b(could|couldn't)\\b"], ["Preposição de movimento", "\\b(into|out of|across|through|along|past|towards|up|down)\\b"], ["Sequência (First / Then / After that / Finally)", "\\b(first|then|after that|finally)\\b"]],
        avoid: [["Não usar \"Let's to\"", "\\blet's to\\b"], ["Não usar \"How about + verbo básico\"", "\\bhow about (go|visit|take|rent|stay|book)\\b"]],
        model: "Why don't we go to Dingle next weekend? Let's take the bus on Saturday morning. Last year I went to Killarney with my wife. First, we checked in at a small hotel. Then we walked through the national park and along the lake. It rained a lot, so we couldn't climb the mountain, but it was brilliant."
      },
      test: [
        { t: "mc", q: "Get ___ the bus at the next stop. (sair)", o: ["off", "out of", "into"], a: 0, tag: "prep-move" },
        { t: "mc", q: "Get ___ the car. We're here. (sair do carro)", o: ["out of", "off", "across"], a: 0, tag: "prep-move" },
        { t: "mc", q: "Go ___ the stairs to the second floor.", o: ["up", "through", "along"], a: 0, tag: "prep-move" },
        { t: "mc", q: "Walk ___ the church and turn left.", o: ["past", "into", "out of"], a: 0, tag: "prep-move" },
        { t: "mc", q: "\"Cartão de embarque\":", o: ["boarding pass", "board card", "flight ticket card"], a: 0, tag: "travel" },
        { t: "fill", q: "___ go to the cinema tonight!", a: ["Let's"], tag: "suggest" },
        { t: "fill", q: "How about ___ a taxi? (take)", a: ["taking"], tag: "suggest" },
        { t: "fill", q: "She ___ speak English when she was a child. (negativa, passado)", a: [["couldn't", "could not"]], tag: "could" },
        { t: "fill", q: "The train was ___, so we took the bus. (cancelado)", a: [["cancelled", "canceled"]], tag: "travel" },
        { t: "fix", q: "Why we don't take the train?", a: ["Why don't we take the train?"], tag: "suggest" },
        { t: "fix", q: "Yesterday I can't sleep.", a: ["Yesterday I couldn't sleep.", "Yesterday I could not sleep."], tag: "could" },
        { t: "fix", q: "Walk across of the park.", a: ["Walk across the park.", "Walk through the park."], tag: "prep-move" },
        { t: "order", w: ["What", "time", "is", "check-out?"], tag: "travel" },
        { t: "order", w: ["First,", "we", "checked", "in."], tag: "sequence" },
        { t: "lmc", say: "We're sorry to announce that the 14:30 train to Dublin is delayed by approximately forty minutes.", q: "How late is the train?", o: ["About 40 minutes", "About 14 minutes", "It's cancelled"], a: 0, tag: "listen" },
        { t: "lmc", say: "Breakfast is served from half seven to ten in the restaurant on the ground floor.", q: "Where is breakfast?", o: ["Ground floor restaurant", "In the room", "Second floor"], a: 0, tag: "listen" },
        { t: "dict", say: "Why don't we rent a car?", tag: "listen" }
      ]
    }

  ],

  exam: {
    intro: "Prova final do A2: passado (was/were, verbos e Past Continuous), perguntas e direções, comida e quantidades, comparações, planos, saúde, telefone, descrever pessoas e padrões de verbos. Muitas questões de escuta com situações reais de Cork.",
    speaking: [
      "Conversa de 3 minutos sobre o seu último fim de semana (onde foi, o que fez, como foi) e os planos para o próximo.",
      "Ligue para o GP: marque uma consulta, explique os sintomas e há quanto tempo começaram.",
      "Explique a um turista como chegar da sua casa até o centro."
    ],
    items: [
      { t: "lmc", say: "I went to Cobh last Sunday. We took the train from Kent Station and it was only twenty-five minutes.", q: "How did they go to Cobh?", o: ["By train", "By bus", "By car"], a: 0, tag: "listen" },
      { t: "lmc", say: "Go along this road, take the second right, and the GP surgery is opposite the church.", q: "Where is the GP surgery?", o: ["Opposite the church", "Next to the church", "On the second left"], a: 0, tag: "listen" },
      { t: "lmc", say: "I'm sorry, the doctor isn't available today. The next appointment is tomorrow at twenty to eleven.", q: "When is the next appointment?", o: ["Tomorrow 10:40", "Tomorrow 11:20", "Today 10:40"], a: 0, tag: "listen" },
      { t: "lmc", say: "The flat on Douglas Street is bigger, but the one in Wilton is cheaper and closer to the hospital where I work.", q: "Why does the speaker like the flat in Wilton?", o: ["Cheaper and closer to work", "Bigger", "More modern"], a: 0, tag: "listen" },
      { t: "lmc", say: "We're going to Galway on Friday. We're getting the half eight train and coming back on Sunday night.", q: "When are they coming back?", o: ["Sunday night", "Friday night", "Saturday"], a: 0, tag: "listen" },
      { t: "dict", say: "Did you have a good weekend?", tag: "listen" },
      { t: "dict", say: "How long does it take?", tag: "listen" },
      { t: "fix", q: "Yesterday I go to the GP because I was with a sore throat.", a: ["Yesterday I went to the GP because I had a sore throat."], tag: "past-irr", ex: "Passado de go = <b>went</b>; sintoma com <b>had</b>." },
      { t: "fix", q: "Dublin is more expensiver than Cork.", a: ["Dublin is more expensive than Cork."], tag: "comp" },
      { t: "mc", q: "Choose the correct sentence.", o: ["I'm going to call the landlord tomorrow.", "I'm going to calling the landlord tomorrow.", "I going to call the landlord tomorrow."], a: 0, tag: "going-to" }
    ]
  }
};
