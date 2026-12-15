/* B1 content. Explanations fully in English. */
window.COURSE_CONTENT = window.COURSE_CONTENT || {};
window.COURSE_CONTENT.b1 = {
  lessons: [
    /* ===================== B1.1 PAST PERFECT ===================== */
    {
      title: "Narrative tenses: Past Perfect",
      goal: "Tell a story clearly, showing what happened first: \"When I got to the station, the train had already left.\"",
      grammar:
        "<h2>had + past participle</h2>" +
        "<p>Use the <b>Past Perfect</b> for an action that happened <b>before another past action</b>. It is the “past of the past”.</p>" +
        '<div class="table-wrap"><table><tr><th>Affirmative</th><th>Negative</th><th>Question</th></tr>' +
        "<tr><td>I<b>'d finished</b> / she <b>had left</b></td><td>We <b>hadn't eaten</b>.</td><td><b>Had</b> you <b>been</b> there before?</td></tr></table></div>" +
        "<h3>Compare</h3><ul>" +
        "<li><i>When I arrived, the train <b>left</b>.</i> → I arrived, then it left (I saw it leave).</li>" +
        "<li><i>When I arrived, the train <b>had left</b>.</i> → It left first; I missed it.</li></ul>" +
        "<h2>The narrative tenses together</h2>" +
        '<div class="table-wrap"><table><tr><th>Tense</th><th>Job in a story</th><th>Example</th></tr>' +
        "<tr><td>Past Simple</td><td>main events, in order</td><td>I <b>got</b> off the bus and <b>walked</b> home.</td></tr>" +
        "<tr><td>Past Continuous</td><td>background, action in progress</td><td>It <b>was raining</b> and people <b>were running</b>.</td></tr>" +
        "<tr><td>Past Perfect</td><td>earlier events, explanations</td><td>I <b>had forgotten</b> my umbrella.</td></tr></table></div>" +
        "<h3>Useful words</h3><p><b>already, just, never... before, by the time, after, because</b>: <i><b>By the time</b> the ambulance arrived, he <b>had</b> already <b>woken up</b>. I <b>had never seen</b> snow <b>before</b> I came to Ireland.</i></p>" +
        '<div class="tip">Don\'t overuse it. If the order is already clear (after, then, before), the Past Simple is fine: <i>After I <b>ate</b>, I went out.</i></div>',
      examples: [
        "When I got to the station, the train had already left.",
        "I had never seen snow before I came to Ireland.",
        "She was tired because she hadn't slept well.",
        "By the time we arrived, the party had finished.",
        "I realised I had left my keys at work.",
        "It was raining, I had forgotten my umbrella, and the bus didn't come."
      ],
      pronunciation: "<b>I'd</b> (I had) sounds just like <b>I'd</b> (I would): “aid”. Listen for the participle: <i>I'd <b>left</b></i> = I had left; <i>I'd <b>leave</b></i> = I would leave. Native speakers rarely stress <b>had</b>: “wi-dâl-rédi-gón” (we'd already gone).",
      phrases: [
        ["By the time I got there, ...", "Quando eu cheguei lá, (já)..."],
        ["I'd never done that before.", "Eu nunca tinha feito isso antes."],
        ["It turned out that...", "No fim, descobri que..."],
        ["I realised I'd forgotten...", "Percebi que tinha esquecido..."]
      ],
      vocab: [
        ["by the time", "quando (já)", "By the time I woke up, she'd gone."],
        ["realise", "perceber", "I realised I'd lost my wallet."],
        ["turn out", "acabar sendo, revelar-se", "It turned out he was my neighbour."],
        ["miss (a bus)", "perder (ônibus)", "I missed the last bus."],
        ["lock out", "trancar do lado de fora", "I locked myself out."],
        ["suddenly", "de repente", "Suddenly, the lights went out."],
        ["in the end", "no fim", "In the end, it was fine."],
        ["luckily", "por sorte", "Luckily, someone helped me."],
        ["unfortunately", "infelizmente", "Unfortunately, it had closed."],
        ["storm", "tempestade", "There was a huge storm."],
        ["cancel", "cancelar", "The flight had been cancelled."],
        ["pick-pocketed", "furtado (bolso)", "I'd been pick-pocketed."],
        ["Garda", "polícia irlandesa", "I reported it to the Gardaí."],
        ["spare key", "chave reserva", "My housemate had a spare key."]
      ],
      dialogue: {
        title: "What a day!",
        lines: [
          ["Ciara", "You look wrecked. What happened?"],
          ["Luan", "What a day! I got to the bus stop at eight, but the bus had already left."],
          ["Ciara", "Oh no. So you were late for work?"],
          ["Luan", "Yes. And when I arrived, I realised I'd left my phone on the bus!"],
          ["Ciara", "Go way! Did you get it back?"],
          ["Luan", "Luckily, yes. A woman had handed it in to the driver. But then it started raining, and I'd forgotten my jacket."],
          ["Ciara", "Typical Cork. And how did you get in? I thought you'd lost your keys last week."],
          ["Luan", "I had! Tom had made me a spare key, thank God."]
        ],
        questions: [
          ["Why did Luan miss the bus?", ["It had already left when he arrived.", "It was cancelled.", "He woke up late."], 0],
          ["Where had he left his phone?", ["On the bus", "At home", "At work"], 0],
          ["Who had handed in the phone?", ["A woman", "The driver", "Tom"], 0],
          ["How did he get into the house?", ["With a spare key Tom had made", "Ciara opened the door", "Through a window"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "When I arrived, the film ___ already started. (had)", a: ["had"], tag: "past-perf" },
        { t: "fill", q: "I couldn't pay because I had ___ my wallet. (forget)", a: ["forgotten"], tag: "past-perf" },
        { t: "fill", q: "She ___ never been on a plane before that trip.", a: [["had", "'d"]], tag: "past-perf" },
        { t: "fill", q: "By the time we got there, everyone ___ gone home.", a: [["had", "'d"]], tag: "past-perf" },
        { t: "mc", q: "When I got home, I saw that someone ___ the window.", o: ["had broken", "has broken", "was breaking"], a: 0, tag: "past-perf" },
        { t: "mc", q: "I was hungry because I ___ all day.", o: ["hadn't eaten", "didn't eat", "haven't eaten"], a: 0, tag: "past-perf" },
        { t: "mc", q: "It ___ heavily, so we stayed inside. (background)", o: ["was raining", "had rained", "rains"], a: 0, tag: "narrative" },
        { t: "mc", q: "I opened the door and ___ in. (next event)", o: ["walked", "had walked", "was walk"], a: 0, tag: "narrative" },
        { t: "mc", q: "\"I'd left\" means:", o: ["I had left", "I would left", "I did left"], a: 0, tag: "past-perf" },
        { t: "fix", q: "When I arrived the bus has already left.", a: ["When I arrived the bus had already left.", "When I arrived, the bus had already left."], tag: "past-perf" },
        { t: "fix", q: "I had never saw the sea before.", a: ["I had never seen the sea before.", "I'd never seen the sea before."], tag: "past-perf" },
        { t: "order", w: ["By", "the", "time", "I", "woke", "up,", "she", "had", "gone."], tag: "past-perf" },
        { t: "order", w: ["I", "realised", "I", "had", "lost", "my", "keys."], tag: "past-perf" },
        { t: "lmc", say: "When the Gardaí arrived, the thief had already run away, but a man had taken a photo of him.", q: "What had the man done?", o: ["Taken a photo of the thief", "Caught the thief", "Called the thief"], a: 0, tag: "listen" },
        { t: "dict", say: "I had never seen snow before.", a: ["I'd never seen snow before."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "When I got to the station, the train had already left.",
          "I realised I'd left my phone on the bus.",
          "I had never seen snow before I came to Ireland.",
          "By the time we arrived, the party had finished.",
          "It was raining and I'd forgotten my umbrella.",
          "In the end, everything was fine."
        ],
        task: "Tell a story (1–2 minutes) about a bad day or a travel problem. Use the Past Continuous for the background, the Past Simple for the main events and the Past Perfect for what had happened before. Finish with \"In the end...\"."
      },
      writing: {
        prompt: "Write a short story (7+ sentences) called \"A day when everything went wrong\". Use all three narrative tenses and at least two of: by the time, already, never... before, realised, in the end.",
        min: 7,
        checks: [["Past Perfect (had / 'd + participle)", "\\b(had|'d) (already |never |just )?(been|gone|left|forgotten|lost|seen|done|eaten|made|broken|taken|finished|started|closed|arrived|missed|told|got)\\b"], ["Past Continuous (was / were + -ing)", "\\b(was|were) \\w+ing\\b"], ["Narrative linkers (by the time, already, realised, in the end, suddenly)", "\\b(by the time|already|realised|realized|in the end|suddenly|luckily|unfortunately)\\b"]],
        avoid: [["Don't mix in Present Perfect for past stories (has left when...)", "\\bwhen I (arrived|got)[^.]*\\b(has|have) (already )?\\w+ed\\b"]],
        model: "Last Monday everything went wrong. It was raining heavily when I left the house. I got to the bus stop at eight, but the bus had already left. When I finally arrived at work, I realised I had left my phone on the bus. My manager was waiting for me because I had missed a meeting. Luckily, a woman had handed my phone in to the driver. In the end, I got it back and the day got better."
      },
      test: [
        { t: "fill", q: "I didn't recognise him because he ___ grown a beard.", a: [["had", "'d"]], tag: "past-perf" },
        { t: "fill", q: "The shop had ___ when I got there. (close)", a: ["closed"], tag: "past-perf" },
        { t: "fill", q: "We had ___ met before the party, so we were strangers. (not ever)", a: ["never"], tag: "past-perf" },
        { t: "mc", q: "When I checked my bag, I saw that my passport ___.", o: ["had disappeared", "has disappeared", "disappears"], a: 0, tag: "past-perf" },
        { t: "mc", q: "She ___ tired because she had worked a double shift.", o: ["was", "had been being", "is"], a: 0, tag: "narrative" },
        { t: "mc", q: "While I ___ dinner, the power went off.", o: ["was cooking", "had cooked", "cooked"], a: 0, tag: "narrative" },
        { t: "mc", q: "By the time the doctor came, the pain ___.", o: ["had gone", "has gone", "goes"], a: 0, tag: "past-perf" },
        { t: "mc", q: "\"It turned out that he was my neighbour\" means:", o: ["In the end I discovered he was my neighbour.", "He turned around.", "He moved out."], a: 0, tag: "vocab" },
        { t: "mc", q: "Which sentence means the train left BEFORE I arrived?", o: ["When I arrived, the train had left.", "When I arrived, the train left.", "When I arrived, the train was leaving."], a: 0, tag: "past-perf" },
        { t: "fix", q: "I was nervous because I never flew before.", a: ["I was nervous because I had never flown before.", "I was nervous because I'd never flown before."], tag: "past-perf" },
        { t: "fix", q: "They had went home when I called.", a: ["They had gone home when I called."], tag: "past-perf" },
        { t: "fix", q: "When I got home I see that someone had opened the door.", a: ["When I got home I saw that someone had opened the door.", "When I got home, I saw that someone had opened the door."], tag: "narrative" },
        { t: "order", w: ["I", "had", "never", "been", "abroad", "before."], tag: "past-perf" },
        { t: "lmc", say: "I'd booked the hotel months before, but when we arrived they said they had no record of it.", q: "When had she booked?", o: ["Months before", "That day", "She hadn't booked."], a: 0, tag: "listen" },
        { t: "lmc", say: "By the time I found a parking space, the concert had already started, so I missed the first song.", q: "What did he miss?", o: ["The first song", "The whole concert", "His parking space"], a: 0, tag: "listen" },
        { t: "dict", say: "By the time we arrived, the party had finished.", tag: "listen" }
      ]
    },

    /* ===================== B1.2 PRESENT PERFECT CONTINUOUS ===================== */
    {
      title: "Present Perfect Continuous",
      goal: "Talk about activities that started in the past and are still going on, and explain present results: \"I've been looking for a room for three weeks.\"",
      grammar:
        "<h2>have / has been + -ing</h2>" +
        '<div class="table-wrap"><table><tr><th>Affirmative</th><th>Negative</th><th>Question</th></tr>' +
        "<tr><td>I<b>'ve been working</b> here since May.</td><td>She <b>hasn't been sleeping</b> well.</td><td><b>How long have you been waiting</b>?</td></tr></table></div>" +
        "<h3>Use 1: an activity that continues until now</h3><p><i>I<b>'ve been learning</b> English <b>for</b> two years. It<b>'s been raining since</b> this morning.</i> The focus is on the <b>duration</b> and the <b>activity</b>.</p>" +
        "<h3>Use 2: a recent activity with a visible result</h3><p><i>Why are you out of breath? — I<b>'ve been running</b>. Your eyes are red. Have you <b>been crying</b>?</i></p>" +
        "<h2>Continuous or simple?</h2>" +
        '<div class="table-wrap"><table><tr><th>PP Continuous (activity, how long)</th><th>PP Simple (result, how many)</th></tr>' +
        "<tr><td>I've <b>been writing</b> emails all morning.</td><td>I've <b>written</b> ten emails.</td></tr>" +
        "<tr><td>She's <b>been painting</b> the kitchen. (maybe not finished)</td><td>She's <b>painted</b> the kitchen. (finished)</td></tr></table></div>" +
        '<div class="tip"><b>State verbs</b> (know, like, love, want, believe, own, be, have = possess) are not used in the continuous: <i>I\'ve <b>known</b> her for years</i> (not “I\'ve been knowing”). <i>I\'ve <b>had</b> this car since 2020.</i></div>',
      examples: [
        "I've been looking for a room for three weeks.",
        "It's been raining since this morning.",
        "How long have you been waiting?",
        "I'm tired because I've been working all day.",
        "I've been studying English for two years, and I've finished four levels.",
        "I've known Diego since we were kids."
      ],
      pronunciation: "Fast speech: <i>I've been</i> = “aiv-bin”, <i>She's been</i> = “shiz-bin”, <i>How long have you been</i> = “hau-long-âv-iu-bin”. In Ireland you'll often hear <i>I'm here three weeks</i> or <i>I'm waiting ages</i> instead of the perfect: understand it, but write the standard form.",
      phrases: [
        ["How long have you been waiting?", "Há quanto tempo você está esperando?"],
        ["I've been meaning to call you.", "Estou querendo te ligar faz tempo."],
        ["What have you been up to?", "O que você tem feito?"],
        ["I've been run off my feet.", "Estou sem parar (muito ocupado)."]
      ],
      vocab: [
        ["look for", "procurar", "I've been looking for a job."],
        ["wait", "esperar", "We've been waiting for ages."],
        ["out of breath", "sem fôlego", "I'm out of breath."],
        ["exhausted", "exausto", "I'm exhausted."],
        ["be up to", "andar fazendo", "What have you been up to?"],
        ["save up", "juntar dinheiro", "I've been saving up for a car."],
        ["queue", "fila / fazer fila", "I've been queuing for an hour."],
        ["overtime", "hora extra", "I've been doing overtime."],
        ["lately", "ultimamente", "I've been busy lately."],
        ["all day", "o dia todo", "It's been raining all day."],
        ["run off my feet", "muito ocupado", "We've been run off our feet."],
        ["mean to", "pretender, ter a intenção", "I've been meaning to tell you."],
        ["viewing", "visita (a imóvel)", "I've been to five viewings."],
        ["daft", "tolo, bobo", "Don't be daft."]
      ],
      dialogue: {
        title: "Bumping into a classmate",
        lines: [
          ["Marta", "Luan! I haven't seen you in ages. What have you been up to?"],
          ["Luan", "Ah, I've been working loads. I've been doing overtime at the hotel."],
          ["Marta", "And are you still looking for a new room?"],
          ["Luan", "Yes, I've been looking for three weeks. I've been to six viewings and I've sent about thirty messages."],
          ["Marta", "That's mad. How long have you been living in the hostel?"],
          ["Luan", "Since I arrived, so two months now. I've been saving up for the deposit."],
          ["Marta", "My housemate is moving out next month. I've been meaning to tell you!"],
          ["Luan", "Are you serious? That would be deadly!"]
        ],
        questions: [
          ["What has Luan been doing at the hotel?", ["Overtime", "Interviews", "Viewings"], 0],
          ["How long has he been looking for a room?", ["Three weeks", "Two months", "Six weeks"], 0],
          ["How many viewings has he been to?", ["Six", "Thirty", "Three"], 0],
          ["What has Marta been meaning to tell him?", ["Her housemate is moving out.", "She's moving to Dublin.", "The hostel is closing."], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I've ___ waiting for twenty minutes.", a: ["been"], tag: "ppc" },
        { t: "fill", q: "She's been ___ English since January. (study)", a: ["studying"], tag: "ppc" },
        { t: "fill", q: "How long ___ you been living here?", a: ["have"], tag: "ppc" },
        { t: "fill", q: "It ___ been raining all day.", a: [["has", "'s"]], tag: "ppc" },
        { t: "mc", q: "You're all wet! — Yes, I ___ in the rain.", o: ["'ve been walking", "walked yesterday", "'m walk"], a: 0, tag: "ppc" },
        { t: "mc", q: "I've ___ three reports today. (how many)", o: ["written", "been writing", "write"], a: 0, tag: "ppc-vs-pp" },
        { t: "mc", q: "I've ___ reports all morning. (activity, duration)", o: ["been writing", "written", "wrote"], a: 0, tag: "ppc-vs-pp" },
        { t: "mc", q: "I've ___ my landlord for two years.", o: ["known", "been knowing", "know"], a: 0, tag: "ppc-vs-pp", ex: "<b>know</b> is a state verb: no continuous." },
        { t: "mc", q: "\"What have you been up to?\" means:", o: ["What have you been doing lately?", "Where have you been going up?", "Why are you up?"], a: 0, tag: "vocab" },
        { t: "fix", q: "I am working here for six months.", a: ["I have been working here for six months.", "I've been working here for six months.", "I have worked here for six months.", "I've worked here for six months."], tag: "ppc" },
        { t: "fix", q: "She has been having this car since 2019.", a: ["She has had this car since 2019.", "She's had this car since 2019."], tag: "ppc-vs-pp" },
        { t: "order", w: ["How", "long", "have", "you", "been", "waiting?"], tag: "ppc" },
        { t: "order", w: ["I've", "been", "saving", "up", "for", "a", "car."], tag: "ppc" },
        { t: "lmc", say: "We've been waiting for the plumber since nine o'clock, and he still hasn't turned up.", q: "Has the plumber arrived?", o: ["No", "Yes, at nine", "Yes, just now"], a: 0, tag: "listen" },
        { t: "dict", say: "What have you been up to?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I've been looking for a room for three weeks.",
          "How long have you been waiting?",
          "I've been doing a lot of overtime lately.",
          "I've been to six viewings.",
          "I've been meaning to call you.",
          "I've known her since we were kids."
        ],
        task: "A friend asks \"What have you been up to?\". Answer for 1–2 minutes: what you've been doing lately (continuous), for how long, and what you've achieved (simple: how many / how much)."
      },
      writing: {
        prompt: "Write a message (6+ sentences) to a friend you haven't seen for months. Tell them what you've been doing lately, for how long, and what you've achieved. Use both Present Perfect Continuous and Present Perfect Simple.",
        min: 6,
        checks: [["Present Perfect Continuous (have/has been + -ing)", "\\b(have|has|'ve|'s) been \\w+ing\\b"], ["for / since / lately / all", "\\b(for|since|lately|recently|all (day|week|morning|month))\\b"], ["Present Perfect Simple with a number or result", "\\b(have|has|'ve|'s) (finished|done|written|sent|read|visited|made|saved|met|passed|found|got|been to)\\b"]],
        avoid: [["Don't use state verbs in the continuous (been knowing/having/wanting/liking)", "\\bbeen (knowing|having|wanting|liking|loving|owning|believing)\\b"], ["Don't use present tense for duration (I am working here for / since)", "\\b(I am|I'm) \\w+ing [^.]*\\b(for|since) (\\d|two|three|four|five|six|january|february|march|april|may|june|july|august|september|october|november|december|last)\\b"]],
        model: "Hi Marta! Sorry I haven't been in touch. I've been working loads lately. I've been doing overtime at the hotel since October. I've also been studying for my B1 exam, and I've finished all the practice tests. I've been looking for a new room for weeks, but I've only found one I like. I've saved enough for the deposit, so fingers crossed! What have you been up to?"
      },
      test: [
        { t: "fill", q: "My head hurts. I've been ___ at the screen all day. (look)", a: ["looking"], tag: "ppc" },
        { t: "fill", q: "They've been ___ for over an hour. (queue)", a: [["queuing", "queueing"]], tag: "ppc" },
        { t: "fill", q: "How long has she ___ working there?", a: ["been"], tag: "ppc" },
        { t: "mc", q: "I'm exhausted. I ___ all night.", o: ["'ve been working", "work", "'ve worked twice"], a: 0, tag: "ppc" },
        { t: "mc", q: "We've ___ five houses so far.", o: ["viewed", "been viewing five", "view"], a: 0, tag: "ppc-vs-pp" },
        { t: "mc", q: "Which is correct?", o: ["I've wanted a dog for years.", "I've been wanting a dog for years.", "I'm wanting a dog for years."], a: 0, tag: "ppc-vs-pp" },
        { t: "mc", q: "The kitchen smells of paint. — Yes, Tom ___ it.", o: ["'s been painting", "paints", "is paint"], a: 0, tag: "ppc" },
        { t: "mc", q: "It's ___ since early morning.", o: ["been snowing", "snowing been", "be snowing"], a: 0, tag: "ppc" },
        { t: "mc", q: "\"We've been run off our feet\" means:", o: ["We've been very busy.", "We've been running.", "We've been fired."], a: 0, tag: "vocab" },
        { t: "fix", q: "I live in Cork since March.", a: ["I have been living in Cork since March.", "I've been living in Cork since March.", "I have lived in Cork since March.", "I've lived in Cork since March."], tag: "ppc" },
        { t: "fix", q: "How long are you waiting?", a: ["How long have you been waiting?"], tag: "ppc" },
        { t: "fix", q: "I've been knowing him for years.", a: ["I've known him for years.", "I have known him for years."], tag: "ppc-vs-pp" },
        { t: "order", w: ["It's", "been", "raining", "all", "day."], tag: "ppc" },
        { t: "lmc", say: "I've been learning to drive for six months, and I've failed the test twice. Third time lucky!", q: "How many times has she failed the test?", o: ["Twice", "Six times", "Three times"], a: 0, tag: "listen" },
        { t: "lmc", say: "Sorry, you've been holding for a while. Thanks for waiting. How can I help?", q: "What has the caller been doing?", o: ["Waiting on the phone", "Talking to a manager", "Writing an email"], a: 0, tag: "listen" },
        { t: "dict", say: "I've been looking for a room for three weeks.", a: ["I have been looking for a room for three weeks."], tag: "listen" }
      ]
    },

    /* ===================== B1.3 FIRST CONDITIONAL ===================== */
    {
      title: "First conditional and future time clauses",
      goal: "Talk about real possibilities and their results, and use when / as soon as / until correctly: \"If I get the job, I'll move to Douglas.\"",
      grammar:
        "<h2>First conditional: real possibility</h2>" +
        "<p><b>If + present, will + verb</b></p>" +
        "<ul><li><i><b>If</b> I <b>get</b> the job, I<b>'ll move</b> to Douglas.</i></li>" +
        "<li><i>You<b>'ll miss</b> the bus <b>if</b> you <b>don't hurry</b>.</i> (no comma when <i>if</i> is in the middle)</li>" +
        "<li>Never <b>will</b> after <b>if</b>: <i>If it <b>rains</b></i> (not “if it will rain”).</li>" +
        "<li>Instead of <b>will</b>: <b>might</b> (less sure), <b>can</b>, <b>should</b>, or an imperative: <i>If you see Tom, <b>tell</b> him to call me.</i></li></ul>" +
        "<h3>unless = if... not</h3><p><i>I won't go <b>unless</b> you come with me</i> = I won't go <b>if</b> you <b>don't</b> come.</p>" +
        "<h2>Future time clauses</h2>" +
        "<p>After <b>when, as soon as, before, after, until, once</b>, use the <b>present</b> for the future (same rule as <i>if</i>):</p><ul>" +
        "<li><i>I'll call you <b>when</b> I <b>arrive</b>.</i> (not “when I will arrive”)</li>" +
        "<li><i><b>As soon as</b> I <b>get</b> my PPS number, I'll apply.</i></li>" +
        "<li><i>Wait here <b>until</b> I <b>come</b> back.</i> · <i><b>Once</b> you<b>'ve signed</b> the lease, you can move in.</i> (present perfect = finished first)</li></ul>" +
        '<div class="tip"><b>if</b> = maybe it happens. <b>when</b> = it will happen. <i><b>If</b> I see her...</i> (not sure) × <i><b>When</b> I see her...</i> (I will see her).</div>',
      examples: [
        "If I get the job, I'll move to Douglas.",
        "If it rains, we'll stay in.",
        "You won't get a room unless you have references.",
        "I'll call you as soon as I land.",
        "Don't sign anything until you've read the contract.",
        "If you need anything, just ask."
      ],
      pronunciation: "In the result clause, <b>will</b> is almost always <b>'ll</b>: “if-ai-get-dâ-djób-ail-múv”. Pause briefly after the if-clause when it comes first.",
      phrases: [
        ["If you need anything, just ask.", "Se precisar de algo, é só pedir."],
        ["I'll let you know as soon as I hear.", "Te aviso assim que souber."],
        ["Unless I hear otherwise...", "A menos que eu saiba de algo diferente..."],
        ["We'll see.", "Vamos ver."]
      ],
      vocab: [
        ["unless", "a menos que", "I'll go unless it rains."],
        ["as soon as", "assim que", "Call me as soon as you can."],
        ["until", "até (que)", "Wait until I get back."],
        ["once", "uma vez que, assim que", "Once you've paid, you'll get a receipt."],
        ["in case", "caso, por precaução", "Take a jacket in case it rains."],
        ["land", "pousar", "I'll text you when I land."],
        ["get the job", "conseguir o emprego", "If I get the job, I'll celebrate."],
        ["pass", "passar (prova)", "If you pass, you'll get a certificate."],
        ["fail", "reprovar", "If I fail, I'll try again."],
        ["hurry", "apressar-se", "Hurry or we'll be late."],
        ["let someone know", "avisar alguém", "Let me know if you can come."],
        ["provided that", "desde que", "You can stay provided that you pay."],
        ["otherwise", "senão", "Hurry, otherwise you'll miss it."],
        ["fingers crossed", "torcendo", "Fingers crossed!"]
      ],
      dialogue: {
        title: "Waiting for news",
        lines: [
          ["Ciara", "Any news about the job?"],
          ["Luan", "Not yet. They said they'll call me as soon as they decide."],
          ["Ciara", "And if you get it, will you leave the hotel?"],
          ["Luan", "Only if the hours are good. I won't leave unless they give me at least twenty hours."],
          ["Ciara", "Makes sense. What will you do if they don't call?"],
          ["Luan", "If I don't hear anything by Friday, I'll send them an email."],
          ["Ciara", "Grand. Fingers crossed! Let me know when you hear something."],
          ["Luan", "I will. If I get it, I'll buy the pizza tonight!"]
        ],
        questions: [
          ["When will the company call?", ["As soon as they decide", "On Friday", "Tonight"], 0],
          ["Will Luan leave the hotel for any hours?", ["No, only for at least 20 hours", "Yes, any hours", "He'll leave anyway"], 0],
          ["What will he do if they don't call by Friday?", ["Send an email", "Go to the office", "Forget it"], 0],
          ["What will he do if he gets the job?", ["Buy pizza", "Move house", "Quit English classes"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "If it ___ tomorrow, we'll stay home. (rain)", a: ["rains"], tag: "cond1" },
        { t: "fill", q: "If you hurry, you ___ catch the bus. (will)", a: [["will", "'ll"]], tag: "cond1" },
        { t: "fill", q: "I'll call you as soon as I ___. (land)", a: ["land"], tag: "time-clause-fut" },
        { t: "fill", q: "Wait here ___ I come back.", a: ["until"], tag: "time-clause-fut" },
        { t: "mc", q: "If she ___ the exam, she'll be so happy.", o: ["passes", "will pass", "passed"], a: 0, tag: "cond1" },
        { t: "mc", q: "I won't go ___ you come with me.", o: ["unless", "if", "when"], a: 0, tag: "cond1" },
        { t: "mc", q: "Take an umbrella ___ it rains.", o: ["in case", "unless", "until"], a: 0, tag: "cond1" },
        { t: "mc", q: "I'll text you ___ I get home. (I'm sure I'll get home)", o: ["when", "if", "unless"], a: 0, tag: "time-clause-fut" },
        { t: "mc", q: "If you see Tom, ___ him to call me.", o: ["tell", "you will tell", "told"], a: 0, tag: "cond1" },
        { t: "fix", q: "If it will rain, we will stay inside.", a: ["If it rains, we will stay inside.", "If it rains, we'll stay inside."], tag: "cond1" },
        { t: "fix", q: "I'll tell you when I will know.", a: ["I'll tell you when I know.", "I will tell you when I know."], tag: "time-clause-fut" },
        { t: "order", w: ["If", "I", "get", "the", "job,", "I'll", "move."], tag: "cond1" },
        { t: "order", w: ["Let", "me", "know", "as", "soon", "as", "you", "hear."], tag: "time-clause-fut" },
        { t: "lmc", say: "If the weather's good on Saturday, we'll go to Kinsale. If not, we'll go to the cinema.", q: "What will they do if it rains?", o: ["Go to the cinema", "Go to Kinsale", "Stay home"], a: 0, tag: "listen" },
        { t: "dict", say: "If you need anything, just ask.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "If I get the job, I'll move to Douglas.",
          "I won't go unless you come with me.",
          "I'll call you as soon as I land.",
          "Don't sign anything until you've read it.",
          "If it rains, we'll stay in.",
          "Let me know when you hear something."
        ],
        task: "Talk for 1–2 minutes about your plans in Ireland as a chain: \"If I pass B1, I'll... If I..., I'll...\". Then add three sentences with as soon as / when / until."
      },
      writing: {
        prompt: "Write 6+ sentences about your first month in Cork with conditions and time clauses: what you'll do if things go well or badly, and what you'll do as soon as / when / until something happens.",
        min: 6,
        checks: [["First conditional (If + present, will/'ll)", "\\bif [^.,]*,? [^.]*\\b(will|'ll|won't)\\b"], ["unless or in case", "\\b(unless|in case)\\b"], ["Time clause (as soon as / when / until / once / before)", "\\b(as soon as|when|until|once|before|after) (I|we|you|he|she|they|it)\\b"]],
        avoid: [["No will after if / when / as soon as", "\\b(if|when|as soon as|until|once|before|after) (I|we|you|he|she|they|it) (will|'ll)\\b"]],
        model: "As soon as I arrive in Cork, I'll buy a Leap Card. I'll stay in a hostel until I find a room. If I find a room quickly, I'll save money. I won't sign a lease unless I've seen the room in person. When I get my PPS number, I'll look for a part-time job. If I don't find a job in the first month, I'll ask the school for help. I'll always carry an umbrella in case it rains!"
      },
      test: [
        { t: "fill", q: "If you ___ any problems, call me. (have)", a: ["have"], tag: "cond1" },
        { t: "fill", q: "We'll start the meeting when everyone ___. (arrive)", a: ["arrives"], tag: "time-clause-fut" },
        { t: "fill", q: "You won't get in ___ you have a ticket. (a menos que)", a: ["unless"], tag: "cond1" },
        { t: "mc", q: "If I ___ time, I'll help you.", o: ["have", "will have", "had"], a: 0, tag: "cond1" },
        { t: "mc", q: "She'll be angry if you ___ her.", o: ["don't call", "won't call", "not call"], a: 0, tag: "cond1" },
        { t: "mc", q: "I'll wait ___ you finish.", o: ["until", "unless", "in case"], a: 0, tag: "time-clause-fut" },
        { t: "mc", q: "Bring some cash ___ the card machine isn't working.", o: ["in case", "unless", "as soon as"], a: 0, tag: "cond1" },
        { t: "mc", q: "\"I'll go unless it rains\" = I'll go...", o: ["if it doesn't rain", "if it rains", "when it rains"], a: 0, tag: "cond1" },
        { t: "mc", q: "Once you ___ the form, send it to HR.", o: ["'ve filled in", "will fill in", "filled in will"], a: 0, tag: "time-clause-fut" },
        { t: "fix", q: "If I will see her, I will tell her.", a: ["If I see her, I will tell her.", "If I see her, I'll tell her."], tag: "cond1" },
        { t: "fix", q: "Call me as soon as you will get there.", a: ["Call me as soon as you get there."], tag: "time-clause-fut" },
        { t: "fix", q: "Unless you don't hurry, you'll be late.", a: ["Unless you hurry, you'll be late.", "If you don't hurry, you'll be late.", "Unless you hurry, you will be late.", "If you don't hurry, you will be late."], tag: "cond1" },
        { t: "order", w: ["What", "will", "you", "do", "if", "you", "fail?"], tag: "cond1" },
        { t: "lmc", say: "You can move in on the first, provided that you pay the deposit before then.", q: "What is the condition?", o: ["Paying the deposit first", "Moving in on the second", "Having a job"], a: 0, tag: "listen" },
        { t: "lmc", say: "As soon as your PPS number arrives, bring it to HR and we'll put you on the payroll.", q: "When should he go to HR?", o: ["As soon as the PPS number arrives", "Tomorrow", "After the first payday"], a: 0, tag: "listen" },
        { t: "dict", say: "I'll call you as soon as I land.", a: ["I will call you as soon as I land."], tag: "listen" }
      ]
    },

    /* ===================== B1.4 SECOND CONDITIONAL ===================== */
    {
      title: "Second conditional: if + would",
      goal: "Talk about imaginary or unlikely situations and give advice: \"If I had more money, I'd rent a flat on my own. If I were you, I'd complain.\"",
      grammar:
        "<h2>If + past, would + verb</h2>" +
        "<p>For <b>unreal, imaginary or unlikely</b> situations in the present or future. The past form does <b>not</b> mean past time.</p>" +
        "<ul><li><i>If I <b>had</b> more money, I<b>'d rent</b> a flat on my own.</i> (I don't have more money.)</li>" +
        "<li><i>If I <b>won</b> the Lotto, I<b>'d travel</b> the world.</i> (unlikely)</li>" +
        "<li><i>What <b>would</b> you <b>do</b> if you <b>lost</b> your passport?</i></li>" +
        "<li>Negative: <i>I <b>wouldn't</b> live in Dublin if I <b>didn't</b> have to.</i></li></ul>" +
        "<h3>If I were you... (advice)</h3><p>Use <b>were</b> for all persons (formal and recommended): <i><b>If I were you</b>, I'd talk to the landlord.</i> <i>If he <b>were</b> taller, he'd play basketball.</i> (In speech, <i>if I was</i> is also common.)</p>" +
        "<h3>could / might instead of would</h3><p><i>If I had a car, I <b>could</b> visit Kerry.</i> (= I would be able to) · <i>If you asked him, he <b>might</b> help.</i></p>" +
        "<h2>First or second?</h2>" +
        '<div class="table-wrap"><table><tr><th>First (real, possible)</th><th>Second (imaginary, unlikely)</th></tr>' +
        "<tr><td>If I <b>get</b> the job, I<b>'ll</b> buy a bike.</td><td>If I <b>got</b> a job at Apple, I<b>'d</b> buy a car.</td></tr></table></div>",
      examples: [
        "If I had more money, I'd rent a flat on my own.",
        "If I were you, I'd complain to the manager.",
        "What would you do if you lost your passport?",
        "If I spoke better English, I could get a better job.",
        "I wouldn't do that if I were you.",
        "If we lived closer to the sea, we'd go swimming every day."
      ],
      pronunciation: "<b>I'd</b>, <b>you'd</b>, <b>we'd</b> are weak: “aid”, “iud”, “uid”. <b>wouldn't</b> = “wú-dânt”. <b>If I were you</b> = “if-ai-uâr-iú”, said as one block.",
      phrases: [
        ["If I were you, I'd...", "Se eu fosse você, eu..."],
        ["What would you do if...?", "O que você faria se...?"],
        ["I wouldn't do that if I were you.", "Eu não faria isso se fosse você."],
        ["It would be great if...", "Seria ótimo se..."]
      ],
      vocab: [
        ["imagine", "imaginar", "Imagine you won the Lotto."],
        ["win the Lotto", "ganhar na loteria (Irl)", "If I won the Lotto..."],
        ["afford", "ter dinheiro para", "If I could afford it, I'd buy it."],
        ["on my own", "sozinho", "I'd live on my own."],
        ["dream", "sonho", "My dream is to..."],
        ["choice", "escolha", "If I had the choice..."],
        ["if I were you", "se eu fosse você", "If I were you, I'd go."],
        ["give up", "largar, desistir", "I'd never give up my job."],
        ["take the chance", "arriscar, aproveitar", "If I were you, I'd take the chance."],
        ["dilemma", "dilema", "That's a real dilemma."],
        ["honestly", "sinceramente", "Honestly, I'd say no."],
        ["depend on", "depender de", "It depends on the salary."],
        ["rather", "preferir (I'd rather)", "I'd rather stay in Cork."],
        ["offer", "oferta", "It's a good offer."]
      ],
      dialogue: {
        title: "A difficult choice",
        lines: [
          ["Luan", "I've got a dilemma. A company in Dublin offered me a job."],
          ["Diego", "Brilliant! So what's the problem?"],
          ["Luan", "If I took it, I'd earn more, but I'd have to leave Cork and my course."],
          ["Diego", "What would you do if the salary were lower?"],
          ["Luan", "Honestly, I'd say no. I love Cork. If rent in Dublin weren't so expensive, it would be easier."],
          ["Diego", "If I were you, I'd ask if you can work remotely two days a week."],
          ["Luan", "That's a good idea. If they said yes, I could stay here part of the week."],
          ["Diego", "Exactly. I'd rather have a smaller salary and a better life, though."]
        ],
        questions: [
          ["Where is the job offer?", ["Dublin", "Cork", "Galway"], 0],
          ["What would happen if he took the job?", ["He'd earn more but leave Cork.", "He'd earn less.", "He'd stay in Cork."], 0],
          ["What does Diego advise?", ["Asking to work remotely two days a week", "Saying no", "Moving to Dublin immediately"], 0],
          ["What would Diego prefer?", ["A smaller salary and a better life", "More money", "Living in Dublin"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "If I ___ a car, I'd drive to Kerry. (have)", a: ["had"], tag: "cond2" },
        { t: "fill", q: "If I won the Lotto, I ___ buy a house. (would)", a: [["would", "'d"]], tag: "cond2" },
        { t: "fill", q: "If I ___ you, I'd take the job. (be)", a: [["were", "was"]], tag: "cond2" },
        { t: "fill", q: "What ___ you do if you lost your keys?", a: ["would"], tag: "cond2" },
        { t: "mc", q: "If she ___ more time, she'd learn Irish.", o: ["had", "has", "would have"], a: 0, tag: "cond2" },
        { t: "mc", q: "I ___ live in Dublin. It's too expensive. (if I had the choice)", o: ["wouldn't", "won't", "don't"], a: 0, tag: "cond2" },
        { t: "mc", q: "If I spoke Irish, I ___ get a job in a Gaelscoil.", o: ["could", "can", "will can"], a: 0, tag: "cond2" },
        { t: "mc", q: "Real possibility: If it ___ tomorrow, I'll stay in.", o: ["rains", "rained", "would rain"], a: 0, tag: "cond1-vs-2" },
        { t: "mc", q: "Imaginary: If I ___ a bird, I'd fly home.", o: ["were", "am", "will be"], a: 0, tag: "cond1-vs-2" },
        { t: "fix", q: "If I would have money, I would travel.", a: ["If I had money, I would travel.", "If I had money, I'd travel."], tag: "cond2" },
        { t: "fix", q: "If I am you, I would call the Gardaí.", a: ["If I were you, I would call the Gardaí.", "If I were you, I'd call the Gardaí.", "If I was you, I would call the Gardaí."], tag: "cond2" },
        { t: "order", w: ["What", "would", "you", "do", "if", "you", "won?"], tag: "cond2" },
        { t: "order", w: ["I", "wouldn't", "do", "that", "if", "I", "were", "you."], tag: "cond2" },
        { t: "lmc", say: "If I didn't have to work on Saturdays, I'd join the GAA club. Maybe next year.", q: "Does the speaker work on Saturdays?", o: ["Yes", "No", "Only next year"], a: 0, tag: "listen" },
        { t: "dict", say: "If I were you, I'd complain.", a: ["If I were you, I would complain.", "If I was you, I'd complain."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "If I had more money, I'd rent a flat on my own.",
          "If I were you, I'd complain to the manager.",
          "What would you do if you lost your passport?",
          "If I spoke better English, I could get a better job.",
          "I wouldn't do that if I were you.",
          "I'd rather stay in Cork."
        ],
        task: "Answer for 1–2 minutes: What would you do if you won the Lotto? If you could live anywhere in Ireland, where would you live? Then give advice to a friend whose landlord won't return the deposit (If I were you, I'd...)."
      },
      writing: {
        prompt: "Write 6+ sentences: \"If I could change three things about my life...\". Then give two pieces of advice to a friend who wants to move to Ireland (If I were you...).",
        min: 6,
        checks: [["Second conditional (If + past, would/'d/could)", "\\bif [^.]*\\b(had|were|was|could|lived|spoke|won|didn't|knew|earned|worked)\\b[^.]*\\b(would|'d|could|might)\\b"], ["If I were you", "\\bif I were you\\b"], ["Negative (wouldn't / didn't)", "\\b(wouldn't|would not|didn't|weren't)\\b"]],
        avoid: [["No would in the if-clause (if I would have)", "\\bif (I|you|we|they|he|she|it) would\\b"]],
        model: "If I could change three things about my life, I'd speak English fluently, I'd live near the sea, and I'd have more time with my family. If I spoke English better, I could get a job in sales in Cork. If I lived by the sea, I'd go swimming every morning. I wouldn't work so many hours if I didn't need the money. If I were you, I'd save money before you go. And if I were you, I wouldn't sign a lease without seeing the room."
      },
      test: [
        { t: "fill", q: "If they ___ closer, we'd visit them more. (live)", a: ["lived"], tag: "cond2" },
        { t: "fill", q: "She'd be happier if she ___ a better job. (have)", a: ["had"], tag: "cond2" },
        { t: "fill", q: "If I were you, I ___ accept that offer. (negative)", a: [["wouldn't", "would not"]], tag: "cond2" },
        { t: "mc", q: "If I ___ the answer, I'd tell you.", o: ["knew", "know", "would know"], a: 0, tag: "cond2" },
        { t: "mc", q: "What would you do if you ___ a million euro?", o: ["found", "find", "will find"], a: 0, tag: "cond2" },
        { t: "mc", q: "If I had a car, I ___ drive you to the airport.", o: ["could", "can", "will"], a: 0, tag: "cond2" },
        { t: "mc", q: "Which sentence is about an imaginary situation?", o: ["If I lived in Spain, I'd be warmer.", "If I live in Spain next year, I'll be warmer.", "When I live in Spain, I'm warmer."], a: 0, tag: "cond1-vs-2" },
        { t: "mc", q: "I'll help you if I ___ time tomorrow. (real)", o: ["have", "had", "would have"], a: 0, tag: "cond1-vs-2" },
        { t: "mc", q: "\"I'd rather stay\" means:", o: ["I'd prefer to stay.", "I had to stay.", "I stayed rather."], a: 0, tag: "vocab" },
        { t: "fix", q: "If I will be rich, I would buy a boat.", a: ["If I were rich, I would buy a boat.", "If I were rich, I'd buy a boat.", "If I was rich, I would buy a boat."], tag: "cond2" },
        { t: "fix", q: "If I had a garden, I will grow vegetables.", a: ["If I had a garden, I would grow vegetables.", "If I had a garden, I'd grow vegetables."], tag: "cond2" },
        { t: "fix", q: "If I would know, I would tell you.", a: ["If I knew, I would tell you.", "If I knew, I'd tell you."], tag: "cond2" },
        { t: "order", w: ["If", "I", "were", "you,", "I'd", "ask", "for", "a", "raise."], tag: "cond2" },
        { t: "lmc", say: "Honestly, if the rent weren't so high, I'd stay in this apartment forever. The location is perfect.", q: "Why might the speaker leave?", o: ["The rent is too high.", "The location is bad.", "The landlord is rude."], a: 0, tag: "listen" },
        { t: "lmc", say: "If I were you, I wouldn't pay anything until you've seen the room in person. There are a lot of scams.", q: "What's the advice?", o: ["Don't pay before seeing the room.", "Pay quickly to get the room.", "Never rent a room."], a: 0, tag: "listen" },
        { t: "dict", say: "What would you do if you lost your passport?", tag: "listen" }
      ]
    },

    /* ===================== B1.5 THIRD CONDITIONAL, WISH, SHOULD HAVE ===================== */
    {
      title: "Third conditional, wish and should have",
      goal: "Talk about the past that didn't happen, regrets and criticism: \"If I'd known, I would have told you. I wish I'd studied more. You should have called me.\"",
      grammar:
        "<h2>Third conditional: imaginary past</h2>" +
        "<p><b>If + had + participle, would have + participle</b>. The situation is finished and can't be changed.</p>" +
        "<ul><li><i><b>If I'd known</b> about the strike, I <b>would have taken</b> a taxi.</i> (I didn't know, so I didn't take a taxi.)</li>" +
        "<li><i>If we <b>hadn't missed</b> the bus, we <b>wouldn't have been</b> late.</i></li>" +
        "<li>Short forms in speech: <i>I'd've</i> = “aid-âv”, <i>wouldn't have</i> = “wú-dân-âv”.</li></ul>" +
        "<h2>Regrets with wish</h2>" +
        '<div class="table-wrap"><table><tr><th>Wish about...</th><th>Form</th><th>Example</th></tr>' +
        "<tr><td>the present (I'd like it to be different)</td><td>wish + <b>past</b></td><td>I <b>wish</b> I <b>spoke</b> Irish. I wish it <b>wasn't / weren't</b> so cold.</td></tr>" +
        "<tr><td>the past (regret)</td><td>wish + <b>past perfect</b></td><td>I <b>wish</b> I <b>had studied</b> English as a child.</td></tr>" +
        "<tr><td>someone's annoying habit</td><td>wish + <b>would</b></td><td>I <b>wish</b> my housemate <b>would</b> clean the kitchen!</td></tr></table></div>" +
        "<p><b>If only</b> = a stronger wish: <i>If only I'd listened to you!</i></p>" +
        "<h2>should have / shouldn't have</h2><p>Criticism or regret about the past: <b>should have + participle</b>.</p><ul>" +
        "<li><i>You <b>should have called</b> me!</i> (you didn't call — that was a mistake)</li>" +
        "<li><i>I <b>shouldn't have eaten</b> so much.</i> (I ate too much)</li>" +
        "<li>Also <b>could have</b> (possible but didn't happen): <i>You <b>could have</b> asked me for help.</i></li></ul>",
      examples: [
        "If I'd known about the strike, I would have taken a taxi.",
        "If you hadn't helped me, I wouldn't have found the room.",
        "I wish I spoke Irish.",
        "I wish I'd started learning English earlier.",
        "I wish my housemate would wash his dishes.",
        "You should have told me you were sick!"
      ],
      pronunciation: "<b>should have</b> = “shúd-âv” (sounds like “should of”, but always write <b>have</b>). <b>would have</b> = “wúd-âv”, <b>could have</b> = “kúd-âv”. In fast Irish speech: “ya shoulda told me!”.",
      phrases: [
        ["You should have told me!", "Você devia ter me contado!"],
        ["I wish I'd known.", "Queria ter sabido."],
        ["If only...", "Se ao menos..."],
        ["It could have been worse.", "Poderia ter sido pior."],
        ["Never mind, it's done now.", "Deixa pra lá, já foi."]
      ],
      vocab: [
        ["regret", "arrepender-se, arrependimento", "I regret not going."],
        ["wish", "desejar (que fosse diferente)", "I wish I were taller."],
        ["if only", "se ao menos", "If only I'd known!"],
        ["strike", "greve", "There was a bus strike."],
        ["mistake", "erro", "It was a big mistake."],
        ["blame", "culpar", "Don't blame yourself."],
        ["warn", "avisar (de perigo)", "You should have warned me."],
        ["on time", "na hora", "If I'd left earlier, I'd have been on time."],
        ["scam", "golpe", "It was a scam."],
        ["lose out", "sair perdendo", "I lost out on a good room."],
        ["hindsight", "olhando para trás", "With hindsight, I'd do it differently."],
        ["never mind", "deixa pra lá", "Never mind, it's done."],
        ["lesson learned", "lição aprendida", "Lesson learned!"],
        ["could have been worse", "poderia ter sido pior", "It could have been worse."]
      ],
      dialogue: {
        title: "The deposit scam",
        lines: [
          ["Luan", "I'm such an eejit. I paid a deposit for a room online, and it was a scam."],
          ["Ciara", "Ah no! How much?"],
          ["Luan", "Five hundred euro. I wish I'd seen the room first."],
          ["Ciara", "You should have asked me. If you'd shown me the ad, I would have told you it was fake."],
          ["Luan", "I know. If I hadn't been so desperate, I wouldn't have paid."],
          ["Ciara", "Did you report it to the Gardaí?"],
          ["Luan", "Yes, this morning. I wish the bank would do something, but they say it's difficult."],
          ["Ciara", "Well, it could have been worse. Lesson learned, so."]
        ],
        questions: [
          ["How much did Luan lose?", ["€500", "€50", "€5,000"], 0],
          ["What does he wish?", ["That he'd seen the room first", "That he lived in Dublin", "That he had more money"], 0],
          ["What would Ciara have done if he'd shown her the ad?", ["Told him it was fake", "Paid half", "Called the landlord"], 0],
          ["Who did he report it to?", ["The Gardaí", "The school", "The landlord"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "If I had known, I would ___ told you. (have)", a: ["have"], tag: "cond3" },
        { t: "fill", q: "If she ___ studied, she would have passed. (had)", a: [["had", "'d"]], tag: "cond3" },
        { t: "fill", q: "I wish I ___ Irish. (speak — now)", a: ["spoke"], tag: "wish" },
        { t: "fill", q: "You should have ___ me! (call)", a: ["called"], tag: "should-have" },
        { t: "mc", q: "If we ___ the bus, we wouldn't have been late.", o: ["hadn't missed", "didn't miss", "wouldn't miss"], a: 0, tag: "cond3" },
        { t: "mc", q: "I wish I ___ harder at school. (past regret)", o: ["had studied", "studied", "would study"], a: 0, tag: "wish" },
        { t: "mc", q: "I wish my neighbour ___ his music down! (annoying habit)", o: ["would turn", "turned had", "has turned"], a: 0, tag: "wish" },
        { t: "mc", q: "I feel sick. I ___ eaten that kebab.", o: ["shouldn't have", "should have", "wouldn't"], a: 0, tag: "should-have" },
        { t: "mc", q: "\"You could have asked me\" means:", o: ["It was possible to ask me, but you didn't.", "You asked me.", "You can ask me now."], a: 0, tag: "should-have" },
        { t: "fix", q: "If I would have known, I would have come.", a: ["If I had known, I would have come.", "If I'd known, I would have come.", "If I'd known, I'd have come."], tag: "cond3" },
        { t: "fix", q: "You should of told me.", a: ["You should have told me."], tag: "should-have" },
        { t: "fix", q: "I wish I am taller.", a: ["I wish I were taller.", "I wish I was taller."], tag: "wish" },
        { t: "order", w: ["I", "wish", "I'd", "known", "earlier."], tag: "wish" },
        { t: "lmc", say: "If I hadn't gone to that party, I would never have met my wife. Best decision ever!", q: "What happened at the party?", o: ["He met his wife.", "He lost his job.", "Nothing special."], a: 0, tag: "listen" },
        { t: "dict", say: "You should have told me!", a: ["You should've told me!"], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "If I'd known about the strike, I would have taken a taxi.",
          "I wish I'd started learning English earlier.",
          "I wish I spoke Irish.",
          "You should have told me!",
          "I shouldn't have paid before seeing the room.",
          "It could have been worse."
        ],
        task: "Talk for 1–2 minutes about a past decision: what happened, what would have happened if you'd done it differently (third conditional), what you wish, and what you should or shouldn't have done."
      },
      writing: {
        prompt: "Write 7+ sentences about a mistake or a lucky moment in your life. Use the third conditional at least twice, wish (present and past) and should/shouldn't have.",
        min: 7,
        checks: [["Third conditional (If + had + participle, would have)", "\\bif (I|you|we|they|he|she|it)('d| had| hadn't) \\w+[^.]*\\b(would|wouldn't|could|might)( not)? have\\b|\\bif (I|you|we|they|he|she|it)('d| had| hadn't) \\w+[^.]*\\b(I'd|we'd|she'd|he'd|they'd|you'd) have\\b"], ["wish", "\\b(wish|if only)\\b"], ["should / shouldn't / could have", "\\b(should|shouldn't|could|couldn't) have \\w+"]],
        avoid: [["Write \"have\", not \"of\" (should of)", "\\b(should|would|could|shouldn't|wouldn't|couldn't) of\\b"], ["No would in the if-clause (if I would have)", "\\bif (I|you|we|they|he|she|it) would\\b"]],
        model: "Two years ago, I almost didn't apply for the course in Cork. If my friend hadn't sent me the link, I would never have found it. If I'd waited another week, there wouldn't have been any places left. I wish I had started learning English earlier, because I'd be fluent now. I should have practised speaking more when I was younger. I shouldn't have been so shy. Now I wish I spoke as well as my friend, but I'm getting there!"
      },
      test: [
        { t: "fill", q: "If you'd told me, I ___ have helped you. (would)", a: [["would", "could"]], tag: "cond3" },
        { t: "fill", q: "If it hadn't ___, we would have gone to the beach. (rain)", a: ["rained"], tag: "cond3" },
        { t: "fill", q: "I wish I ___ more money right now. (have)", a: ["had"], tag: "wish" },
        { t: "fill", q: "She shouldn't ___ said that. It was rude.", a: ["have"], tag: "should-have" },
        { t: "mc", q: "If I ___ the alarm, I wouldn't have been late.", o: ["had heard", "heard", "would hear"], a: 0, tag: "cond3" },
        { t: "mc", q: "I wish I ___ to the concert last night. It was amazing!", o: ["had gone", "went", "would go"], a: 0, tag: "wish" },
        { t: "mc", q: "I wish it ___ raining. (I'm annoyed)", o: ["would stop", "stopped had", "stops"], a: 0, tag: "wish" },
        { t: "mc", q: "We got lost. We ___ a map.", o: ["should have brought", "should bring", "should brought"], a: 0, tag: "should-have" },
        { t: "mc", q: "\"If I'd known\" = ", o: ["If I had known", "If I would known", "If I did know"], a: 0, tag: "cond3" },
        { t: "fix", q: "If I had saw the sign, I would have stopped.", a: ["If I had seen the sign, I would have stopped.", "If I'd seen the sign, I would have stopped."], tag: "cond3" },
        { t: "fix", q: "If you had called me, I would come.", a: ["If you had called me, I would have come.", "If you'd called me, I would have come.", "If you'd called me, I'd have come."], tag: "cond3" },
        { t: "fix", q: "I wish I didn't eat so much yesterday.", a: ["I wish I hadn't eaten so much yesterday.", "I wish I had not eaten so much yesterday."], tag: "wish" },
        { t: "order", w: ["You", "should", "have", "warned", "me."], tag: "should-have" },
        { t: "lmc", say: "If the bus hadn't been cancelled, I would have made it to the interview on time. I wish I'd taken a taxi.", q: "Did he arrive on time?", o: ["No", "Yes", "He didn't go."], a: 0, tag: "listen" },
        { t: "lmc", say: "You shouldn't have paid in cash. If you'd paid by card, the bank could have helped you.", q: "How did the person pay?", o: ["In cash", "By card", "By bank transfer"], a: 0, tag: "listen" },
        { t: "dict", say: "I wish I'd known.", a: ["I wish I had known."], tag: "listen" }
      ]
    },

    /* ===================== B1.6 PASSIVE ===================== */
    {
      title: "Passive voice: notices and contracts",
      goal: "Understand official language in notices, contracts and the news (\"Rent must be paid by the 1st\", \"The road has been closed\") and use the passive when the action matters more than the person.",
      grammar:
        "<h2>be + past participle</h2>" +
        "<p>Use the passive when <b>who does the action</b> is unknown, obvious or not important. It's very common in notices, rules, contracts and news.</p>" +
        '<div class="table-wrap"><table><tr><th>Tense</th><th>Active</th><th>Passive</th></tr>' +
        "<tr><td>Present Simple</td><td>They clean the rooms daily.</td><td>The rooms <b>are cleaned</b> daily.</td></tr>" +
        "<tr><td>Past Simple</td><td>Someone stole my bike.</td><td>My bike <b>was stolen</b>.</td></tr>" +
        "<tr><td>Present Perfect</td><td>They have closed the road.</td><td>The road <b>has been closed</b>.</td></tr>" +
        "<tr><td>Future / modal</td><td>You must pay the rent by the 1st.</td><td>Rent <b>must be paid</b> by the 1st.</td></tr>" +
        "<tr><td>Present Continuous</td><td>They are repairing the lift.</td><td>The lift <b>is being repaired</b>.</td></tr></table></div>" +
        "<h3>by + agent</h3><p>Only when the person is important: <i>The book was written <b>by</b> Roddy Doyle.</i></p>" +
        "<h3>Typical notices</h3><ul>" +
        "<li><i>Smoking is <b>not permitted</b>. / Pets are <b>not allowed</b>.</i></li>" +
        "<li><i>The deposit <b>will be returned</b> within 30 days.</i></li>" +
        "<li><i>All bins <b>must be left</b> out by 7 a.m.</i></li>" +
        "<li><i>Tenants <b>are required to</b> give 28 days' notice.</i></li></ul>" +
        '<div class="tip">Also learn <b>get</b> + participle (informal passive): <i>I <b>got paid</b> today. He <b>got fired</b>. My phone <b>got stolen</b>.</i> And <b>have something done</b>: <i>I <b>had my hair cut</b>. I need to <b>get my bike fixed</b>.</i></div>',
      examples: [
        "Rent must be paid by the first of the month.",
        "My bike was stolen last night.",
        "The road has been closed because of flooding.",
        "Breakfast is served from 7 to 10.",
        "The deposit will be returned within 30 days.",
        "I'm getting my bike fixed tomorrow."
      ],
      pronunciation: "In passives, <b>was / were / been</b> are weak: “wâz”, “wâr”, “bin”. Stress the participle: <i>It was STOLen. It's been CLOSED.</i>",
      phrases: [
        ["It's not allowed.", "Não é permitido."],
        ["It's included in the rent.", "Está incluído no aluguel."],
        ["I got paid today.", "Recebi hoje."],
        ["My phone got stolen.", "Meu celular foi roubado."],
        ["I need to get it fixed.", "Preciso mandar consertar."]
      ],
      vocab: [
        ["tenancy agreement", "contrato de aluguel", "Read the tenancy agreement."],
        ["notice", "aviso / aviso prévio", "Give 28 days' notice."],
        ["permitted", "permitido", "Smoking is not permitted."],
        ["required", "exigido", "ID is required."],
        ["included", "incluído", "Bills are included."],
        ["return", "devolver", "The deposit will be returned."],
        ["deduct", "descontar", "Damages will be deducted."],
        ["damage", "dano", "Any damage must be reported."],
        ["report", "relatar, informar", "Report it to the landlord."],
        ["RTB", "órgão de aluguéis da Irlanda", "The tenancy is registered with the RTB."],
        ["flooding", "alagamento", "The road was closed due to flooding."],
        ["due to", "devido a", "Delayed due to bad weather."],
        ["serve", "servir", "Breakfast is served at 8."],
        ["get fired", "ser demitido", "He got fired."]
      ],
      dialogue: {
        title: "Reading the lease",
        lines: [
          ["Luan", "Ciara, can you help me with this lease? Some parts are confusing."],
          ["Ciara", "Sure. \"Rent must be paid on or before the first day of each month.\" So, pay early."],
          ["Luan", "And this one? \"Tenants are required to give 28 days' notice.\""],
          ["Ciara", "If you want to leave, you have to tell them four weeks before."],
          ["Luan", "OK. \"The deposit will be returned within 14 days, less any deductions for damage.\""],
          ["Ciara", "If something is broken, the cost is taken from your deposit. Take photos of everything!"],
          ["Luan", "Good idea. And \"The property is registered with the RTB\"?"],
          ["Ciara", "That's good. It means you're protected by law."]
        ],
        questions: [
          ["When must the rent be paid?", ["On or before the 1st", "At the end of the month", "Every week"], 0],
          ["How much notice must tenants give?", ["28 days", "14 days", "One week"], 0],
          ["What is taken from the deposit?", ["The cost of damage", "The last month's rent", "Bills"], 0],
          ["What does Ciara advise?", ["Taking photos of everything", "Not signing", "Paying in cash"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "Breakfast ___ served from 7 to 10.", a: ["is"], tag: "passive" },
        { t: "fill", q: "My bike was ___ last night. (steal)", a: ["stolen"], tag: "passive" },
        { t: "fill", q: "The road has ___ closed.", a: ["been"], tag: "passive" },
        { t: "fill", q: "Rent must ___ paid by the 1st.", a: ["be"], tag: "passive" },
        { t: "mc", q: "The lift ___ repaired at the moment.", o: ["is being", "is been", "has being"], a: 0, tag: "passive" },
        { t: "mc", q: "\"Pets are not permitted\" means:", o: ["You can't have pets.", "Pets need a permit.", "Pets are welcome."], a: 0, tag: "passive" },
        { t: "mc", q: "This bridge ___ in 1850.", o: ["was built", "built", "is built"], a: 0, tag: "passive" },
        { t: "mc", q: "The deposit ___ returned within 30 days.", o: ["will be", "will", "is being will"], a: 0, tag: "passive" },
        { t: "mc", q: "I need to ___ my phone screen fixed.", o: ["get", "make", "do"], a: 0, tag: "passive" },
        { t: "fix", q: "My wallet was stole on the bus.", a: ["My wallet was stolen on the bus."], tag: "passive" },
        { t: "fix", q: "English is speak here.", a: ["English is spoken here."], tag: "passive" },
        { t: "order", w: ["Smoking", "is", "not", "permitted", "inside."], tag: "passive" },
        { t: "order", w: ["The", "flight", "has", "been", "cancelled."], tag: "passive" },
        { t: "lmc", say: "Attention please. The 10:15 train to Dublin has been delayed due to a signal failure. Passengers will be informed of further updates.", q: "Why is the train delayed?", o: ["A signal failure", "Flooding", "A strike"], a: 0, tag: "listen" },
        { t: "dict", say: "My bike was stolen last night.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Rent must be paid by the first of the month.",
          "My bike was stolen last night.",
          "The road has been closed because of flooding.",
          "The deposit will be returned within 30 days.",
          "Smoking is not permitted inside.",
          "I need to get my bike fixed."
        ],
        task: "Explain the rules of your workplace or house in the passive for 1 minute (\"Uniforms must be worn... Breaks are taken...\"). Then tell a short story about something that was stolen, broken or lost."
      },
      writing: {
        prompt: "Write 6+ house rules for a shared house notice board, in formal passive language (must be..., is not permitted, will be...). Then add one sentence about something that happened (was broken / was left / has been...).",
        min: 6,
        checks: [["Modal passive (must / should / will be + participle)", "\\b(must|should|will|can|cannot|can't|won't|must not|mustn't) be \\w+(ed|en|n|t)\\b"], ["Present passive (is / are + participle)", "\\b(is|are) (not )?(\\w+ed|allowed|permitted|included|kept|done|left|taken|put|thrown|cleaned|paid|shared|required)\\b"], ["Past or perfect passive (was / were / has been + participle)", "\\b(was|were|has been|have been) \\w+(ed|en|n|t)\\b"]],
        avoid: [["Wrong participle (was stole, was broke, is speak)", "\\b(was|were|is|are|be|been) (stole|broke|speak|took|wrote|ate|gave|forgot)\\b"]],
        model: "House rules. Rent must be paid on the first of each month. Smoking is not permitted anywhere in the house. Bins must be put out on Monday nights. Dishes should be washed straight after use. The heating is switched off at 11 p.m. Guests are allowed at weekends only. Last week, the kitchen window was broken, so please be careful with the ball!"
      },
      test: [
        { t: "fill", q: "The rooms ___ cleaned every day. (present)", a: ["are"], tag: "passive" },
        { t: "fill", q: "These houses were ___ in the 1900s. (build)", a: ["built"], tag: "passive" },
        { t: "fill", q: "Your order will ___ delivered tomorrow.", a: ["be"], tag: "passive" },
        { t: "fill", q: "The match has been ___ because of the storm. (cancel)", a: [["cancelled", "canceled"]], tag: "passive" },
        { t: "mc", q: "\"ID is required\" means:", o: ["You must show ID.", "ID is optional.", "ID is for sale."], a: 0, tag: "passive" },
        { t: "mc", q: "My car ___ at the moment, so I'm taking the bus.", o: ["is being repaired", "is repairing", "has repair"], a: 0, tag: "passive" },
        { t: "mc", q: "\"Ulysses\" was written ___ James Joyce.", o: ["by", "from", "of"], a: 0, tag: "passive" },
        { t: "mc", q: "He was late every day, so he got ___.", o: ["fired", "fire", "firing"], a: 0, tag: "passive" },
        { t: "mc", q: "I had my hair ___ yesterday.", o: ["cut", "cutting", "to cut"], a: 0, tag: "passive" },
        { t: "fix", q: "The window was broke by the kids.", a: ["The window was broken by the kids."], tag: "passive" },
        { t: "fix", q: "The rent must paid by Friday.", a: ["The rent must be paid by Friday."], tag: "passive" },
        { t: "fix", q: "Dinner is serve at seven.", a: ["Dinner is served at seven."], tag: "passive" },
        { t: "order", w: ["The", "deposit", "will", "be", "returned", "within", "30", "days."], tag: "passive" },
        { t: "lmc", say: "Please note: all bills are included in the rent, except electricity, which is shared equally between tenants.", q: "Which bill is not included?", o: ["Electricity", "Wifi", "Water"], a: 0, tag: "listen" },
        { t: "lmc", say: "A man was arrested yesterday after a shop was robbed on Oliver Plunkett Street. Nobody was injured.", q: "Was anyone hurt?", o: ["No", "Yes, one man", "Yes, the shop owner"], a: 0, tag: "listen" },
        { t: "dict", say: "Smoking is not permitted inside.", a: ["Smoking isn't permitted inside."], tag: "listen" }
      ]
    },

    /* ===================== B1.7 RELATIVE CLAUSES ===================== */
    {
      title: "Relative clauses: who, which, where",
      goal: "Join ideas and define people, things and places precisely: \"The woman who interviewed me is from Kerry. That's the café where I work.\"",
      grammar:
        "<h2>Defining relative clauses</h2>" +
        "<p>They identify <b>which</b> person/thing/place we mean. No commas.</p>" +
        '<div class="table-wrap"><table><tr><th>Pronoun</th><th>For</th><th>Example</th></tr>' +
        "<tr><td><b>who</b> (or that)</td><td>people</td><td>The man <b>who</b> lives upstairs is a nurse.</td></tr>" +
        "<tr><td><b>which</b> (or that)</td><td>things, animals</td><td>The bus <b>which</b> goes to UCC is the 205.</td></tr>" +
        "<tr><td><b>where</b></td><td>places</td><td>That's the pub <b>where</b> we met.</td></tr>" +
        "<tr><td><b>whose</b></td><td>possession</td><td>She's the woman <b>whose</b> dog bit me.</td></tr>" +
        "<tr><td><b>when</b></td><td>time</td><td>I remember the day <b>when</b> I arrived.</td></tr></table></div>" +
        "<h3>Leaving out who / which / that</h3><p>When the pronoun is the <b>object</b> (a new subject follows), you can omit it: <i>The room (<b>that</b>) I saw yesterday was tiny.</i> But not when it's the subject: <i>The man <b>who</b> called you</i> (needed).</p>" +
        "<h3>Don't repeat the pronoun</h3><p><i>The room that I rented <s>it</s> was small.</i> → <i>The room that I rented was small.</i></p>" +
        "<h2>Non-defining relative clauses</h2>" +
        "<p>Extra information, <b>with commas</b>. Use <b>who / which</b> (never <i>that</i>), and you can't omit them:</p><ul>" +
        "<li><i>Cork, <b>which</b> is the second city of Ireland, is famous for its food.</i></li>" +
        "<li><i>My landlord, <b>who</b> is from Kerry, is very kind.</i></li>" +
        "<li><b>which</b> can refer to the whole sentence: <i>The bus was late, <b>which</b> was annoying.</i></li></ul>",
      examples: [
        "The woman who interviewed me is from Kerry.",
        "That's the café where I work.",
        "The bus which goes to UCC is the 205.",
        "The room I saw yesterday was tiny.",
        "My landlord, who is from Kerry, is very kind.",
        "The train was cancelled, which was really annoying."
      ],
      pronunciation: "Defining clauses have no pause: “the-man-who-lives-upstairs”. Non-defining clauses have small pauses (like the commas): “My landlord, | who's from Kerry, | is very kind.”",
      phrases: [
        ["Do you know anyone who...?", "Você conhece alguém que...?"],
        ["That's the place where...", "Esse é o lugar onde..."],
        ["It's a thing which you use to...", "É uma coisa que você usa para..."],
        ["..., which was great.", "..., o que foi ótimo."]
      ],
      vocab: [
        ["who", "que, quem (pessoas)", "The guy who works here."],
        ["which", "que, o qual (coisas)", "The house which I rent."],
        ["where", "onde", "The town where I was born."],
        ["whose", "cujo", "The man whose car was stolen."],
        ["thing", "coisa", "It's a thing which opens tins."],
        ["tin opener", "abridor de lata", "Where's the tin opener?"],
        ["hoover", "aspirador (Irl)", "The hoover is in the press."],
        ["landlord", "proprietário", "My landlord is grand."],
        ["upstairs", "andar de cima", "The guy who lives upstairs."],
        ["housemate", "colega de casa", "My housemate who cooks..."],
        ["annoying", "irritante", "Which was really annoying."],
        ["describe", "descrever", "Can you describe it?"],
        ["paraphrase", "explicar com outras palavras", "If you don't know a word, paraphrase."],
        ["gadget", "aparelho, dispositivo", "A gadget which charges phones."]
      ],
      dialogue: {
        title: "When you don't know the word",
        lines: [
          ["Shop assistant", "Hi, can I help you?"],
          ["Luan", "Yes, I'm looking for a thing which you use to open tins. I don't know the word."],
          ["Shop assistant", "A tin opener! Aisle four, next to the kitchen stuff."],
          ["Luan", "Thanks. And do you sell the bags which go in the hoover?"],
          ["Shop assistant", "Hoover bags? We do. What model is it?"],
          ["Luan", "I'm not sure. It's the one which my landlord bought, a small red one."],
          ["Shop assistant", "Ah, you'd need the model number. Anyone who works in a hardware shop will need it."],
          ["Luan", "OK, I'll take a photo and come back, which is a pain, but fine!"]
        ],
        questions: [
          ["What does Luan want first?", ["A tin opener", "A hoover", "A red bag"], 0],
          ["How does he explain the word?", ["\"a thing which you use to open tins\"", "He shows a photo.", "He says it in Portuguese."], 0],
          ["What does the assistant need?", ["The model number", "The landlord's name", "The receipt"], 0],
          ["What will Luan do?", ["Take a photo and come back", "Buy any bag", "Buy a new hoover"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "The man ___ lives next door is a chef.", a: [["who", "that"]], tag: "relative" },
        { t: "fill", q: "That's the restaurant ___ we had our first date.", a: ["where"], tag: "relative" },
        { t: "fill", q: "The bus ___ goes to the airport leaves every hour.", a: [["which", "that"]], tag: "relative" },
        { t: "fill", q: "She's the woman ___ son plays for Cork.", a: ["whose"], tag: "relative" },
        { t: "mc", q: "Cork, ___ is on the River Lee, is a lovely city.", o: ["which", "that", "where"], a: 0, tag: "relative", ex: "With commas (extra info) → <b>which</b>, never <i>that</i>." },
        { t: "mc", q: "The train was late, ___ meant I missed my class.", o: ["which", "who", "what"], a: 0, tag: "relative" },
        { t: "mc", q: "In which sentence can you leave out the pronoun?", o: ["The film that I watched was great.", "The man who called you is here.", "The bus which stops here is late."], a: 0, tag: "relative" },
        { t: "mc", q: "I remember the day ___ I arrived in Ireland.", o: ["when", "which", "who"], a: 0, tag: "relative" },
        { t: "mc", q: "My boss, ___ is from Galway, is very fair.", o: ["who", "that", "which"], a: 0, tag: "relative" },
        { t: "fix", q: "The room that I rented it was small.", a: ["The room that I rented was small.", "The room I rented was small."], tag: "relative" },
        { t: "fix", q: "The woman which helped me was very kind.", a: ["The woman who helped me was very kind.", "The woman that helped me was very kind."], tag: "relative" },
        { t: "order", w: ["That's", "the", "café", "where", "I", "work."], tag: "relative" },
        { t: "order", w: ["Do", "you", "know", "anyone", "who", "speaks", "Irish?"], tag: "relative" },
        { t: "lmc", say: "The guy who sold me the bike, whose name I've forgotten, said it was only a year old.", q: "What has the speaker forgotten?", o: ["The seller's name", "The bike's age", "The price"], a: 0, tag: "listen" },
        { t: "dict", say: "That's the café where I work.", a: ["That is the café where I work.", "That's the cafe where I work."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "The woman who interviewed me is from Kerry.",
          "That's the café where I work.",
          "I'm looking for a thing which you use to open tins.",
          "The room I saw yesterday was tiny.",
          "My landlord, who is from Kerry, is very kind.",
          "The bus was late, which was annoying."
        ],
        task: "Play the \"describe it\" game for 1–2 minutes: describe 5 objects, people or places without saying their name (\"It's a thing which... / It's a person who... / It's a place where...\")."
      },
      writing: {
        prompt: "Describe your neighbourhood (real or imagined) in Cork in 6+ sentences: people who live there, places where you go, and things which you like or don't like. Use at least one non-defining clause with commas.",
        min: 6,
        checks: [["who (people)", "\\bwho\\b"], ["where (places)", "\\bwhere\\b"], ["which (things or whole sentence)", "\\bwhich\\b"], ["Non-defining clause with comma (, who / , which)", ", (who|which|where) "]],
        avoid: [["Don't use that after a comma (, that)", ", that\\b"], ["Don't use which for people", "\\b(man|woman|person|people|guy|boss|landlord|friend|neighbour|neighbor) which\\b"]],
        model: "I live in Ballintemple, which is a quiet area near the river. My neighbour, who is a retired teacher, always says hello. There's a small shop where I buy bread every morning. The woman who runs it knows everyone's name. The park where I go running is ten minutes away. The only thing which I don't like is the hill, which is a killer on a bike!"
      },
      test: [
        { t: "fill", q: "A nurse is a person ___ looks after patients.", a: [["who", "that"]], tag: "relative" },
        { t: "fill", q: "This is the town ___ I grew up.", a: ["where"], tag: "relative" },
        { t: "fill", q: "The phone ___ I bought last week is broken. (thing)", a: [["which", "that"]], tag: "relative" },
        { t: "fill", q: "That's the guy ___ car was stolen.", a: ["whose"], tag: "relative" },
        { t: "mc", q: "My sister, ___ lives in Dublin, is visiting.", o: ["who", "that", "which"], a: 0, tag: "relative" },
        { t: "mc", q: "I passed the exam, ___ was a big surprise.", o: ["which", "that", "what"], a: 0, tag: "relative" },
        { t: "mc", q: "Which sentence is correct?", o: ["The man who you met is my boss.", "The man which you met is my boss.", "The man who you met him is my boss."], a: 0, tag: "relative" },
        { t: "mc", q: "A hoover is a machine ___ cleans floors.", o: ["which", "who", "where"], a: 0, tag: "relative" },
        { t: "mc", q: "Is \"who\" necessary? \"The woman ___ called you left a message.\"", o: ["Yes, it's the subject.", "No, you can omit it.", "Use where."], a: 0, tag: "relative" },
        { t: "fix", q: "The house where I live in is old.", a: ["The house where I live is old.", "The house I live in is old.", "The house which I live in is old.", "The house that I live in is old."], tag: "relative" },
        { t: "fix", q: "Dublin, that is the capital, is expensive.", a: ["Dublin, which is the capital, is expensive."], tag: "relative" },
        { t: "fix", q: "The people which work here are nice.", a: ["The people who work here are nice.", "The people that work here are nice."], tag: "relative" },
        { t: "order", w: ["The", "film", "we", "saw", "was", "brilliant."], tag: "relative" },
        { t: "lmc", say: "The flat which we saw on Monday was lovely, but the one where we're living now is much cheaper.", q: "Which flat is cheaper?", o: ["The one they live in now", "The one they saw on Monday", "They're the same"], a: 0, tag: "listen" },
        { t: "lmc", say: "My manager, who's normally very calm, shouted at a customer today, which surprised everyone.", q: "What surprised everyone?", o: ["The manager shouting", "A calm customer", "The manager leaving"], a: 0, tag: "listen" },
        { t: "dict", say: "The woman who interviewed me is from Kerry.", tag: "listen" }
      ]
    }
  ]
};

window.COURSE_CONTENT.b1.lessons.push(
    /* ===================== B1.8 LINKING IDEAS ===================== */
    {
      title: "Linking ideas: although, however, so that",
      goal: "Connect ideas like a confident speaker and writer: contrast (although, however, despite), reason and result (because of, so, therefore) and purpose (so that, in order to).",
      grammar:
        "<h2>Contrast</h2>" +
        '<div class="table-wrap"><table><tr><th>Linker</th><th>Grammar</th><th>Example</th></tr>' +
        "<tr><td><b>but</b></td><td>joins two clauses</td><td>It's expensive, <b>but</b> I love it.</td></tr>" +
        "<tr><td><b>although / even though</b></td><td>+ clause (subject + verb)</td><td><b>Although</b> it was raining, we went out.</td></tr>" +
        "<tr><td><b>however</b></td><td>new sentence, then a comma</td><td>The room is small. <b>However</b>, it's cheap.</td></tr>" +
        "<tr><td><b>despite / in spite of</b></td><td>+ noun or -ing</td><td><b>Despite</b> the rain, we went out. <b>Despite being</b> tired, I went.</td></tr>" +
        "<tr><td><b>while / whereas</b></td><td>compare two things</td><td>Cork is relaxed, <b>whereas</b> Dublin is busy.</td></tr></table></div>" +
        "<h2>Reason and result</h2><ul>" +
        "<li><b>because</b> + clause / <b>because of</b> + noun: <i>The bus was late <b>because of</b> the traffic.</i></li>" +
        "<li><b>since / as</b> (= because, at the start): <i><b>As</b> it was late, we took a taxi.</i></li>" +
        "<li><b>so</b> (result): <i>I was tired, <b>so</b> I went to bed.</i></li>" +
        "<li><b>therefore / as a result</b> (formal, new sentence): <i>Sales fell. <b>As a result</b>, three people lost their jobs.</i></li></ul>" +
        "<h2>Purpose</h2><ul>" +
        "<li><b>to / in order to</b> + verb: <i>I came to Cork <b>in order to</b> improve my English.</i></li>" +
        "<li><b>so that</b> + clause (often with can / could / will / would): <i>I save money <b>so that</b> I <b>can</b> travel.</i></li></ul>" +
        "<h2>Adding and ordering</h2><p><b>also, as well (end), too (end), in addition, moreover (formal), what's more</b> · <b>firstly, secondly, finally, on the one hand / on the other hand, in conclusion</b></p>",
      examples: [
        "Although it was raining, we went to the beach.",
        "The room is small. However, it's very cheap.",
        "Despite the traffic, we arrived on time.",
        "I'm saving money so that I can visit my family at Christmas.",
        "Cork is relaxed, whereas Dublin is always busy.",
        "The flight was cancelled. As a result, we stayed another night."
      ],
      pronunciation: "Pause after <b>However,</b> and <b>As a result,</b>. <b>although</b> = “ól-dhou”, <b>though</b> = “dhou”, <b>despite</b> = “dis-páit”. In speech, Irish people often put <b>though</b> at the end: <i>It was a good night, <b>though</b>.</i> (= mas, mesmo assim)",
      phrases: [
        ["On the one hand..., on the other hand...", "Por um lado..., por outro lado..."],
        ["Even so, ...", "Mesmo assim, ..."],
        ["That's why...", "É por isso que..."],
        ["It was good, though.", "Mas foi bom."]
      ],
      vocab: [
        ["although", "embora", "Although it's small, I like it."],
        ["even though", "mesmo que, apesar de que", "Even though I was tired, I went."],
        ["however", "no entanto", "However, it's very far."],
        ["despite", "apesar de", "Despite the rain..."],
        ["whereas", "enquanto (contraste)", "I like tea, whereas she likes coffee."],
        ["because of", "por causa de", "Because of the strike..."],
        ["therefore", "portanto", "Therefore, we must leave."],
        ["as a result", "como resultado", "As a result, it was cancelled."],
        ["in order to", "a fim de", "In order to apply, you need..."],
        ["so that", "para que", "So that I can travel."],
        ["in addition", "além disso", "In addition, bills are included."],
        ["pros and cons", "prós e contras", "The pros and cons of Dublin."],
        ["advantage", "vantagem", "One advantage is the price."],
        ["drawback", "desvantagem", "The main drawback is the commute."]
      ],
      dialogue: {
        title: "Choosing between two rooms",
        lines: [
          ["Ciara", "So, which room are you going to take?"],
          ["Luan", "I'm not sure. The one in the city centre is great. However, it's €900 a month."],
          ["Ciara", "And the one in Bishopstown?"],
          ["Luan", "It's cheaper, whereas the location isn't as good. Although there's a bus, it takes forty minutes."],
          ["Ciara", "On the one hand, you'd save money. On the other hand, you'd lose time."],
          ["Luan", "Exactly. In addition, the Bishopstown house has a garden, so that's a plus."],
          ["Ciara", "Despite the commute, I'd take the cheaper one, so that you can save for travelling."],
          ["Luan", "You're right. I'll call them in order to book a second viewing."]
        ],
        questions: [
          ["What is the drawback of the city centre room?", ["It's expensive.", "It's far.", "It has no garden."], 0],
          ["How long is the bus from Bishopstown?", ["Forty minutes", "Fourteen minutes", "An hour"], 0],
          ["What extra advantage has the Bishopstown house?", ["A garden", "Bills included", "A parking space"], 0],
          ["What will Luan do?", ["Call to book a second viewing", "Take the city room", "Keep looking"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "___ it was cold, we went swimming.", o: ["Although", "Despite", "However"], a: 0, tag: "linkers" },
        { t: "mc", q: "___ the cold, we went swimming.", o: ["Despite", "Although", "Even though"], a: 0, tag: "linkers", ex: "<b>Despite</b> + noun. <b>Although</b> + clause." },
        { t: "mc", q: "The job pays well. ___, the hours are long.", o: ["However", "Although", "Despite"], a: 0, tag: "linkers" },
        { t: "mc", q: "I'm learning English ___ I can work in Ireland.", o: ["so that", "in order to", "despite"], a: 0, tag: "linkers" },
        { t: "mc", q: "The match was cancelled ___ the storm.", o: ["because of", "because", "so"], a: 0, tag: "linkers" },
        { t: "mc", q: "She likes the city, ___ her husband prefers the countryside.", o: ["whereas", "despite", "so that"], a: 0, tag: "linkers" },
        { t: "fill", q: "I came here in ___ to learn English.", a: ["order"], tag: "linkers" },
        { t: "fill", q: "It was raining, ___ we took a taxi. (result)", a: ["so"], tag: "linkers" },
        { t: "fill", q: "Despite ___ tired, she went to work. (be)", a: ["being"], tag: "linkers" },
        { t: "fill", q: "In spite ___ the price, I bought it.", a: ["of"], tag: "linkers" },
        { t: "fix", q: "Despite it was raining, we went out.", a: ["Although it was raining, we went out.", "Despite the rain, we went out.", "Even though it was raining, we went out."], tag: "linkers" },
        { t: "fix", q: "I study hard for pass the exam.", a: ["I study hard to pass the exam.", "I study hard in order to pass the exam.", "I study hard so that I can pass the exam."], tag: "linkers" },
        { t: "order", w: ["On", "the", "other", "hand,", "it's", "very", "expensive."], tag: "linkers" },
        { t: "lmc", say: "Although the hotel was a bit old, the staff were lovely. However, the breakfast was disappointing.", q: "What was disappointing?", o: ["The breakfast", "The staff", "The room"], a: 0, tag: "listen" },
        { t: "dict", say: "Despite the traffic, we arrived on time.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Although it was raining, we went to the beach.",
          "The room is small. However, it's very cheap.",
          "Despite the traffic, we arrived on time.",
          "I'm saving money so that I can travel.",
          "On the one hand it's cheap; on the other hand it's far.",
          "It was a good night, though."
        ],
        task: "Talk for 2 minutes about the pros and cons of living in Cork versus Dublin (or Rio versus Cork). Use at least: although, however, despite, whereas, so that, as a result, on the one hand / on the other hand."
      },
      writing: {
        prompt: "Write a short opinion paragraph (7+ sentences): \"Is it better to live in the city centre or in the suburbs?\" Use contrast, reason/result and purpose linkers, and finish with \"In conclusion,\".",
        min: 7,
        checks: [["although / even though", "\\b(although|even though)\\b"], ["however (followed by comma)", "\\bhowever,"], ["despite / in spite of", "\\b(despite|in spite of)\\b"], ["Purpose (so that / in order to)", "\\b(so that|in order to)\\b"], ["Conclusion (In conclusion / To sum up)", "\\b(in conclusion|to sum up|overall)\\b"]],
        avoid: [["despite + clause (despite it was) is wrong", "\\b(despite|in spite of) (it|I|we|they|he|she|you|there) (was|is|were|are|had|has|have)\\b"], ["Use \"to\", not \"for\" + verb for purpose", "\\bfor (pass|learn|study|save|improve|get|find|work)\\b"]],
        model: "Many people move to the suburbs in order to pay less rent. Although the city centre is more expensive, it has many advantages. You can walk everywhere, so you don't need a car or a bus. However, the city centre can be noisy at night. The suburbs are quieter, whereas the centre is full of life. Despite the long commute, families often prefer the suburbs so that their children can have a garden. In conclusion, I think young people should live in the centre, while families are better off in the suburbs."
      },
      test: [
        { t: "mc", q: "___ he's Irish, he doesn't like rain.", o: ["Even though", "Despite", "However"], a: 0, tag: "linkers" },
        { t: "mc", q: "___ having a cold, she went to work.", o: ["Despite", "Although", "However"], a: 0, tag: "linkers" },
        { t: "mc", q: "The rent is high. ___, it includes all bills.", o: ["However", "Although", "Because"], a: 0, tag: "linkers" },
        { t: "mc", q: "We left early ___ we wouldn't miss the bus.", o: ["so that", "because of", "although"], a: 0, tag: "linkers" },
        { t: "mc", q: "The company lost money. ___, they closed two shops.", o: ["As a result", "Although", "Despite"], a: 0, tag: "linkers" },
        { t: "mc", q: "\"Whereas\" is used to:", o: ["compare two different things", "give a reason", "express purpose"], a: 0, tag: "linkers" },
        { t: "fill", q: "He couldn't come because ___ his job.", a: ["of"], tag: "linkers" },
        { t: "fill", q: "In ___ to open an account, you need ID. (formal purpose)", a: ["order"], tag: "linkers" },
        { t: "fill", q: "___ the rain, the festival was a success. (apesar de)", a: [["Despite", "In spite of"]], tag: "linkers" },
        { t: "fix", q: "Although of the rain, we played.", a: ["Despite the rain, we played.", "In spite of the rain, we played.", "Although it was raining, we played."], tag: "linkers" },
        { t: "fix", q: "However it's small, I like the room.", a: ["Although it's small, I like the room.", "Even though it's small, I like the room.", "Although it is small, I like the room."], tag: "linkers" },
        { t: "fix", q: "I'm saving money so that I travel to Spain.", a: ["I'm saving money so that I can travel to Spain.", "I am saving money so that I can travel to Spain.", "I'm saving money to travel to Spain."], tag: "linkers" },
        { t: "order", w: ["The", "flight", "was", "delayed", "because", "of", "fog."], tag: "linkers" },
        { t: "lmc", say: "The job in Dublin pays more. On the other hand, rent there is almost double, so in the end I'd save less.", q: "Why would she save less in Dublin?", o: ["Rent is almost double.", "The job pays less.", "Transport is expensive."], a: 0, tag: "listen" },
        { t: "lmc", say: "Even though I've lived here for a year, I still get lost in the city centre.", q: "How long has the speaker lived there?", o: ["A year", "A month", "Ten years"], a: 0, tag: "listen" },
        { t: "dict", say: "However, it's very cheap.", a: ["However, it is very cheap."], tag: "listen" }
      ]
    },

    /* ===================== B1.9 REPORTED SPEECH ===================== */
    {
      title: "Reported speech",
      goal: "Tell someone what another person said, asked or told you to do: \"The landlord said he would fix it. She asked me where I was from.\"",
      grammar:
        "<h2>say and tell</h2><ul>" +
        "<li><b>say</b> (something): <i>He <b>said</b> (that) he was tired.</i></li>" +
        "<li><b>tell</b> + person: <i>He <b>told me</b> (that) he was tired.</i> (not “said me”)</li></ul>" +
        "<h2>Tense back-shift</h2><p>When the reporting verb is in the past (said, told), the tense usually moves one step back:</p>" +
        '<div class="table-wrap"><table><tr><th>Direct speech</th><th>Reported speech</th></tr>' +
        "<tr><td>“I <b>am</b> tired.”</td><td>She said she <b>was</b> tired.</td></tr>" +
        "<tr><td>“I <b>work</b> in a bank.”</td><td>He said he <b>worked</b> in a bank.</td></tr>" +
        "<tr><td>“I<b>'m looking</b> for a room.”</td><td>She said she <b>was looking</b> for a room.</td></tr>" +
        "<tr><td>“I <b>lost</b> / I<b>'ve lost</b> my keys.”</td><td>He said he <b>had lost</b> his keys.</td></tr>" +
        "<tr><td>“I<b>'ll</b> fix it.”</td><td>The landlord said he <b>would</b> fix it.</td></tr>" +
        "<tr><td>“I <b>can</b> help.”</td><td>She said she <b>could</b> help.</td></tr></table></div>" +
        "<p>Pronouns and time words also change: <i>I → he/she, my → his/her, today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that</i>.</p>" +
        '<div class="tip">If the information is still true or the reporting verb is in the present, no back-shift is needed: <i>He <b>says</b> he<b>\'s</b> coming. She said Cork <b>is</b> beautiful.</i></div>' +
        "<h2>Reported questions</h2><ul>" +
        "<li>Wh- questions: normal word order, no do/does/did: <i>“Where <b>do you live</b>?” → She asked me where <b>I lived</b>.</i></li>" +
        "<li>Yes/no questions: <b>if / whether</b>: <i>“<b>Are</b> you free?” → He asked <b>if I was</b> free.</i></li></ul>" +
        "<h2>Reported orders and requests</h2><p><b>tell / ask + person + (not) to + verb</b>: <i>“Sit down.” → She <b>told me to</b> sit down. “Please don't smoke.” → He <b>asked us not to</b> smoke.</i></p>",
      examples: [
        "The landlord said he would fix the heating.",
        "She told me she was from Kerry.",
        "He asked me where I lived.",
        "The manager asked if I could work on Saturday.",
        "My doctor told me to rest for a week.",
        "They asked us not to make noise after 11."
      ],
      pronunciation: "In speech, <b>that</b> is usually dropped and weak: “he-sed-hi-wud-fix-it”. <b>told me to</b> = “tóul-mi-tâ”. Irish people often report with <b>says he</b> / <b>says she</b>: <i>“I'm off,” says he.</i>",
      phrases: [
        ["She said that...", "Ela disse que..."],
        ["He told me to...", "Ele me disse para..."],
        ["They asked me if...", "Eles me perguntaram se..."],
        ["Apparently, ...", "Pelo jeito / dizem que..."]
      ],
      vocab: [
        ["say", "dizer", "He said he was busy."],
        ["tell", "dizer a alguém, contar", "She told me the truth."],
        ["ask", "perguntar, pedir", "He asked me to wait."],
        ["whether", "se", "She asked whether I was OK."],
        ["explain", "explicar", "He explained that it was closed."],
        ["mention", "mencionar", "She mentioned that she was leaving."],
        ["promise", "prometer", "He promised he would pay."],
        ["admit", "admitir", "He admitted he had forgotten."],
        ["apparently", "pelo visto", "Apparently, it's closed."],
        ["rumour", "boato", "There's a rumour that..."],
        ["message", "recado", "Can I take a message?"],
        ["the next day", "no dia seguinte", "He said he'd call the next day."],
        ["the day before", "no dia anterior", "She said she'd arrived the day before."],
        ["gossip", "fofoca", "Don't believe the gossip."]
      ],
      dialogue: {
        title: "Passing on a message",
        lines: [
          ["Tom", "Luan, the landlord called while you were out."],
          ["Luan", "Oh, what did he say?"],
          ["Tom", "He said he was sorry about the heating and that a plumber would come the next day."],
          ["Luan", "Finally! Did he say what time?"],
          ["Tom", "He said he didn't know yet, but he told me to tell you to leave the key under the mat."],
          ["Luan", "Grand. Did he ask about the rent?"],
          ["Tom", "Yeah, he asked if we could pay by transfer this month. And he asked whether you were staying after June."],
          ["Luan", "I'll call him back. Thanks, Tom!"]
        ],
        questions: [
          ["What did the landlord say about the plumber?", ["He would come the next day.", "He was coming that night.", "He couldn't come."], 0],
          ["What did he tell Tom to tell Luan?", ["To leave the key under the mat", "To pay in cash", "To call the plumber"], 0],
          ["How did he ask them to pay?", ["By transfer", "In cash", "By cheque"], 0],
          ["What else did he ask?", ["Whether Luan was staying after June", "If Luan had a job", "Where Luan was"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "She ___ me that she was leaving.", o: ["told", "said", "asked"], a: 0, tag: "reported" },
        { t: "mc", q: "He ___ that he was hungry.", o: ["said", "told", "told me said"], a: 0, tag: "reported" },
        { t: "mc", q: "\"I'm tired.\" → She said she ___ tired.", o: ["was", "is being", "had"], a: 0, tag: "reported" },
        { t: "mc", q: "\"I'll call you.\" → He said he ___ call me.", o: ["would", "will be", "can"], a: 0, tag: "reported" },
        { t: "mc", q: "\"Where do you work?\" → She asked me where ___.", o: ["I worked", "did I work", "do I work"], a: 0, tag: "reported" },
        { t: "mc", q: "\"Are you Brazilian?\" → He asked ___ I was Brazilian.", o: ["if", "that", "what"], a: 0, tag: "reported" },
        { t: "fill", q: "\"I lost my phone.\" → He said he had ___ his phone.", a: ["lost"], tag: "reported" },
        { t: "fill", q: "\"Sit down.\" → The doctor told me ___ sit down.", a: ["to"], tag: "reported" },
        { t: "fill", q: "\"Don't be late.\" → My boss told me ___ to be late.", a: ["not"], tag: "reported" },
        { t: "fill", q: "\"I can help.\" → She said she ___ help.", a: ["could"], tag: "reported" },
        { t: "fix", q: "He said me that he was sick.", a: ["He told me that he was sick.", "He told me he was sick.", "He said that he was sick."], tag: "reported" },
        { t: "fix", q: "She asked me where did I live.", a: ["She asked me where I lived."], tag: "reported" },
        { t: "order", w: ["He", "asked", "me", "if", "I", "was", "free."], tag: "reported" },
        { t: "lmc", say: "My manager told me that I'd done a great job and asked if I wanted more hours.", q: "What did the manager ask?", o: ["If he wanted more hours", "If he was leaving", "Why he was late"], a: 0, tag: "listen" },
        { t: "dict", say: "She told me she was from Kerry.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "The landlord said he would fix the heating.",
          "She told me she was from Kerry.",
          "He asked me where I lived.",
          "My doctor told me to rest for a week.",
          "They asked us not to make noise.",
          "Apparently, the shop is closing."
        ],
        task: "Report a real or imagined conversation for 1–2 minutes: a job interview, a call with the landlord or a chat with a doctor. Say what they said, what they asked you and what they told you to do."
      },
      writing: {
        prompt: "Write a message (6+ sentences) to your housemate reporting a phone call you had with the landlord or your boss: what they said, asked and told you to do.",
        min: 6,
        checks: [["said (that) + back-shifted verb", "\\bsaid (that )?(he|she|they|we|I|it)('d| was| were| would| had| could| didn't| couldn't| wouldn't)\\b"], ["told + person", "\\btold (me|us|him|her|them)\\b"], ["Reported question (asked if / whether / where...)", "\\basked (me |us |him |her |them )?(if|whether|where|when|what|why|how)\\b"], ["Reported order (told/asked + person + to / not to)", "\\b(told|asked) (me|us|him|her|them) (not )?to \\w+"]],
        avoid: [["Not \"said me\"", "\\bsaid (me|us|him|her|them)\\b"], ["No question order in reported questions (asked where did / do)", "\\basked (me |us |him |her |them )?(where|when|what|why|how) (did|do|does|are|is)\\b"]],
        model: "Hi Tom! I spoke to the landlord this morning. He said he was very sorry about the leak. He told me that a plumber would come on Thursday. He asked if one of us could be at home in the morning. He also asked whether we had paid the electricity bill. He told us not to use the shower until it's fixed. He said he would call again the next day."
      },
      test: [
        { t: "mc", q: "\"I'm working tonight.\" → He said he ___ that night.", o: ["was working", "is working", "works"], a: 0, tag: "reported" },
        { t: "mc", q: "\"We've finished.\" → They said they ___.", o: ["had finished", "have finish", "finish"], a: 0, tag: "reported" },
        { t: "mc", q: "\"Can you help me?\" → She asked ___ I could help her.", o: ["if", "that", "what"], a: 0, tag: "reported" },
        { t: "mc", q: "\"What time is it?\" → He asked me what time ___.", o: ["it was", "was it", "is it"], a: 0, tag: "reported" },
        { t: "mc", q: "\"Close the door, please.\" → She asked me ___ the door.", o: ["to close", "close", "closing"], a: 0, tag: "reported" },
        { t: "mc", q: "\"I'll see you tomorrow.\" → He said he'd see me ___.", o: ["the next day", "tomorrow before", "yesterday"], a: 0, tag: "reported" },
        { t: "fill", q: "She ___ me she had a new job. (say/tell)", a: ["told"], tag: "reported" },
        { t: "fill", q: "\"I don't like fish.\" → He said he ___ like fish.", a: [["didn't", "did not"]], tag: "reported" },
        { t: "fill", q: "\"Don't touch it!\" → She told us ___ to touch it.", a: ["not"], tag: "reported" },
        { t: "fix", q: "He told that he was busy.", a: ["He said that he was busy.", "He said he was busy.", "He told me that he was busy.", "He told me he was busy."], tag: "reported" },
        { t: "fix", q: "She asked me if I am married.", a: ["She asked me if I was married.", "She asked me whether I was married."], tag: "reported" },
        { t: "fix", q: "The doctor told me rest.", a: ["The doctor told me to rest."], tag: "reported" },
        { t: "order", w: ["She", "asked", "me", "where", "I", "worked."], tag: "reported" },
        { t: "lmc", say: "The receptionist said the doctor was running late and asked if I could come back at four.", q: "What did the receptionist ask?", o: ["If he could come back at four", "If he was sick", "If he had an appointment"], a: 0, tag: "listen" },
        { t: "lmc", say: "Apparently, Sean told the boss he was sick, but someone saw him at the match!", q: "What did Sean tell the boss?", o: ["That he was sick", "That he was at the match", "That he was leaving"], a: 0, tag: "listen" },
        { t: "dict", say: "He asked me where I lived.", tag: "listen" }
      ]
    },

    /* ===================== B1.10 QUESTION TAGS & SUBJECT QUESTIONS ===================== */
    {
      title: "Question tags and subject questions",
      goal: "Check information and keep a conversation going (\"It's cold today, isn't it?\") and ask who did what (\"Who called you?\" vs \"Who did you call?\").",
      grammar:
        "<h2>Question tags</h2><p>A short question at the end of a sentence, to check or invite agreement.</p>" +
        "<ul><li><b>Positive sentence → negative tag</b>: <i>It's cold, <b>isn't it</b>? You work here, <b>don't you</b>? She's left, <b>hasn't she</b>?</i></li>" +
        "<li><b>Negative sentence → positive tag</b>: <i>You aren't Irish, <b>are you</b>? He didn't call, <b>did he</b>? You can't swim, <b>can you</b>?</i></li>" +
        "<li>Use the <b>same auxiliary</b> (be, do, have, can, will...). No auxiliary? Use <b>do / does / did</b>: <i>You live in Cork, <b>don't you</b>? He came, <b>didn't he</b>?</i></li>" +
        "<li>Special: <i>I'm late, <b>aren't I</b>? Let's go, <b>shall we</b>? Open the door, <b>will you</b>?</i></li></ul>" +
        "<p><b>Intonation</b>: falling ↘ = you're sure, you want agreement. Rising ↗ = a real question.</p>" +
        "<h3>Short answers</h3><p><i>You're from Brazil, aren't you? — <b>Yes, I am.</b> / It isn't far, is it? — <b>No, it isn't.</b></i></p>" +
        "<h2>Subject vs object questions</h2>" +
        '<div class="table-wrap"><table><tr><th>Subject question (no do/did)</th><th>Object question (with do/did)</th></tr>' +
        "<tr><td><b>Who called</b> you? — Maria called me.</td><td><b>Who did you call</b>? — I called Maria.</td></tr>" +
        "<tr><td><b>What happened</b>?</td><td><b>What did you do</b>?</td></tr>" +
        "<tr><td><b>Which bus goes</b> to UCC?</td><td><b>Which bus do you take</b>?</td></tr></table></div>" +
        "<p>When <b>who / what / which</b> is the <b>subject</b> (the one who does the action), don't use do/does/did: <i>Who <b>lives</b> here? What <b>makes</b> you happy?</i> (not “Who does live here?”)</p>",
      examples: [
        "It's freezing today, isn't it?",
        "You're from Brazil, aren't you?",
        "You didn't lock the door, did you?",
        "Let's get a coffee, shall we?",
        "Who called you last night?",
        "What happened at work?"
      ],
      pronunciation: "Tags are fast and short: “izn-it”, “dóunt-iu”, “did-i”. Irish speakers often use tags all the time, even with a different meaning: <i>It's grand, isn't it?</i> Practise falling intonation ↘ to sound friendly and sure.",
      phrases: [
        ["Lovely day, isn't it?", "Dia lindo, né?"],
        ["You're new here, aren't you?", "Você é novo aqui, né?"],
        ["What happened?", "O que aconteceu?"],
        ["Who told you that?", "Quem te disse isso?"]
      ],
      vocab: [
        ["question tag", "pergunta de confirmação (né?)", "isn't it? don't you?"],
        ["check", "confirmar", "I'm just checking."],
        ["agree", "concordar", "You agree, don't you?"],
        ["small talk", "conversa leve", "Weather is perfect for small talk."],
        ["freezing", "congelante", "It's freezing, isn't it?"],
        ["miserable", "horrível (tempo)", "Miserable weather, isn't it?"],
        ["happen", "acontecer", "What happened?"],
        ["win", "ganhar", "Who won the match?"],
        ["break", "quebrar", "Who broke the glass?"],
        ["leave", "deixar, ir embora", "Who left the door open?"],
        ["notice", "notar", "You noticed, didn't you?"],
        ["guess", "adivinhar, achar", "I guess so."],
        ["sure", "certo, seguro", "You're sure, aren't you?"],
        ["fella", "cara, rapaz (Irl)", "Who's that fella?"]
      ],
      dialogue: {
        title: "Small talk at the bus stop",
        lines: [
          ["Woman", "Miserable weather, isn't it?"],
          ["Luan", "It is! It hasn't stopped raining all week, has it?"],
          ["Woman", "Not once. You're not from here, are you?"],
          ["Luan", "No, I'm from Brazil. I've been here three months."],
          ["Woman", "Ah, you must miss the sun! The 208 goes to Mahon Point, doesn't it?"],
          ["Luan", "I think so. Which bus do you usually take?"],
          ["Woman", "The 202. But something happened this morning, there was an accident on the road."],
          ["Luan", "Really? Who told you that?"],
          ["Woman", "The driver of the last bus. Ah, here's the 208. Mind yourself, so!"]
        ],
        questions: [
          ["What's the weather like?", ["Rainy", "Sunny", "Snowy"], 0],
          ["How long has Luan been in Ireland?", ["Three months", "Three weeks", "Three years"], 0],
          ["Which bus does the woman usually take?", ["The 202", "The 208", "The 205"], 0],
          ["Who told her about the accident?", ["A bus driver", "Luan", "The radio"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "It's cold today, ___ it?", a: ["isn't"], tag: "q-tags" },
        { t: "fill", q: "You live in Douglas, ___ you?", a: ["don't"], tag: "q-tags" },
        { t: "fill", q: "She didn't come, ___ she?", a: ["did"], tag: "q-tags" },
        { t: "fill", q: "They've finished, ___ they?", a: ["haven't"], tag: "q-tags" },
        { t: "fill", q: "You can't drive, ___ you?", a: ["can"], tag: "q-tags" },
        { t: "mc", q: "I'm late, ___?", o: ["aren't I", "amn't I", "am I"], a: 0, tag: "q-tags" },
        { t: "mc", q: "Let's go to the pub, ___?", o: ["shall we", "don't we", "aren't we"], a: 0, tag: "q-tags" },
        { t: "mc", q: "He works at the hospital, ___?", o: ["doesn't he", "isn't he", "don't he"], a: 0, tag: "q-tags" },
        { t: "mc", q: "Someone called Maria. Question about the caller:", o: ["Who called Maria?", "Who did call Maria?", "Who did Maria call?"], a: 0, tag: "subj-q" },
        { t: "mc", q: "Maria called someone. Question about that person:", o: ["Who did Maria call?", "Who called Maria?", "Who Maria called?"], a: 0, tag: "subj-q" },
        { t: "fix", q: "What did happen last night?", a: ["What happened last night?"], tag: "subj-q" },
        { t: "fix", q: "Who did win the match?", a: ["Who won the match?"], tag: "subj-q" },
        { t: "order", w: ["You're", "from", "Brazil,", "aren't", "you?"], tag: "q-tags" },
        { t: "lmc", say: "You haven't seen my keys, have you? — No, sorry. Who used the car last?", q: "What is the person looking for?", o: ["Keys", "The car", "A phone"], a: 0, tag: "listen" },
        { t: "dict", say: "It's freezing today, isn't it?", a: ["It is freezing today, isn't it?"], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Lovely day, isn't it?",
          "You're new here, aren't you?",
          "You didn't lock the door, did you?",
          "Let's get a coffee, shall we?",
          "Who called you?",
          "What happened at work?"
        ],
        task: "Start small talk with 6 question tags (weather, work, the bus, Cork) with falling intonation. Then ask 4 subject questions about a recent event (Who won? What happened? Who told you? Which team scored?)."
      },
      writing: {
        prompt: "Write a short small-talk dialogue (8 lines) between you and a colleague on Monday morning. Use at least 4 different question tags and 2 subject questions (Who...? What happened?).",
        min: 6,
        checks: [["Negative tag (isn't it / don't you / wasn't it...)", ", (isn't|aren't|wasn't|weren't|don't|doesn't|didn't|haven't|hasn't|won't|can't|shouldn't) (it|you|he|she|they|we|I|there)\\?"], ["Positive tag (is it / did you / have you...)", ", (is|are|was|were|do|does|did|have|has|will|can|shall) (it|you|he|she|they|we|I|there)\\?"], ["Subject question (Who / What + past or -s verb without did)", "\\b(who|what) (happened|called|won|said|told|broke|left|scored|came|made|lives|works|knows)\\b"]],
        avoid: [["No did in subject questions (what did happen / who did win)", "\\b(what|who) did (happen|win|call you|tell you)\\b"]],
        model: "Luan: Morning! Freezing today, isn't it?\nAoife: It is! You were at the match yesterday, weren't you?\nLuan: I was. Who won in the end?\nAoife: Cork, of course! You didn't see the last goal, did you?\nLuan: No, I left early. What happened?\nAoife: A brilliant goal in the last minute. You'll come next time, won't you?\nLuan: Definitely. Let's get a coffee first, shall we?"
      },
      test: [
        { t: "fill", q: "You're coming tonight, ___ you?", a: ["aren't"], tag: "q-tags" },
        { t: "fill", q: "He won't be late, ___ he?", a: ["will"], tag: "q-tags" },
        { t: "fill", q: "We met last year, ___ we?", a: ["didn't"], tag: "q-tags" },
        { t: "fill", q: "It wasn't expensive, ___ it?", a: ["was"], tag: "q-tags" },
        { t: "mc", q: "She has a car, ___?", o: ["doesn't she", "hasn't she does", "isn't she"], a: 0, tag: "q-tags" },
        { t: "mc", q: "There's a pharmacy near here, ___?", o: ["isn't there", "isn't it", "is there"], a: 0, tag: "q-tags" },
        { t: "mc", q: "Pass me the salt, ___?", o: ["will you", "do you", "aren't you"], a: 0, tag: "q-tags" },
        { t: "mc", q: "You don't eat meat, do you? — No, I ___.", o: ["don't", "do", "am not"], a: 0, tag: "q-tags" },
        { t: "mc", q: "Which question asks about the person who did the action?", o: ["Who broke the window?", "Who did you see?", "What did he break?"], a: 0, tag: "subj-q" },
        { t: "mc", q: "___ to the party? (Who + come, past)", o: ["Who came", "Who did come", "Who comed"], a: 0, tag: "subj-q" },
        { t: "fix", q: "Who did tell you that?", a: ["Who told you that?"], tag: "subj-q" },
        { t: "fix", q: "You live here, isn't it?", a: ["You live here, don't you?"], tag: "q-tags" },
        { t: "fix", q: "What does make you happy?", a: ["What makes you happy?"], tag: "subj-q" },
        { t: "order", w: ["Who", "lives", "in", "that", "house?"], tag: "subj-q" },
        { t: "lmc", say: "You haven't been to Blarney Castle yet, have you? You have to kiss the stone!", q: "Has the listener been to Blarney Castle?", o: ["Probably not", "Yes, many times", "Yes, last week"], a: 0, tag: "listen" },
        { t: "lmc", say: "Who left the back door open? The cat got out again! — Not me, I came in the front.", q: "What happened?", o: ["The cat got out.", "Someone broke the door.", "The speaker lost his key."], a: 0, tag: "listen" },
        { t: "dict", say: "You're new here, aren't you?", a: ["You are new here, aren't you?"], tag: "listen" }
      ]
    },

    /* ===================== B1.11 FORMAL EMAILS & INDIRECT QUESTIONS ===================== */
    {
      title: "Formal emails and indirect questions",
      goal: "Write clear, polite emails to schools, employers, landlords and offices, and ask questions politely: \"Could you tell me when the course starts?\"",
      grammar:
        "<h2>Structure of a formal email</h2><ol>" +
        "<li><b>Greeting</b>: <i>Dear Ms Murphy, / Dear Mr Walsh, / Dear Sir or Madam,</i> (unknown name) / <i>Hello Aoife,</i> (semi-formal)</li>" +
        "<li><b>Reason for writing</b>: <i>I am writing to enquire about... / I am writing with regard to... / I am writing to apply for...</i></li>" +
        "<li><b>Details and questions</b> (short paragraphs, indirect questions)</li>" +
        "<li><b>Action</b>: <i>I would be grateful if you could... / Please find attached my CV.</i></li>" +
        "<li><b>Closing line</b>: <i>I look forward to hearing from you.</i></li>" +
        "<li><b>Sign-off</b>: <i>Yours sincerely</i> (known name) · <i>Yours faithfully</i> (Dear Sir or Madam) · <i>Kind regards / Best regards</i> (most common)</li></ol>" +
        "<p>Formal style: <b>no contractions</b> (I am, not I'm), no slang, polite modals (would, could).</p>" +
        "<h2>Indirect questions</h2><p>More polite. After the opening phrase, use <b>statement word order</b> and no do/does/did:</p>" +
        '<div class="table-wrap"><table><tr><th>Direct</th><th>Indirect</th></tr>' +
        "<tr><td>When <b>does the course start</b>?</td><td>Could you tell me when <b>the course starts</b>?</td></tr>" +
        "<tr><td>Where <b>is</b> the office?</td><td>Do you know where <b>the office is</b>?</td></tr>" +
        "<tr><td><b>Is</b> accommodation included?</td><td>I would like to know <b>if / whether</b> accommodation <b>is</b> included.</td></tr>" +
        "<tr><td>How much <b>does it cost</b>?</td><td>I was wondering how much <b>it costs</b>.</td></tr></table></div>" +
        "<p>Openings: <i>Could you tell me... / Do you know... / I'd like to know... / I was wondering... / Would you mind telling me...</i></p>",
      examples: [
        "I am writing to enquire about your evening English courses.",
        "Could you tell me when the next course starts?",
        "I would like to know whether accommodation is included.",
        "Do you know where the immigration office is?",
        "Please find attached my CV.",
        "I look forward to hearing from you."
      ],
      pronunciation: "Indirect questions often end with falling intonation because they are statements: “Could you tell me where the station is? ↘”. <b>enquire</b> = “in-kuái-âr”, <b>sincerely</b> = “sin-sír-li”.",
      phrases: [
        ["I am writing to enquire about...", "Escrevo para obter informações sobre..."],
        ["I would be grateful if you could...", "Eu agradeceria se pudesse..."],
        ["Please find attached...", "Segue em anexo..."],
        ["Please do not hesitate to contact me.", "Fico à disposição."],
        ["I look forward to hearing from you.", "Aguardo seu retorno."]
      ],
      vocab: [
        ["enquire", "pedir informação", "I am writing to enquire about..."],
        ["with regard to", "com relação a", "With regard to your email..."],
        ["apply for", "candidatar-se a", "I would like to apply for the position."],
        ["position / vacancy", "vaga", "the position of receptionist"],
        ["attached", "anexado", "Please find attached my CV."],
        ["grateful", "grato", "I would be grateful if..."],
        ["available", "disponível", "I am available for interview."],
        ["confirm", "confirmar", "Could you confirm the date?"],
        ["appointment", "agendamento, horário", "I would like to book an appointment."],
        ["further information", "mais informações", "For further information..."],
        ["hesitate", "hesitar", "Do not hesitate to contact me."],
        ["sincerely", "atenciosamente", "Yours sincerely"],
        ["regards", "cumprimentos", "Kind regards"],
        ["whether", "se", "I'd like to know whether..."]
      ],
      dialogue: {
        title: "Calling the college office",
        lines: [
          ["Receptionist", "Good morning, Cork College of Commerce. How can I help?"],
          ["Luan", "Good morning. I was wondering if you have evening classes in business English."],
          ["Receptionist", "We do. They start in September."],
          ["Luan", "Could you tell me how much the course costs?"],
          ["Receptionist", "It's €350 for the year. You can pay in two instalments."],
          ["Luan", "Great. Do you know whether there's a level test before the course?"],
          ["Receptionist", "Yes, there's a short online test. Could you send us an email with your details?"],
          ["Luan", "Of course. Would you mind telling me the email address?"],
          ["Receptionist", "It's info at the college website. We'll reply within two days."]
        ],
        questions: [
          ["When do the evening classes start?", ["In September", "In January", "Next week"], 0],
          ["How much is the course?", ["€350 a year", "€350 a month", "€35"], 0],
          ["Is there a level test?", ["Yes, a short online test", "No", "Yes, an oral exam"], 0],
          ["What should Luan do next?", ["Send an email with his details", "Visit the college", "Pay immediately"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "Could you tell me where ___?", o: ["the station is", "is the station", "does the station"], a: 0, tag: "indirect-q" },
        { t: "mc", q: "Do you know what time ___?", o: ["the shop opens", "does the shop open", "opens the shop"], a: 0, tag: "indirect-q" },
        { t: "mc", q: "I'd like to know ___ breakfast is included.", o: ["whether", "that", "what"], a: 0, tag: "indirect-q" },
        { t: "mc", q: "\"Dear Sir or Madam\" ends with:", o: ["Yours faithfully", "Yours sincerely", "Cheers"], a: 0, tag: "email" },
        { t: "mc", q: "Most formal reason for writing:", o: ["I am writing to enquire about...", "Hey, I wanna know...", "Just a quick one..."], a: 0, tag: "email" },
        { t: "fill", q: "Please find ___ my CV.", a: ["attached"], tag: "email" },
        { t: "fill", q: "I look forward to ___ from you. (hear)", a: ["hearing"], tag: "email" },
        { t: "fill", q: "I would be ___ if you could send me more information.", a: ["grateful"], tag: "email" },
        { t: "fill", q: "I was wondering ___ you could help me. (se)", a: [["if", "whether"]], tag: "indirect-q" },
        { t: "fix", q: "Could you tell me how much does it cost?", a: ["Could you tell me how much it costs?"], tag: "indirect-q" },
        { t: "fix", q: "Do you know where is the bank?", a: ["Do you know where the bank is?"], tag: "indirect-q" },
        { t: "order", w: ["Could", "you", "tell", "me", "when", "the", "course", "starts?"], tag: "indirect-q" },
        { t: "order", w: ["I", "look", "forward", "to", "hearing", "from", "you."], tag: "email" },
        { t: "lmc", say: "Hi, I was wondering whether you have any rooms available for the weekend of the jazz festival.", q: "What is the caller asking about?", o: ["Room availability", "Festival tickets", "Restaurant tables"], a: 0, tag: "listen" },
        { t: "dict", say: "Could you tell me when the next course starts?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I was wondering if you have evening classes.",
          "Could you tell me how much the course costs?",
          "Do you know whether there's a level test?",
          "Would you mind telling me the email address?",
          "I'd like to know when the office opens.",
          "I look forward to hearing from you."
        ],
        task: "Phone a language school, a gym or a hotel (role-play, 1–2 minutes). Ask at least 5 indirect questions about prices, times, what's included and how to book."
      },
      writing: {
        prompt: "Write a formal email (8+ sentences) to a language school or employer in Cork. Use a formal greeting, the reason for writing, at least 2 indirect questions, a request (I would be grateful if...), a closing line and a formal sign-off. No contractions.",
        min: 8,
        checks: [["Formal greeting (Dear ...)", "\\bdear (mr|ms|mrs|sir|madam|\\w+)"], ["Reason for writing (I am writing to / with regard to)", "\\bI am writing (to|with regard to|in response to)\\b"], ["Indirect question (Could you tell me / I would like to know / I was wondering + if/whether/wh-)", "\\b(could you tell me|would like to know|was wondering|do you know|would you mind telling me) (if|whether|when|where|what|how|why|which)\\b"], ["Closing (look forward to hearing)", "\\blook forward to hearing\\b"], ["Formal sign-off", "\\b(yours sincerely|yours faithfully|kind regards|best regards)\\b"]],
        avoid: [["No contractions in a formal email (I'm, don't, can't...)", "\\b(I'm|I'd|I've|I'll|don't|can't|won't|isn't|it's|didn't|doesn't|wanna|gonna)\\b"], ["Indirect questions use statement order (tell me how much does / where is the)", "\\b(tell me|know|wondering) (how much|when|where|what time|what) (does|do|did|is|are) \\b"]],
        model: "Dear Ms Murphy,\nI am writing to enquire about your evening Business English course. I am Brazilian and I have lived in Cork for six months. I have an intermediate level of English and I work in a hotel. Could you tell me when the next course starts? I would also like to know whether there is a level test before the course. In addition, I was wondering if it is possible to pay in instalments. I would be grateful if you could send me the timetable. I look forward to hearing from you.\nYours sincerely,\nLuan"
      },
      test: [
        { t: "mc", q: "Do you know if ___?", o: ["the pharmacy is open", "is the pharmacy open", "the pharmacy does open"], a: 0, tag: "indirect-q" },
        { t: "mc", q: "Could you tell me where ___ my PPS number?", o: ["I can get", "can I get", "do I get"], a: 0, tag: "indirect-q" },
        { t: "mc", q: "I was wondering what time ___.", o: ["the meeting finishes", "does the meeting finish", "finishes the meeting"], a: 0, tag: "indirect-q" },
        { t: "mc", q: "You know the person's name. Sign-off:", o: ["Yours sincerely", "Yours faithfully", "Love"], a: 0, tag: "email" },
        { t: "mc", q: "Which is NOT appropriate in a formal email?", o: ["Hey! What's the craic?", "I would be grateful if...", "Please find attached..."], a: 0, tag: "email" },
        { t: "fill", q: "I am writing to ___ for the position of receptionist.", a: ["apply"], tag: "email" },
        { t: "fill", q: "Please do not ___ to contact me. (hesitar)", a: ["hesitate"], tag: "email" },
        { t: "fill", q: "Would you mind ___ me your address? (tell)", a: ["telling"], tag: "indirect-q" },
        { t: "fill", q: "I'd like to know ___ the price includes tax. (se)", a: [["whether", "if"]], tag: "indirect-q" },
        { t: "fix", q: "Can you tell me what time does the bus leave?", a: ["Can you tell me what time the bus leaves?", "Could you tell me what time the bus leaves?"], tag: "indirect-q" },
        { t: "fix", q: "I would like to know is breakfast included.", a: ["I would like to know if breakfast is included.", "I would like to know whether breakfast is included."], tag: "indirect-q" },
        { t: "fix", q: "I look forward to hear from you.", a: ["I look forward to hearing from you."], tag: "email" },
        { t: "order", w: ["Do", "you", "know", "where", "the", "office", "is?"], tag: "indirect-q" },
        { t: "lmc", say: "Thank you for your application. Could you let us know when you are available for an interview next week?", q: "What does the company want to know?", o: ["When he's available for an interview", "His salary expectations", "Where he lives"], a: 0, tag: "listen" },
        { t: "lmc", say: "Good afternoon. I'd like to know whether I need an appointment to register, or if I can just walk in.", q: "What does the caller want to know?", o: ["If an appointment is needed", "Where the office is", "How much it costs"], a: 0, tag: "listen" },
        { t: "dict", say: "I would be grateful if you could help me.", tag: "listen" }
      ]
    },

    /* ===================== B1.12 MODALS OF DEDUCTION ===================== */
    {
      title: "Modals of deduction: must, might, can't",
      goal: "Make logical guesses about the present and the past: \"He must be tired. She can't be at home. They might have missed the bus.\"",
      grammar:
        "<h2>Present deduction: modal + verb</h2>" +
        '<div class="table-wrap"><table><tr><th>How sure?</th><th>Modal</th><th>Example</th></tr>' +
        "<tr><td>~100% yes</td><td><b>must</b></td><td>He's been working for 12 hours. He <b>must be</b> exhausted.</td></tr>" +
        "<tr><td>~50%</td><td><b>might / may / could</b></td><td>She's not answering. She <b>might be</b> driving.</td></tr>" +
        "<tr><td>~100% no</td><td><b>can't</b></td><td>That <b>can't be</b> Tom. He's in Spain.</td></tr></table></div>" +
        '<div class="tip">For negative deduction use <b>can\'t</b>, not “mustn\'t”: <i>It <b>can\'t</b> be true!</i> (mustn\'t = prohibition). For actions in progress: <b>must be + -ing</b>: <i>They <b>must be sleeping</b>.</i></div>' +
        "<h2>Past deduction: modal + have + participle</h2>" +
        '<div class="table-wrap"><table><tr><th>Modal</th><th>Example</th></tr>' +
        "<tr><td><b>must have</b> + participle</td><td>The ground is wet. It <b>must have rained</b>.</td></tr>" +
        "<tr><td><b>might / may / could have</b> + participle</td><td>He's late. He <b>might have missed</b> the bus.</td></tr>" +
        "<tr><td><b>can't / couldn't have</b> + participle</td><td>She <b>can't have seen</b> me. She didn't say hello.</td></tr></table></div>" +
        "<p>Compare with B1.5: <b>should have</b> = criticism (it was a mistake); <b>must have</b> = logical conclusion.</p>",
      examples: [
        "You've been working all day. You must be exhausted.",
        "She's not answering. She might be driving.",
        "That can't be Tom. He's in Spain this week.",
        "The streets are wet. It must have rained last night.",
        "He's late. He might have missed the bus.",
        "I can't have lost my keys. I had them a minute ago!"
      ],
      pronunciation: "<b>must have</b> = “mâs-tâv”, <b>might have</b> = “mai-tâv”, <b>can't have</b> = “kánt-âv” (Irish: “kónt”). Stress the main verb: <i>It must have RAINED.</i>",
      phrases: [
        ["You must be joking!", "Você só pode estar brincando!"],
        ["That can't be right.", "Isso não pode estar certo."],
        ["He might have forgotten.", "Ele pode ter esquecido."],
        ["It must have been awful.", "Deve ter sido horrível."]
      ],
      vocab: [
        ["deduce", "deduzir", "What can you deduce?"],
        ["evidence", "evidência", "There's no evidence."],
        ["guess", "palpite, adivinhar", "It's just a guess."],
        ["certain", "certo", "I'm certain he's at home."],
        ["probably", "provavelmente", "She's probably busy."],
        ["exhausted", "exausto", "You must be exhausted."],
        ["mistake", "erro", "There must be a mistake."],
        ["joke", "brincar, piada", "You must be joking!"],
        ["drop", "deixar cair", "I must have dropped it."],
        ["lights on", "luzes acesas", "The lights are on, so they must be in."],
        ["be in / be out", "estar em casa / fora", "He can't be in. His car's gone."],
        ["delayed", "atrasado", "The flight might be delayed."],
        ["ring", "ligar (Irl/UK)", "She must have rung while I was out."],
        ["mixed up", "confundido", "They must have mixed up the orders."]
      ],
      dialogue: {
        title: "Where's my wallet?",
        lines: [
          ["Luan", "I can't find my wallet anywhere. I must have dropped it."],
          ["Tom", "When did you last have it?"],
          ["Luan", "At the café. I paid for a coffee, so it can't have been stolen on the bus."],
          ["Tom", "Then you might have left it on the table."],
          ["Luan", "Maybe. Or it could have fallen out of my pocket when I took my jacket off."],
          ["Tom", "Ring the café. Someone must have seen it."],
          ["Luan", "Good idea... They have it! A woman handed it in. She must be very honest."],
          ["Tom", "Fair play to her. You must be relieved!"]
        ],
        questions: [
          ["Where did Luan last have his wallet?", ["At the café", "On the bus", "At home"], 0],
          ["Why can't it have been stolen on the bus?", ["He used it at the café after the bus.", "He didn't take the bus.", "The bus was empty."], 0],
          ["What does Tom suggest?", ["Ringing the café", "Calling the Gardaí", "Cancelling the cards"], 0],
          ["Who handed in the wallet?", ["A woman", "The barista", "A Garda"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "He's been running for an hour. He ___ be tired.", o: ["must", "can't", "might not"], a: 0, tag: "deduction" },
        { t: "mc", q: "That ___ be Maria. She's in Brazil.", o: ["can't", "must", "mustn't"], a: 0, tag: "deduction", ex: "Negative deduction = <b>can't</b>, not mustn't." },
        { t: "mc", q: "I'm not sure where she is. She ___ be at the gym.", o: ["might", "must", "can't"], a: 0, tag: "deduction" },
        { t: "mc", q: "The grass is wet. It ___ rained.", o: ["must have", "must", "can't have"], a: 0, tag: "deduction" },
        { t: "mc", q: "She didn't say hello. She ___ seen me.", o: ["can't have", "must have", "should have"], a: 0, tag: "deduction" },
        { t: "mc", q: "The lights are off. They ___ be sleeping.", o: ["must", "can't", "mustn't"], a: 0, tag: "deduction" },
        { t: "fill", q: "He's not here. He might have ___ the bus. (miss)", a: ["missed"], tag: "deduction" },
        { t: "fill", q: "You must ___ joking!", a: ["be"], tag: "deduction" },
        { t: "fill", q: "I can't find my phone. I must ___ left it at work.", a: ["have"], tag: "deduction" },
        { t: "fill", q: "That ___ be right. 2 + 2 isn't 5! (negative)", a: [["can't", "cannot"]], tag: "deduction" },
        { t: "fix", q: "She mustn't be at home. Her car isn't there.", a: ["She can't be at home. Her car isn't there.", "She can't be at home; her car isn't there."], tag: "deduction" },
        { t: "fix", q: "They must have went home.", a: ["They must have gone home."], tag: "deduction" },
        { t: "order", w: ["It", "must", "have", "been", "awful."], tag: "deduction" },
        { t: "lmc", say: "There's no answer at the door, but the TV is on. They must be in the garden.", q: "Where does the speaker think they are?", o: ["In the garden", "Out shopping", "Asleep"], a: 0, tag: "listen" },
        { t: "dict", say: "He might have missed the bus.", a: ["He might've missed the bus."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "You must be exhausted.",
          "She might be driving.",
          "That can't be Tom.",
          "It must have rained last night.",
          "He might have missed the bus.",
          "I must have dropped my wallet."
        ],
        task: "Look around you (or imagine a street in Cork) and make 6 deductions about people and things: what they must / might / can't be doing, and what must / might / can't have happened."
      },
      writing: {
        prompt: "Mystery! You come home and the door is open, there's a cup of warm tea on the table and the cat is gone. Write 6+ sentences with your deductions about what must / might / can't have happened.",
        min: 6,
        checks: [["must have + participle", "\\bmust have \\w+"], ["might / may / could have + participle", "\\b(might|may|could) have \\w+"], ["can't / couldn't have + participle", "\\b(can't|couldn't|cannot) have \\w+"], ["Present deduction (must be / might be / can't be)", "\\b(must|might|may|could|can't) be\\b"]],
        avoid: [["Use can't, not mustn't, for negative deduction", "\\bmustn't (be|have)\\b"], ["Use the participle (must have went / might have took)", "\\bhave (went|took|ate|saw|wrote|came|did|broke|forgot|gave|ran)\\b"]],
        model: "Someone must have been here a few minutes ago, because the tea is still warm. It can't have been a burglar, because nothing is missing. It might have been my housemate, but he's supposed to be in Dublin. He could have come back early. The cat must have run out when the door was open. It can't be far away. It might be hiding in the neighbour's garden."
      },
      test: [
        { t: "mc", q: "You've had no sleep for two days. You ___ be tired.", o: ["must", "can't", "might not"], a: 0, tag: "deduction" },
        { t: "mc", q: "This ___ be the right house. The number is wrong.", o: ["can't", "must", "mustn't"], a: 0, tag: "deduction" },
        { t: "mc", q: "She's not at her desk. She ___ be in a meeting. (not sure)", o: ["might", "must", "can't"], a: 0, tag: "deduction" },
        { t: "mc", q: "He failed the exam. He ___ studied enough.", o: ["can't have", "must have", "should"], a: 0, tag: "deduction" },
        { t: "mc", q: "The road is blocked. There ___ been an accident.", o: ["must have", "can't have", "must"], a: 0, tag: "deduction" },
        { t: "mc", q: "\"must have\" (logic) vs \"should have\":", o: ["should have = it was a mistake", "they mean the same", "should have = 100% sure"], a: 0, tag: "deduction" },
        { t: "fill", q: "The flight might ___ delayed. Check the screen.", a: ["be"], tag: "deduction" },
        { t: "fill", q: "She must have ___ the message. She replied. (read)", a: ["read"], tag: "deduction" },
        { t: "fill", q: "They can't have ___ far. Their coffee is still hot. (go)", a: ["gone"], tag: "deduction" },
        { t: "fix", q: "He must to be at work.", a: ["He must be at work."], tag: "deduction" },
        { t: "fix", q: "It mustn't be true!", a: ["It can't be true!", "It cannot be true!"], tag: "deduction" },
        { t: "fix", q: "You might have forget your keys at work.", a: ["You might have forgotten your keys at work."], tag: "deduction" },
        { t: "order", w: ["They", "must", "have", "mixed", "up", "the", "orders."], tag: "deduction" },
        { t: "lmc", say: "Tom said he'd be here at six, and it's seven now. He might have got stuck in traffic, or he could have forgotten.", q: "Is the speaker sure why Tom is late?", o: ["No", "Yes, traffic", "Yes, he forgot"], a: 0, tag: "listen" },
        { t: "lmc", say: "That can't be the bill. We only had two coffees and it says sixty euro! There must be a mistake.", q: "What does the speaker think?", o: ["There's a mistake on the bill.", "Coffee is expensive.", "They had lunch too."], a: 0, tag: "listen" },
        { t: "dict", say: "You must be joking!", tag: "listen" }
      ]
    },

    /* ===================== B1.13 SO / SUCH, -ED / -ING, ZERO CONDITIONAL ===================== */
    {
      title: "so / such, -ed / -ing adjectives, zero conditional",
      goal: "Express feelings and reactions precisely (bored vs boring, so tired that..., such a long day) and state general truths with the zero conditional.",
      grammar:
        "<h2>-ed and -ing adjectives</h2>" +
        "<ul><li><b>-ed</b> = how a person <b>feels</b>: <i>I'm <b>bored</b>. She was <b>interested</b>. We were <b>exhausted</b>.</i></li>" +
        "<li><b>-ing</b> = the thing/person that <b>causes</b> the feeling: <i>The film was <b>boring</b>. The news is <b>interesting</b>. It was an <b>exhausting</b> shift.</i></li>" +
        "<li>Common pairs: bored/boring, tired/tiring, interested/interesting, excited/exciting, surprised/surprising, confused/confusing, embarrassed/embarrassing, worried/worrying, annoyed/annoying, disappointed/disappointing, relaxed/relaxing, amazed/amazing, frightened/frightening.</li></ul>" +
        '<div class="tip"><i>I\'m boring</i> = I am a boring person! <i>I\'m bored</i> = I feel bored.</div>' +
        "<h2>so and such</h2>" +
        '<div class="table-wrap"><table><tr><th>Form</th><th>Example</th></tr>' +
        "<tr><td><b>so</b> + adjective / adverb</td><td>It's <b>so cold</b>! He speaks <b>so fast</b>.</td></tr>" +
        "<tr><td><b>such (a/an)</b> + (adjective) + noun</td><td>It was <b>such a long day</b>. They're <b>such nice people</b>.</td></tr>" +
        "<tr><td><b>so / such ... that</b> (result)</td><td>I was <b>so tired that</b> I fell asleep on the bus. It was <b>such a good film that</b> I saw it twice.</td></tr>" +
        "<tr><td><b>so much / so many</b> + noun</td><td>There were <b>so many people</b>! I have <b>so much work</b>.</td></tr></table></div>" +
        "<h2>Zero conditional: general truths</h2>" +
        "<p><b>If / When + present, present</b>. For facts, rules and things that always happen:</p><ul>" +
        "<li><i>If you <b>heat</b> water to 100°C, it <b>boils</b>.</i></li>" +
        "<li><i>If it <b>rains</b> in Cork, nobody <b>cares</b>. It's normal!</i></li>" +
        "<li><i>When I <b>drink</b> coffee at night, I <b>can't</b> sleep.</i></li>" +
        "<li>With an imperative (instructions): <i>If you <b>feel</b> sick, <b>call</b> the GP.</i></li></ul>" +
        "<p>Zero = always true. First = one specific future situation: <i>If it rains <b>tomorrow</b>, I'll stay in.</i></p>",
      examples: [
        "I was so bored in that meeting.",
        "The meeting was so boring.",
        "It was such a long day that I went straight to bed.",
        "There were so many people at the festival!",
        "If you heat ice, it melts.",
        "When I don't sleep well, I'm in a bad mood all day."
      ],
      pronunciation: "Stress <b>so</b> and <b>such</b> for emphasis: “It was SO good!”, “SUCH a nice day!”. -ed endings: bored /d/, tired /d/, relaxed /t/, interested /id/, excited /id/, disappointed /id/.",
      phrases: [
        ["I'm so tired.", "Estou tão cansado."],
        ["It was such a good night!", "Foi uma noite tão boa!"],
        ["That's so annoying.", "Que irritante."],
        ["I'm really excited about it.", "Estou muito animado com isso."]
      ],
      vocab: [
        ["bored / boring", "entediado / chato", "The film was boring."],
        ["tired / tiring", "cansado / cansativo", "It's a tiring job."],
        ["excited / exciting", "animado / emocionante", "I'm excited about the trip."],
        ["confused / confusing", "confuso / confuso (que confunde)", "The bus map is confusing."],
        ["embarrassed / embarrassing", "envergonhado / constrangedor", "That was so embarrassing!"],
        ["worried / worrying", "preocupado / preocupante", "I'm worried about money."],
        ["disappointed / disappointing", "decepcionado / decepcionante", "The result was disappointing."],
        ["relaxed / relaxing", "relaxado / relaxante", "A relaxing weekend."],
        ["surprised / surprising", "surpreso / surpreendente", "I was surprised."],
        ["annoyed / annoying", "irritado / irritante", "He's so annoying."],
        ["amazed / amazing", "impressionado / incrível", "The view was amazing."],
        ["frightened / frightening", "assustado / assustador", "It was frightening."],
        ["boil", "ferver", "Water boils at 100°C."],
        ["melt", "derreter", "Ice melts in the sun."]
      ],
      dialogue: {
        title: "Monday morning",
        lines: [
          ["Aoife", "How was the weekend? You look exhausted."],
          ["Luan", "I am! I went to the Jazz Festival. It was such an amazing atmosphere."],
          ["Aoife", "Deadly! Was it very busy?"],
          ["Luan", "There were so many people that we couldn't get into some pubs. A bit annoying."],
          ["Aoife", "That always happens. If you don't arrive early, you don't get in."],
          ["Luan", "Lesson learned! And on Sunday I went to a talk about Irish history. Honestly, it was so boring."],
          ["Aoife", "Ha! Were you bored?"],
          ["Luan", "So bored that I nearly fell asleep. That was embarrassing, the speaker saw me!"]
        ],
        questions: [
          ["How was the atmosphere at the festival?", ["Amazing", "Boring", "Frightening"], 0],
          ["Why couldn't they get into some pubs?", ["There were so many people.", "They were closed.", "They had no tickets."], 0],
          ["What always happens according to Aoife?", ["If you don't arrive early, you don't get in.", "It always rains.", "Pubs close early."], 0],
          ["Why was it embarrassing?", ["The speaker saw him nearly asleep.", "He fell over.", "He forgot his ticket."], 0]
        ]
      },
      practice: [
        { t: "mc", q: "The film was really ___. I almost fell asleep.", o: ["boring", "bored", "bore"], a: 0, tag: "ed-ing" },
        { t: "mc", q: "I'm ___ about my trip to Galway!", o: ["excited", "exciting", "excite"], a: 0, tag: "ed-ing" },
        { t: "mc", q: "The new bus routes are very ___.", o: ["confusing", "confused", "confuse"], a: 0, tag: "ed-ing" },
        { t: "mc", q: "It was ___ a nice day that we went to the beach.", o: ["such", "so", "very"], a: 0, tag: "so-such" },
        { t: "mc", q: "The coffee was ___ hot that I couldn't drink it.", o: ["so", "such", "such a"], a: 0, tag: "so-such" },
        { t: "mc", q: "There were ___ people at the match!", o: ["so many", "so much", "such"], a: 0, tag: "so-such" },
        { t: "mc", q: "If you ___ water to 100°C, it boils.", o: ["heat", "will heat", "heated"], a: 0, tag: "cond0" },
        { t: "fill", q: "I was ___ (embarrass) when I called my teacher \"Mum\".", a: ["embarrassed"], tag: "ed-ing" },
        { t: "fill", q: "Working 12 hours is very ___. (tire)", a: ["tiring"], tag: "ed-ing" },
        { t: "fill", q: "They're ___ nice people. (such/so)", a: ["such"], tag: "so-such" },
        { t: "fill", q: "When I drink coffee at night, I ___ sleep. (can't)", a: [["can't", "cannot"]], tag: "cond0" },
        { t: "fix", q: "I'm very interesting in Irish history.", a: ["I'm very interested in Irish history.", "I am very interested in Irish history."], tag: "ed-ing" },
        { t: "fix", q: "It was so a good party.", a: ["It was such a good party.", "The party was so good."], tag: "so-such" },
        { t: "lmc", say: "The tour was a bit disappointing, but the guide was so funny that we didn't mind.", q: "What was good about the tour?", o: ["The funny guide", "The places", "The price"], a: 0, tag: "listen" },
        { t: "dict", say: "It was such a long day.", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I was so bored in that meeting.",
          "The meeting was so boring.",
          "It was such a long day that I went straight to bed.",
          "There were so many people at the festival!",
          "If you don't arrive early, you don't get in.",
          "That was so embarrassing!"
        ],
        task: "Talk for 1–2 minutes about the best and the worst experience you've had recently. Describe your feelings (-ed) and the things (-ing), and use so... that / such a... that. Finish with 2 general truths about life in Ireland (If you..., you...)."
      },
      writing: {
        prompt: "Write a review (7+ sentences) of a place, event or film. Use at least 3 -ed/-ing pairs correctly, so... that or such... that, and one zero conditional tip for readers.",
        min: 7,
        checks: [["-ed feeling adjective", "\\b(bored|tired|interested|excited|surprised|confused|embarrassed|worried|annoyed|disappointed|relaxed|amazed|frightened|exhausted)\\b"], ["-ing adjective", "\\b(boring|tiring|interesting|exciting|surprising|confusing|embarrassing|worrying|annoying|disappointing|relaxing|amazing|frightening|exhausting)\\b"], ["so ... that / such ... that", "\\b(so \\w+|such (a |an )?\\w+( \\w+)?) that\\b"], ["Zero conditional (If/When + present, present/imperative)", "\\b(if|when) you \\w+[^.]*,\\s*(you|it|they|book|go|bring|try|take|don't|ask)\\b"]],
        avoid: [["Wrong adjective for feelings (I'm/I was boring, interesting in)", "\\b(I'm|I am|I was|we were|I felt) (boring|tiring|interesting|exciting|confusing)\\b|\\binteresting in\\b"], ["Not \"so a\" (use such a)", "\\bso a\\b"]],
        model: "Last weekend I visited the English Market in Cork. It was such an amazing place that I stayed for three hours. The food was so good! I was surprised by the prices, which were not too high. The fish stalls were really interesting, and the staff were so friendly that I felt relaxed. The only annoying thing was the crowd at lunchtime. If you go on a Saturday, you have to be patient. If you want to avoid the queues, go early in the morning."
      },
      test: [
        { t: "mc", q: "I was ___ when I saw the price. It was so cheap!", o: ["surprised", "surprising", "surprise"], a: 0, tag: "ed-ing" },
        { t: "mc", q: "The news about the strike is ___.", o: ["worrying", "worried", "worry"], a: 0, tag: "ed-ing" },
        { t: "mc", q: "We had ___ fun that we didn't want to leave.", o: ["so much", "such", "so many"], a: 0, tag: "so-such" },
        { t: "mc", q: "She's ___ good cook!", o: ["such a", "so", "so a"], a: 0, tag: "so-such" },
        { t: "mc", q: "If you press this button, the machine ___.", o: ["stops", "will stopped", "stopped"], a: 0, tag: "cond0" },
        { t: "mc", q: "Zero or first? \"If it rains tomorrow, I'll stay home.\"", o: ["First (specific future)", "Zero (always true)", "Second"], a: 0, tag: "cond0" },
        { t: "fill", q: "I'm so ___ of this rain! (tire)", a: ["tired"], tag: "ed-ing" },
        { t: "fill", q: "The ending of the film was ___. (disappoint)", a: ["disappointing"], tag: "ed-ing" },
        { t: "fill", q: "It was ___ a cold night that the river froze.", a: ["such"], tag: "so-such" },
        { t: "fill", q: "If you mix blue and yellow, you ___ green. (get)", a: ["get"], tag: "cond0" },
        { t: "fix", q: "I'm boring. Let's do something.", a: ["I'm bored. Let's do something.", "I am bored. Let's do something."], tag: "ed-ing" },
        { t: "fix", q: "It was such hot that we stayed inside.", a: ["It was so hot that we stayed inside."], tag: "so-such" },
        { t: "fix", q: "If you will heat ice, it melts.", a: ["If you heat ice, it melts."], tag: "cond0" },
        { t: "lmc", say: "Honestly, the hike was exhausting, but the view from the top was so amazing that I'd do it again tomorrow.", q: "How does the speaker feel about the hike?", o: ["It was tiring but worth it.", "It was boring.", "He'll never do it again."], a: 0, tag: "listen" },
        { t: "lmc", say: "When the buses are on strike, everybody cycles, so the city is actually quieter.", q: "What happens when buses are on strike?", o: ["People cycle and it's quieter.", "Traffic is terrible.", "Schools close."], a: 0, tag: "listen" },
        { t: "dict", say: "I was so tired that I fell asleep on the bus.", tag: "listen" }
      ]
    },

    /* ===================== B1.14 FINAL REVIEW ===================== */
    {
      title: "Final review and free conversation",
      goal: "Bring everything together: talk about your past, present and future, deal with real situations in Cork, and show you are an independent B1 user of English.",
      grammar:
        "<h2>Your B1 toolkit</h2>" +
        '<div class="table-wrap"><table><tr><th>I want to...</th><th>Structure</th><th>Example</th></tr>' +
        "<tr><td>talk about my life up to now</td><td>Present Perfect (+ continuous), for/since</td><td>I've been living in Cork since January.</td></tr>" +
        "<tr><td>tell a story</td><td>Past Simple, Past Continuous, Past Perfect</td><td>I was waiting for the bus when I realised I'd left my wallet.</td></tr>" +
        "<tr><td>talk about past habits</td><td>used to</td><td>I used to ride a motorcycle.</td></tr>" +
        "<tr><td>make plans and predictions</td><td>going to, will, might, Present Continuous</td><td>I'm meeting Aoife tonight. It might rain.</td></tr>" +
        "<tr><td>talk about conditions</td><td>zero, first, second, third conditionals</td><td>If I'd known, I would have come.</td></tr>" +
        "<tr><td>give advice, rules, obligation</td><td>should, have to, must, mustn't</td><td>You should talk to the landlord.</td></tr>" +
        "<tr><td>guess / deduce</td><td>must, might, can't (+ have)</td><td>He must have missed the bus.</td></tr>" +
        "<tr><td>report what people said</td><td>reported speech</td><td>She told me to call back.</td></tr>" +
        "<tr><td>be polite and formal</td><td>indirect questions, would, could</td><td>Could you tell me where the office is?</td></tr>" +
        "<tr><td>connect ideas</td><td>although, however, despite, so that, which</td><td>Although it's small, the room, which is near the river, is perfect.</td></tr></table></div>" +
        "<h2>Conversation strategies</h2><ul>" +
        "<li><b>Ask for repetition</b>: <i>Sorry, could you say that again? Could you speak a bit more slowly?</i></li>" +
        "<li><b>Check understanding</b>: <i>So, what you mean is... ? Do you mean...?</i></li>" +
        "<li><b>Gain time</b>: <i>Let me think... That's a good question... Well, ...</i></li>" +
        "<li><b>Paraphrase</b> a missing word: <i>It's a thing which... / It's a kind of...</i></li>" +
        "<li><b>Give opinions</b>: <i>In my opinion... / I reckon... / As far as I'm concerned...</i> · <b>Agree / disagree politely</b>: <i>I see your point, but... / Fair enough. / I'm not so sure about that.</i></li></ul>" +
        '<div class="tip">B1 means you can handle most situations while travelling and living abroad, talk about experiences, events, dreams and plans, and explain your opinions. Perfection isn\'t the goal: communication is. Keep talking!</div>',
      examples: [
        "I've been living in Cork since January, and I've made some great friends.",
        "I used to work in sales in Rio, but now I'm working in a hotel.",
        "If I hadn't come to Ireland, I wouldn't have met so many people.",
        "Sorry, could you say that again a bit more slowly?",
        "I see your point, but I'm not so sure about that.",
        "As soon as I pass my B1 exam, I'm going to celebrate!"
      ],
      pronunciation: "Fluency is more important than perfect accent: use linking (“an-d-I”), weak forms (to = “tâ”, for = “fâ”, and = “ân”) and pauses with fillers (<i>well, you know, I mean, like</i>) instead of silence. Speak in chunks, not word by word.",
      phrases: [
        ["Sorry, could you say that again?", "Desculpe, pode repetir?"],
        ["What do you mean by...?", "O que você quer dizer com...?"],
        ["I reckon...", "Eu acho..."],
        ["I see your point, but...", "Entendo seu ponto, mas..."],
        ["That's a good question. Let me think.", "Boa pergunta. Deixa eu pensar."]
      ],
      vocab: [
        ["I reckon", "eu acho", "I reckon it'll rain."],
        ["as far as I'm concerned", "na minha opinião", "As far as I'm concerned, it's fine."],
        ["fair enough", "justo, ok", "Fair enough, you're right."],
        ["point", "argumento, ponto", "I see your point."],
        ["actually", "na verdade", "Actually, I'm from Rio."],
        ["anyway", "enfim, de qualquer forma", "Anyway, as I was saying..."],
        ["by the way", "a propósito", "By the way, are you free later?"],
        ["to be honest", "para ser sincero", "To be honest, I prefer Cork."],
        ["kind of", "meio que", "It's kind of strange."],
        ["make progress", "progredir", "I've made a lot of progress."],
        ["fluent", "fluente", "I want to be fluent."],
        ["confident", "confiante", "I feel more confident now."],
        ["goal", "objetivo", "My next goal is B2."],
        ["keep it up", "continue assim", "Keep it up!"]
      ],
      dialogue: {
        title: "A coffee with your teacher",
        lines: [
          ["Teacher", "So Luan, how long have you been studying with us now?"],
          ["Luan", "About eight months. When I arrived, I could hardly understand anything. Now I feel much more confident."],
          ["Teacher", "What's been the hardest part?"],
          ["Luan", "To be honest, the accent. People speak so fast that at first I used to just smile and nod!"],
          ["Teacher", "Ha! And what would you say to someone who's just arrived?"],
          ["Luan", "If I were them, I'd talk to locals as much as possible, even though it's embarrassing at first."],
          ["Teacher", "Fair enough. And what are your plans after the B1 exam?"],
          ["Luan", "If I pass, I'm going to start a B2 course. I'd love to work in sales here eventually."],
          ["Teacher", "I reckon you'll do great. Keep it up!"]
        ],
        questions: [
          ["How long has Luan been studying?", ["About eight months", "About eight weeks", "Two years"], 0],
          ["What was the hardest part?", ["The accent", "The grammar", "Writing"], 0],
          ["What did he use to do at first?", ["Smile and nod", "Ask people to write it down", "Use a translator"], 0],
          ["What will he do if he passes?", ["Start a B2 course", "Go back to Brazil", "Stop studying"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "I ___ in Cork since January.", o: ["'ve been living", "am living", "lived"], a: 0, tag: "review-b1" },
        { t: "mc", q: "When I arrived, the meeting ___ already started.", o: ["had", "has", "was"], a: 0, tag: "review-b1" },
        { t: "mc", q: "If I ___ more time, I'd study Irish.", o: ["had", "have", "would have"], a: 0, tag: "review-b1" },
        { t: "mc", q: "The landlord said he ___ the heating the next day.", o: ["would fix", "will fix", "fixes"], a: 0, tag: "review-b1" },
        { t: "mc", q: "Could you tell me where ___?", o: ["the toilets are", "are the toilets", "do the toilets"], a: 0, tag: "review-b1" },
        { t: "mc", q: "He's not answering. He ___ be asleep.", o: ["might", "mustn't", "should to"], a: 0, tag: "review-b1" },
        { t: "mc", q: "___ the rain, we had a great time.", o: ["Despite", "Although", "However"], a: 0, tag: "review-b1" },
        { t: "mc", q: "The rent ___ be paid by the 1st.", o: ["must", "must to", "has"], a: 0, tag: "review-b1" },
        { t: "fill", q: "If I'd known, I would have ___ you. (tell)", a: ["told"], tag: "review-b1" },
        { t: "fill", q: "I used ___ live in Rio.", a: ["to"], tag: "review-b1" },
        { t: "fill", q: "You live in Cork, ___ you?", a: ["don't"], tag: "review-b1" },
        { t: "fix", q: "I am here since eight months.", a: ["I have been here for eight months.", "I've been here for eight months."], tag: "review-b1" },
        { t: "fix", q: "She asked me what did I want.", a: ["She asked me what I wanted."], tag: "review-b1" },
        { t: "order", w: ["Sorry,", "could", "you", "say", "that", "again?"], tag: "review-b1" },
        { t: "dict", say: "I see your point, but I'm not so sure.", a: ["I see your point, but I am not so sure."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I've been living in Cork since January.",
          "I used to work in sales, but now I work in a hotel.",
          "If I hadn't come to Ireland, I wouldn't have met so many people.",
          "Sorry, could you say that again a bit more slowly?",
          "I see your point, but I'm not so sure about that.",
          "I reckon I'll pass, but we'll see!"
        ],
        task: "Free conversation (3–5 minutes, record yourself): your life before Ireland (used to), your experience so far (Present Perfect), a story of something that went wrong (narrative tenses), your plans and dreams (going to, if... would), and your opinion on living in Cork (although, however, I reckon)."
      },
      writing: {
        prompt: "Write a blog post (10+ sentences): \"My life in Ireland: then, now and next\". Show the range of B1 grammar: used to, Present Perfect, a narrative with Past Perfect, a conditional, a passive, a relative clause and linkers.",
        min: 10,
        checks: [["used to", "\\bused to \\w+"], ["Present Perfect (simple or continuous)", "\\b(have|has|'ve|'s) (been|lived|worked|made|learned|learnt|met|found|studied|improved|visited)\\b"], ["Past Perfect", "\\b(had|'d) (already |never |just )?(been|gone|left|forgotten|lost|seen|done|made|heard|thought|imagined|expected)\\b"], ["Conditional (if ... would / will)", "\\bif [^.]*\\b(would|'d|will|'ll)\\b"], ["Relative clause (who / which / where)", "\\b(who|which|where) \\w+"], ["Contrast linker (although / however / despite / whereas)", "\\b(although|however|despite|whereas|even though)\\b"]],
        avoid: [["No will/would in the if-clause", "\\bif (I|you|we|they|he|she|it) (will|would)\\b"]],
        model: "Before I came to Ireland, I used to work in sales in Rio de Janeiro and ride my motorcycle everywhere. I had never lived abroad, and I had never seen so much rain! I've been living in Cork for eight months now. I've made friends from all over the world and I've found a job in a hotel, which is near the river. Although the first weeks were hard, my English has improved a lot. One day I was waiting for the bus when I realised I'd left my wallet in a café. Luckily, it had been handed in by a kind woman. Despite the weather, I love this city, where people are so friendly. If I pass my B1 exam, I'll start a B2 course in September. If I could stay here forever, I would!"
      },
      test: [
        { t: "mc", q: "By the time we arrived, the film ___.", o: ["had started", "has started", "starts"], a: 0, tag: "review-b1" },
        { t: "mc", q: "She's been working here ___ 2022.", o: ["since", "for", "from"], a: 0, tag: "review-b1" },
        { t: "mc", q: "If I were you, I ___ accept the offer.", o: ["would", "will", "am"], a: 0, tag: "review-b1" },
        { t: "mc", q: "You ___ have told me! I would have helped.", o: ["should", "must", "can't"], a: 0, tag: "review-b1" },
        { t: "mc", q: "The man ___ lives upstairs is a nurse.", o: ["who", "which", "where"], a: 0, tag: "review-b1" },
        { t: "mc", q: "I'll call you as soon as I ___.", o: ["arrive", "will arrive", "arrived"], a: 0, tag: "review-b1" },
        { t: "mc", q: "It was ___ a boring film that I left early.", o: ["such", "so", "very"], a: 0, tag: "review-b1" },
        { t: "mc", q: "My bike ___ last week.", o: ["was stolen", "stole", "has stole"], a: 0, tag: "review-b1" },
        { t: "fill", q: "He told me ___ to worry.", a: ["not"], tag: "review-b1" },
        { t: "fill", q: "The ground is wet. It must have ___. (rain)", a: ["rained"], tag: "review-b1" },
        { t: "fill", q: "I wish I ___ started English earlier.", a: [["had", "'d"]], tag: "review-b1" },
        { t: "fix", q: "Although of the cold, we went swimming.", a: ["Despite the cold, we went swimming.", "In spite of the cold, we went swimming.", "Although it was cold, we went swimming."], tag: "review-b1" },
        { t: "fix", q: "If it will rain, the match is cancelled.", a: ["If it rains, the match is cancelled.", "If it rains, the match will be cancelled."], tag: "review-b1" },
        { t: "fix", q: "I'm interesting in the job.", a: ["I'm interested in the job.", "I am interested in the job."], tag: "review-b1" },
        { t: "lmc", say: "I used to think Irish people were shy, but since I moved here I've realised they'll chat to anyone, especially about the weather!", q: "What has the speaker realised?", o: ["Irish people chat to anyone.", "Irish people are shy.", "The weather is good."], a: 0, tag: "listen" },
        { t: "lmc", say: "If I'd known the course was so good, I would have signed up last year. Anyway, better late than never!", q: "When did the speaker sign up?", o: ["This year", "Last year", "He hasn't."], a: 0, tag: "listen" },
        { t: "dict", say: "Sorry, could you say that again?", tag: "listen" }
      ]
    }
);

window.COURSE_CONTENT.b1.exam = {
  intro: "Final B1 exam: everything from the level — narrative tenses, Present Perfect Continuous, all conditionals, wish and should have, passive, relative clauses, linkers, reported speech, question tags, indirect questions, modals of deduction and adjectives. Real-life listening from Cork. Pass it and you are an independent B1 English user!",
  speaking: [
    "Interview (5 minutes): your life before and after moving to Ireland, a difficult experience you've had, and your plans for the next two years.",
    "Discussion: give your opinion on whether it's better to live in Cork or Dublin, agree and disagree politely, and use linkers.",
    "Role-play: phone a company to complain about a problem, report what they told you to your housemate, and write a short formal email to follow up."
  ],
  items: [
    { t: "lmc", say: "I'd been working at the hotel for six months when they offered me the supervisor job. If I hadn't taken it, I'd still be on the night shift.", q: "What happened after six months?", o: ["He was offered a supervisor job.", "He left the hotel.", "He started night shifts."], a: 0, tag: "listen" },
    { t: "lmc", say: "Rent must be paid by bank transfer, and the deposit will be returned within fourteen days of the end of the tenancy.", q: "How is rent paid?", o: ["By bank transfer", "In cash", "By card at the office"], a: 0, tag: "listen" },
    { t: "lmc", say: "The landlord said he'd send a plumber, but nobody has come. He must have forgotten, or he might be on holiday.", q: "Is the speaker sure why nobody came?", o: ["No, he's guessing.", "Yes, the landlord forgot.", "Yes, the plumber is sick."], a: 0, tag: "listen" },
    { t: "lmc", say: "Although the course is expensive, it includes the exam fee, which is usually two hundred euro on its own.", q: "What does the course include?", o: ["The exam fee", "Accommodation", "Books only"], a: 0, tag: "listen" },
    { t: "lmc", say: "Could you tell me whether this bus stops at the hospital? — It does, but you'd be quicker getting the 220.", q: "What does the driver suggest?", o: ["Taking the 220", "Walking", "Getting a taxi"], a: 0, tag: "listen" },
    { t: "dict", say: "If I had known, I would have told you.", a: ["If I'd known, I would have told you.", "If I'd known, I'd have told you."], tag: "listen" },
    { t: "dict", say: "She asked me where I lived.", tag: "listen" },
    { t: "fix", q: "Despite it was late, she asked me what did I want.", a: ["Although it was late, she asked me what I wanted.", "Despite the late hour, she asked me what I wanted.", "Even though it was late, she asked me what I wanted."], tag: "review-b1" },
    { t: "fix", q: "If I would have money, I would buy a house where I could to live by the sea.", a: ["If I had money, I would buy a house where I could live by the sea.", "If I had money, I'd buy a house where I could live by the sea."], tag: "review-b1" },
    { t: "mc", q: "Choose the correct sentence.", o: ["I've been waiting for ages. The bus must have been cancelled.", "I'm waiting since ages. The bus must be cancelled yesterday.", "I wait for ages. The bus can't have cancel."], a: 0, tag: "review-b1" }
  ]
};
