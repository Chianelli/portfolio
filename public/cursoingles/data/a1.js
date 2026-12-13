/* A1 content. Item types:
   mc   {q, o:[options], a:index}            multiple choice
   lmc  {say, q, o, a}                        listen, then multiple choice
   fill {q:"text ___ text", a:[blank1, ...]}  each blank: string or [accepted...]
   fix  {q, a:[accepted...]}                  rewrite the sentence correctly
   order{w:[words in correct order], a:[other accepted orders]}
   dict {say, a:[other accepted]}             dictation
   Optional: ex (explanation), tag (weak-point label), cs (case-sensitive). */
window.COURSE_CONTENT = window.COURSE_CONTENT || {};
window.COURSE_CONTENT.a1 = {
  lessons: [
    /* ===================== A1.1 VERB TO BE ===================== */
    {
      title: "Verb to be: introductions",
      goal: "Se apresentar e falar de outras pessoas: nome, idade, país, profissão e como você está.",
      grammar:
        "<h2>O verbo <i>to be</i>: am, is, are</h2>" +
        "<p><b>To be</b> é o verbo mais importante do inglês. Ele serve para dizer <b>quem</b> você é, <b>de onde</b> é, <b>quantos anos</b> tem, <b>como</b> está e <b>onde</b> está.</p>" +
        "<p>Regra de ouro: <b>toda frase em inglês tem sujeito + verbo</b>. Sempre.</p>" +
        '<div class="table-wrap"><table><tr><th>Sujeito</th><th>Afirmativa</th><th>Negativa</th><th>Pergunta</th></tr>' +
        "<tr><td>I</td><td>I am · <b>I'm</b></td><td>I'm not</td><td>Am I...?</td></tr>" +
        "<tr><td>You / We / They</td><td>are · <b>you're, we're, they're</b></td><td>aren't</td><td>Are you...?</td></tr>" +
        "<tr><td>He / She / It</td><td>is · <b>he's, she's, it's</b></td><td>isn't</td><td>Is she...?</td></tr></table></div>" +
        "<h3>Quem é quem</h3><ul>" +
        "<li><b>I</b> = eu. Sempre com letra <b>maiúscula</b>, em qualquer lugar da frase.</li>" +
        "<li><b>he</b> = homem · <b>she</b> = mulher · <b>it</b> = coisa, animal, tempo (clima), lugar.</li>" +
        "<li><b>you</b> = você e vocês · <b>we</b> = nós · <b>they</b> = eles / elas.</li></ul>" +
        "<h3>Usos que você vai precisar em Cork</h3><ul>" +
        "<li>Idade: <b>I'm 38.</b> / <b>I'm 38 years old.</b></li>" +
        "<li>Clima e coisas: <b>It's cold.</b> <b>It's very expensive.</b> (sempre com <b>It</b>)</li>" +
        "<li>Nacionalidades e idiomas com maiúscula: <b>Brazilian, Irish, English, Spanish</b>.</li>" +
        "<li>Profissão com <b>a / an</b>: <b>I'm a salesman.</b> <b>She's an engineer.</b></li></ul>" +
        "<h3>Negativa e pergunta</h3>" +
        "<p>Negativa: coloque <b>not</b> depois do verbo: <i>She is not → She isn't</i>.<br>Pergunta: troque a ordem, o verbo vem antes: <i>You are tired → <b>Are you</b> tired?</i></p>" +
        "<p>Respostas curtas: <b>Yes, I am. / No, I'm not. · Yes, she is. / No, she isn't.</b></p>" +
        '<div class="tip">Na fala, use as formas curtas: <b>I\'m, you\'re, it\'s, isn\'t</b>. Soa natural e é o que você vai ouvir na rua.</div>',
      examples: [
        "I'm Luan. I'm 38 and I'm Brazilian.",
        "She is my teacher. She is Irish.",
        "We are from Rio de Janeiro.",
        "It's very cold in Cork today.",
        "Are you a student? No, I'm not. I'm a salesman.",
        "My brother isn't married."
      ],
      pronunciation: "Diga <b>I'm</b> (“áim”) e <b>it's</b> (“its”). Em Cork você vai ouvir <b>How's it going?</b> ou <b>What's the story?</b> no lugar de <i>How are you?</i>. Resposta simples: <b>Grand, thanks. And you?</b>",
      phrases: [
        ["Nice to meet you.", "Prazer em conhecer."],
        ["Sorry, can you repeat, please?", "Pode repetir?"],
        ["Can you speak more slowly, please?", "Pode falar mais devagar?"],
        ["How do you spell that?", "Como se soletra?"],
        ["Grand, thanks. And you?", "Tudo ótimo, e você?"]
      ],
      vocab: [
        ["name", "nome", "My name is Luan."],
        ["surname", "sobrenome", "What's your surname?"],
        ["age", "idade", "What's your age? I'm 38."],
        ["married", "casado(a)", "I'm married."],
        ["single", "solteiro(a)", "She's single."],
        ["Brazilian", "brasileiro(a)", "I'm Brazilian."],
        ["Irish", "irlandês(a)", "My teacher is Irish."],
        ["job", "trabalho, emprego", "What's your job?"],
        ["salesman", "vendedor", "I'm a salesman."],
        ["student", "estudante", "We are students."],
        ["tired", "cansado(a)", "I'm tired today."],
        ["happy", "feliz", "She's very happy in Cork."],
        ["cold", "frio", "It's cold today."],
        ["friend", "amigo(a)", "Diego is my friend."]
      ],
      dialogue: {
        title: "First day at the English school in Cork",
        lines: [
          ["Teacher", "Hi! Welcome. What's your name?"],
          ["Luan", "Hi. I'm Luan. Nice to meet you."],
          ["Teacher", "Nice to meet you too. Where are you from, Luan?"],
          ["Luan", "I'm from Brazil. I'm from Rio de Janeiro."],
          ["Teacher", "Lovely. And are you here with your family?"],
          ["Luan", "No, I'm not. I'm here alone. My wife is in Brazil."],
          ["Teacher", "Okay. And how are you today?"],
          ["Luan", "I'm a bit tired, but I'm happy. It's very cold here!"]
        ],
        questions: [
          ["Where is Luan from?", ["Rio de Janeiro, Brazil", "Cork, Ireland", "São Paulo, Brazil"], 0],
          ["Is Luan with his family in Cork?", ["Yes, he is.", "No, he isn't. He's alone.", "Yes, with his brother."], 1],
          ["Where is Luan's wife?", ["In Cork", "In Brazil", "At the school"], 1],
          ["How is Luan today?", ["Tired but happy", "Sad and cold", "Very hungry"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "My friend ___ from Spain.", a: ["is"], tag: "be", ex: "My friend = he/she → <b>is</b>." },
        { t: "fill", q: "I ___ Brazilian.", a: ["am"], tag: "be", ex: "I → <b>am</b>." },
        { t: "fill", q: "They ___ in Cork.", a: ["are"], tag: "be", ex: "They → <b>are</b>." },
        { t: "fill", q: "The weather ___ very cold.", a: ["is"], tag: "be", ex: "The weather = it → <b>is</b>." },
        { t: "mc", q: "My wife is a nurse. ___ works in a hospital.", o: ["She", "He", "It"], a: 0, tag: "pronoun", ex: "Wife = mulher → <b>she</b>." },
        { t: "mc", q: "How old are you?", o: ["I'm 38.", "I have 38.", "I have 38 years."], a: 0, tag: "age", ex: "Idade usa o verbo to be: <b>I'm 38</b> (ou I'm 38 years old)." },
        { t: "mc", q: "___ cold today.", o: ["It's", "Its is", "Is"], a: 0, tag: "be", ex: "Clima sempre com sujeito <b>It</b>: <b>It's cold</b>. \"Its is\" não existe." },
        { t: "fix", q: "i am brazilian.", a: ["I am Brazilian.", "I'm Brazilian."], cs: true, tag: "caps", ex: "<b>I</b> sempre maiúsculo e nacionalidade com maiúscula: <b>Brazilian</b>." },
        { t: "fix", q: "Its is rainy today.", a: ["It is rainy today.", "It's rainy today."], tag: "be", ex: "<b>It's</b> = It is. \"Its is\" está sempre errado." },
        { t: "fill", q: "She is a nurse. → She ___ a nurse. (negativa)", a: [["isn't", "is not"]], tag: "be-neg", ex: "Negativa: <b>is not / isn't</b>." },
        { t: "order", w: ["Are", "you", "a", "student?"], tag: "be-neg", ex: "Pergunta: o verbo vem antes do sujeito: <b>Are you</b>...?" },
        { t: "order", w: ["My", "brother", "isn't", "married."], tag: "be-neg" },
        { t: "lmc", say: "Hi, I'm Paula. I'm from Brazil, but my husband is Irish.", q: "Where is Paula's husband from?", o: ["Ireland", "Brazil", "Spain"], a: 0, tag: "listen", ex: "\"My husband is <b>Irish</b>\" = da Irlanda." },
        { t: "dict", say: "Nice to meet you.", tag: "listen" },
        { t: "mc", q: "Is your teacher Irish? (resposta curta, sim)", o: ["Yes, she is.", "Yes, she's.", "Yes, is."], a: 0, tag: "be-neg", ex: "Resposta curta afirmativa não usa contração: <b>Yes, she is.</b>" }
      ],
      speaking: {
        sentences: [
          "Hi, I'm Luan. Nice to meet you.",
          "I'm from Brazil. I'm from Rio de Janeiro.",
          "I'm 38 years old.",
          "I'm married and I'm a salesman.",
          "It's very cold in Cork today.",
          "Sorry, can you repeat, please?"
        ],
        task: "Grave 30 segundos se apresentando como no primeiro dia de aula em Cork: nome, idade, de onde é, profissão, se é casado e como está hoje."
      },
      writing: {
        prompt: "Escreva 5 frases se apresentando para a sua turma em Cork: nome, idade, país/cidade, profissão e como você está hoje.",
        min: 5,
        checks: [["Nome (I'm... / My name is...)", "\\b(I'm|I am|my name is)\\b"], ["Idade com to be (I'm 38)", "\\b(I'm|I am) \\d+"], ["País com from", "\\bfrom\\b"], ["Profissão com a / an", "\\b(a|an) [a-z]+"]],
        avoid: [["Não usar \"I have 38\" para idade", "\\bhave \\d+"], ["Não usar \"Its is\"", "\\bits is\\b"], ["Brazilian com maiúscula", "\\bbrazilian\\b", ""]],
        model: "Hi, everyone! My name is Luan. I'm 38 years old. I'm from Brazil, from Rio de Janeiro. I'm a salesman. I'm married. Today I'm a bit tired, but I'm happy to be here."
      },
      test: [
        { t: "fill", q: "We ___ from Rio.", a: ["are"], tag: "be" },
        { t: "fill", q: "My sister ___ a teacher.", a: ["is"], tag: "be" },
        { t: "fill", q: "I ___ tired today.", a: ["am"], tag: "be" },
        { t: "fill", q: "Cork ___ a beautiful city.", a: ["is"], tag: "be" },
        { t: "fill", q: "You ___ my friend.", a: ["are"], tag: "be" },
        { t: "mc", q: "My father is 70. ___ is retired.", o: ["He", "She", "It"], a: 0, tag: "pronoun" },
        { t: "mc", q: "My mother is from Minas. ___ is very nice.", o: ["She", "He", "It"], a: 0, tag: "pronoun" },
        { t: "mc", q: "Choose the correct sentence.", o: ["I'm 38 years old.", "I have 38 years.", "I am 38 years."], a: 0, tag: "age" },
        { t: "mc", q: "Choose the correct sentence.", o: ["It's very cold.", "Is very cold.", "Its is very cold."], a: 0, tag: "be" },
        { t: "fix", q: "my wife is brazilian.", a: ["My wife is Brazilian."], cs: true, tag: "caps", ex: "Frase começa com maiúscula e <b>Brazilian</b> tem maiúscula." },
        { t: "fix", q: "I have 40 years.", a: ["I am 40.", "I'm 40.", "I am 40 years old.", "I'm 40 years old."], tag: "age" },
        { t: "fix", q: "He are from Ireland.", a: ["He is from Ireland.", "He's from Ireland."], tag: "be" },
        { t: "fill", q: "They are tired. → They ___ tired. (negativa)", a: [["aren't", "are not"]], tag: "be-neg" },
        { t: "order", w: ["Is", "she", "from", "Cork?"], tag: "be-neg" },
        { t: "order", w: ["I'm", "not", "a", "student."], tag: "be-neg" },
        { t: "mc", q: "Are you married? (resposta curta, não)", o: ["No, I'm not.", "No, I amn't.", "No, I not."], a: 0, tag: "be-neg" },
        { t: "lmc", say: "This is Sean. He's twenty-five and he's a student at UCC.", q: "What is Sean?", o: ["A student", "A teacher", "A salesman"], a: 0, tag: "listen" },
        { t: "dict", say: "Where are you from?", tag: "listen" },
        { t: "dict", say: "I'm a bit tired today.", a: ["I am a bit tired today."], tag: "listen" }
      ]
    },

    /* ===================== A1.2 THERE IS / THERE ARE ===================== */
    {
      title: "There is / There are",
      goal: "Dizer o que existe num lugar: no quarto, na casa, no bairro. Essencial para procurar moradia em Cork.",
      grammar:
        "<h2>There is / There are = existir, ter (num lugar)</h2>" +
        "<p>Use <b>there is / there are</b> para dizer que algo <b>existe</b> num lugar. É a estrutura que você mais vai usar para falar de quartos, casas e bairros.</p>" +
        '<div class="table-wrap"><table><tr><th></th><th>Afirmativa</th><th>Negativa</th><th>Pergunta</th></tr>' +
        "<tr><td>1 coisa</td><td>There is · <b>There's</b> a bed.</td><td>There isn't a desk.</td><td>Is there a desk?</td></tr>" +
        "<tr><td>2 ou mais</td><td>There are two rooms.</td><td>There aren't any chairs.</td><td>Are there any shops?</td></tr></table></div>" +
        "<h3>As regras</h3><ul>" +
        "<li><b>There is</b> + uma coisa: <i>There is <b>a</b> washing machine.</i></li>" +
        "<li><b>There are</b> + plural: <i>There are <b>three</b> bedrooms. There are <b>some</b> shops.</i></li>" +
        "<li><b>a / an</b> só com <b>uma</b> coisa. Com plural use número, <b>some</b> ou <b>any</b>.</li>" +
        "<li><b>an</b> antes de som de vogal: <i>an oven, an apartment, an hour</i>.</li>" +
        "<li>Perguntas e negativas no plural usam <b>any</b>: <i>Are there <b>any</b> buses? There aren't <b>any</b> parks.</i></li>" +
        "<li>Coisas que não se contam (water, wifi, furniture) usam <b>is</b>: <i>Is there wifi?</i></li></ul>" +
        "<h3>Respostas curtas</h3><p><b>Is there a bus?</b> Yes, there is. / No, there isn't.<br><b>Are there any shops?</b> Yes, there are. / No, there aren't.</p>" +
        '<div class="tip"><b>Have</b> é para posse (I have a car = eu tenho um carro). Para dizer o que existe num lugar, use sempre <b>there is / there are</b>.</div>',
      examples: [
        "There is a supermarket near the house.",
        "There are two bathrooms in the apartment.",
        "There isn't a washing machine.",
        "Are there any buses to the city centre?",
        "Is there wifi in the room? Yes, there is.",
        "There are some nice pubs on Oliver Plunkett Street."
      ],
      pronunciation: "<b>There's</b> soa “dérz”; <b>there are</b> soa “dér-ar”. Ponha a língua entre os dentes no <b>th</b>. No sotaque irlandês o th muitas vezes vira t ou d: <i>three</i> pode soar “tree”. Se ouvir “tree rooms”, são três quartos!",
      phrases: [
        ["Is there a bus near here?", "Tem ônibus perto daqui?"],
        ["Is there wifi?", "Tem wifi?"],
        ["Are bills included?", "As contas estão incluídas?"],
        ["How much is the rent?", "Quanto é o aluguel?"]
      ],
      vocab: [
        ["bedroom", "quarto", "There are two bedrooms."],
        ["bathroom", "banheiro", "There's one bathroom."],
        ["kitchen", "cozinha", "The kitchen is small."],
        ["living room", "sala de estar", "There's a sofa in the living room."],
        ["bed", "cama", "There's a double bed."],
        ["wardrobe", "guarda-roupa", "There's a big wardrobe."],
        ["desk", "escrivaninha", "Is there a desk?"],
        ["washing machine", "máquina de lavar", "There isn't a washing machine."],
        ["heating", "aquecimento", "Is there heating in the room?"],
        ["rent", "aluguel", "The rent is 800 euro a month."],
        ["bills", "contas (luz, gás, internet)", "Are bills included?"],
        ["landlord", "proprietário, senhorio", "The landlord is very nice."],
        ["bus stop", "ponto de ônibus", "There's a bus stop on the corner."],
        ["near", "perto", "Is there a shop near here?"]
      ],
      dialogue: {
        title: "Visiting a room to rent",
        lines: [
          ["Landlord", "This is the room. There's a double bed, a wardrobe and a desk."],
          ["Luan", "It's nice. Is there a washing machine?"],
          ["Landlord", "Yes, there is. It's in the kitchen."],
          ["Luan", "And is there heating?"],
          ["Landlord", "There is, yeah. And there are two bathrooms in the house."],
          ["Luan", "Great. Are there any buses near here?"],
          ["Landlord", "Yes, there are. The 208 stops on the corner."],
          ["Luan", "Perfect. How much is the rent? Are bills included?"],
          ["Landlord", "It's 750 a month, and bills aren't included."]
        ],
        questions: [
          ["Where is the washing machine?", ["In the kitchen", "In the bathroom", "There isn't one"], 0],
          ["How many bathrooms are there in the house?", ["One", "Two", "Three"], 1],
          ["Which bus stops on the corner?", ["The 208", "The 220", "The 280"], 0],
          ["Are bills included in the rent?", ["Yes, they are.", "No, they aren't.", "Only wifi."], 1]
        ]
      },
      practice: [
        { t: "fill", q: "___ a park near my house.", a: [["There is", "There's"]], tag: "there", ex: "Uma coisa (a park) → <b>There is</b>." },
        { t: "fill", q: "___ four people in the house.", a: [["There are"]], tag: "there", ex: "Plural (four people) → <b>There are</b>." },
        { t: "fill", q: "___ a bus stop on the corner.", a: [["There is", "There's"]], tag: "there" },
        { t: "fill", q: "___ many students in Cork.", a: [["There are"]], tag: "there" },
        { t: "mc", q: "In the house ___ three bedrooms.", o: ["there are", "there is", "have"], a: 0, tag: "there", ex: "Três quartos = plural → <b>there are</b>." },
        { t: "mc", q: "Choose the correct sentence.", o: ["There are two bedrooms.", "There is a two bedrooms.", "There is two bedrooms."], a: 0, tag: "article", ex: "<b>a</b> só com uma coisa. Com número use <b>There are</b>." },
        { t: "fix", q: "Have a supermarket here.", a: ["There is a supermarket here.", "There's a supermarket here."], tag: "there", ex: "Para existir num lugar: <b>There is</b> a supermarket." },
        { t: "fix", q: "There is three chairs.", a: ["There are three chairs."], tag: "there" },
        { t: "mc", q: "___ wifi in the room?", o: ["Is there", "Are there", "There is"], a: 0, tag: "there-q", ex: "Wifi não se conta → <b>Is there</b> wifi?" },
        { t: "mc", q: "Are there ___ shops near here?", o: ["any", "a", "an"], a: 0, tag: "there-q", ex: "Pergunta no plural usa <b>any</b>." },
        { t: "mc", q: "There's ___ oven in the kitchen.", o: ["an", "a", "any"], a: 0, tag: "article", ex: "<b>an</b> antes de som de vogal: an oven." },
        { t: "order", w: ["Are", "there", "any", "buses", "to", "UCC?"], tag: "there-q" },
        { t: "order", w: ["There", "isn't", "a", "desk", "in", "the", "room."], tag: "there" },
        { t: "lmc", say: "The flat has two bedrooms, but there's only one bathroom.", q: "How many bathrooms are there?", o: ["One", "Two", "None"], a: 0, tag: "listen" },
        { t: "dict", say: "Are bills included?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "There's a double bed and a wardrobe.",
          "Is there a washing machine?",
          "Are there any buses near here?",
          "There are two bathrooms in the house.",
          "How much is the rent?",
          "Are bills included?"
        ],
        task: "Leia o diálogo do quarto em voz alta duas vezes, uma como Luan e outra como landlord. Depois grave 30 segundos descrevendo o seu quarto ideal em Cork (There is... There are... There isn't...)."
      },
      writing: {
        prompt: "Você viu um anúncio de quarto em Cork. Escreva 5 frases sobre o quarto, a casa e o bairro: o que tem e o que não tem.",
        min: 5,
        checks: [["Usou There is / There's", "\\bthere is\\b|\\bthere's\\b"], ["Usou There are", "\\bthere are\\b"], ["Usou uma negativa (isn't / aren't)", "\\bthere (isn't|aren't|is not|are not)\\b"]],
        avoid: [["Não usar \"a\" com número (a two...)", "\\ba (two|three|four|five)\\b"], ["Não usar \"There is\" com número plural", "\\bthere is (two|three|four|five|many)\\b"]],
        model: "There is a double bed and a big wardrobe in the room. There are two bathrooms in the house. There isn't a desk in the room, but there's a table in the kitchen. There are some shops near the house. There aren't any parks, but there's a bus stop on the corner."
      },
      test: [
        { t: "fill", q: "___ a supermarket on my street.", a: [["There is", "There's"]], tag: "there" },
        { t: "fill", q: "___ two beds in the room.", a: [["There are"]], tag: "there" },
        { t: "fill", q: "Is ___ a washing machine?", a: ["there"], tag: "there-q" },
        { t: "fill", q: "There aren't ___ chairs in the kitchen.", a: ["any"], tag: "there-q" },
        { t: "mc", q: "___ any pubs near here?", o: ["Are there", "Is there", "There are"], a: 0, tag: "there-q" },
        { t: "mc", q: "Choose the correct sentence.", o: ["There is a bed.", "There is a beds.", "There are a bed."], a: 0, tag: "article" },
        { t: "mc", q: "Choose the correct sentence.", o: ["There are three rooms.", "Have three rooms.", "There is three rooms."], a: 0, tag: "there" },
        { t: "mc", q: "Is there heating? (short answer: yes)", o: ["Yes, there is.", "Yes, it has.", "Yes, there's."], a: 0, tag: "there-q" },
        { t: "mc", q: "There's ___ apartment for rent on this street.", o: ["an", "a", "some"], a: 0, tag: "article" },
        { t: "fix", q: "Have a bus stop near the house.", a: ["There is a bus stop near the house.", "There's a bus stop near the house."], tag: "there" },
        { t: "fix", q: "There is a two bathrooms.", a: ["There are two bathrooms."], tag: "article" },
        { t: "fix", q: "Is there any buses?", a: ["Are there any buses?"], tag: "there-q" },
        { t: "order", w: ["Is", "there", "wifi", "in", "the", "room?"], tag: "there-q" },
        { t: "order", w: ["There", "are", "some", "shops", "near", "here."], tag: "there" },
        { t: "lmc", say: "There's a desk and a chair, but there isn't a wardrobe.", q: "What is NOT in the room?", o: ["A wardrobe", "A desk", "A chair"], a: 0, tag: "listen" },
        { t: "lmc", say: "The rent is eight hundred a month and bills are included.", q: "Are bills included?", o: ["Yes", "No", "Only electricity"], a: 0, tag: "listen" },
        { t: "dict", say: "Is there a bus near here?", tag: "listen" },
        { t: "dict", say: "There are two bedrooms.", tag: "listen" }
      ]
    },

    /* ===================== A1.3 POSSESSIVES ===================== */
    {
      title: "Possessives: my, your, his, her",
      goal: "Dizer de quem é algo: meu, seu, dele, dela, nosso. Para falar de família, documentos e pertences.",
      grammar:
        "<h2>Possessivos: de quem é?</h2>" +
        "<p>O possessivo depende <b>só do dono</b>. A coisa possuída não muda nada.</p>" +
        '<div class="table-wrap"><table><tr><th>Pessoa</th><th>Possessivo</th><th>Exemplo</th></tr>' +
        "<tr><td>I</td><td><b>my</b></td><td>my passport</td></tr><tr><td>you</td><td><b>your</b></td><td>your room</td></tr>" +
        "<tr><td>he (homem)</td><td><b>his</b></td><td>his wife</td></tr><tr><td>she (mulher)</td><td><b>her</b></td><td>her husband</td></tr>" +
        "<tr><td>it</td><td><b>its</b></td><td>its name</td></tr><tr><td>we</td><td><b>our</b></td><td>our house</td></tr>" +
        "<tr><td>they</td><td><b>their</b></td><td>their car</td></tr><tr><td>nome</td><td><b>'s</b></td><td>Luan's motorcycle</td></tr></table></div>" +
        "<h3>As regras</h3><ul>" +
        "<li>Pense no <b>dono</b>: dono homem → <b>his</b>; dona mulher → <b>her</b>. <i>Pedro and <b>his</b> wife. Ana and <b>her</b> husband.</i></li>" +
        "<li>O possessivo não tem plural: <i>my friends, our children</i>.</li>" +
        "<li>Com nomes e pessoas use <b>'s</b>, com o dono primeiro: <i><b>Luan's</b> car, my <b>father's</b> house</i>.</li>" +
        "<li><b>its</b> (de uma coisa, sem apóstrofo) ≠ <b>it's</b> (= it is).</li>" +
        "<li><b>their</b> (deles) ≠ <b>there</b> (lá / there is) ≠ <b>they're</b> (they are). Soam igual!</li></ul>" +
        "<h3>Perguntar o dono</h3><p><b>Whose</b> bag is this? It's <b>Maria's</b>. / It's <b>my</b> bag.</p>",
      examples: [
        "My name is Luan and this is my motorcycle.",
        "My sister lives in Rio. Her husband is a doctor.",
        "My brother is a teacher. His school is in Barra.",
        "This is our flat. Its kitchen is small.",
        "Is this your PPS number? No, it's my friend's.",
        "Their house is near the river."
      ],
      pronunciation: "<b>his</b> e <b>he's</b> soam quase iguais (“hiz”). O contexto mostra: <i>his car</i> (dono) × <i>he's tired</i> (he is). <b>Her</b> é curto e fraco, quase “hâr”. Na Irlanda você vai ouvir <b>me</b> no lugar de <i>my</i>: “me mam”, “me car”. É informal: entenda, mas use <b>my</b>.",
      phrases: [
        ["Here's my passport.", "Aqui está meu passaporte."],
        ["This is my PPS number.", "Este é meu número PPS."],
        ["My address is 12 Main Street.", "Meu endereço é..."],
        ["Whose is this?", "De quem é isso?"],
        ["That's not mine, sorry.", "Isso não é meu, desculpe."]
      ],
      vocab: [
        ["wife", "esposa", "My wife is a nurse."],
        ["husband", "marido", "Her husband is Irish."],
        ["mother / mum", "mãe", "My mum lives in Rio."],
        ["father / dad", "pai", "His dad is 70."],
        ["brother", "irmão", "My brother is a teacher."],
        ["sister", "irmã", "Her sister is single."],
        ["son", "filho", "Their son is a student."],
        ["daughter", "filha", "Our daughter is five."],
        ["passport", "passaporte", "Can I see your passport?"],
        ["address", "endereço", "What's your address?"],
        ["phone number", "número de telefone", "What's your phone number?"],
        ["bag", "bolsa, mochila", "Whose bag is this?"],
        ["keys", "chaves", "My keys are in my bag."],
        ["whose", "de quem", "Whose phone is this?"]
      ],
      dialogue: {
        title: "Opening a bank account",
        lines: [
          ["Clerk", "Good morning. Can I see your passport, please?"],
          ["Luan", "Sure. Here it is."],
          ["Clerk", "Thanks. And what's your address in Cork?"],
          ["Luan", "My address is 12 Main Street. It's my friend's house."],
          ["Clerk", "And what's your friend's name?"],
          ["Luan", "His name is Diego. He's Brazilian too."],
          ["Clerk", "Grand. And your phone number?"],
          ["Luan", "It's 087 123 4567."]
        ],
        questions: [
          ["What does the clerk ask for first?", ["Luan's passport", "Luan's phone", "Luan's address"], 0],
          ["Whose house is at 12 Main Street?", ["Luan's friend's house", "Luan's house", "The clerk's house"], 0],
          ["What's the friend's name?", ["Diego", "Sean", "Pedro"], 0],
          ["Where is Diego from?", ["Brazil", "Ireland", "Spain"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "Maria is from Brazil. ___ husband is Irish.", a: ["Her"], tag: "poss", ex: "Dona = Maria (mulher) → <b>her</b>." },
        { t: "fill", q: "John is my friend. ___ car is red.", a: ["His"], tag: "poss", ex: "Dono = John (homem) → <b>his</b>." },
        { t: "fill", q: "We live in Cork. ___ house is near the river.", a: ["Our"], tag: "poss" },
        { t: "fill", q: "They are students. ___ school is in the city centre.", a: ["Their"], tag: "poss" },
        { t: "mc", q: "Pedro lives with ___ wife.", o: ["his", "her", "its"], a: 0, tag: "poss", ex: "Dono = Pedro → <b>his</b> wife. A palavra wife não muda nada." },
        { t: "mc", q: "Ana and ___ husband are in Cork.", o: ["her", "his", "their"], a: 0, tag: "poss" },
        { t: "mc", q: "This is my dog. ___ name is Rex.", o: ["Its", "It's", "His is"], a: 0, tag: "its", ex: "De uma coisa/animal: <b>its</b> (sem apóstrofo)." },
        { t: "fix", q: "The car of Luan is black.", a: ["Luan's car is black."], tag: "poss-s", ex: "Dono primeiro com <b>'s</b>: <b>Luan's car</b>." },
        { t: "fix", q: "My wife and his family are in Rio.", a: ["My wife and her family are in Rio."], tag: "poss", ex: "Family da esposa (mulher) → <b>her</b> family." },
        { t: "mc", q: "\"A casa do meu pai\" in English:", o: ["my father's house", "the house of my father's", "my fathers house"], a: 0, tag: "poss-s" },
        { t: "mc", q: "___ bag is this? It's Maria's.", o: ["Whose", "Who", "Who's"], a: 0, tag: "poss" },
        { t: "order", w: ["Her", "husband", "is", "a", "doctor."], tag: "poss" },
        { t: "order", w: ["What's", "your", "phone", "number?"], tag: "poss" },
        { t: "lmc", say: "This is my sister Julia. Her son is ten and her daughter is six.", q: "How old is Julia's daughter?", o: ["Six", "Ten", "Sixteen"], a: 0, tag: "listen" },
        { t: "dict", say: "Can I see your passport, please?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Here's my passport.",
          "My address is 12 Main Street.",
          "This is my wife. Her name is Carla.",
          "This is my brother. His name is Rafael.",
          "Whose bag is this?",
          "It's my friend's house."
        ],
        task: "Pegue uma foto da sua família e grave 30 segundos apresentando cada pessoa: \"This is my brother. His name is... His job is...\""
      },
      writing: {
        prompt: "Apresente uma foto da sua família em 5 frases. Use his, her, our ou their e pelo menos um 's (ex: my sister's son).",
        min: 5,
        checks: [["Usou his", "\\bhis\\b"], ["Usou her", "\\bher\\b"], ["Usou 's de posse (Ana's, my brother's)", "[a-z]'s [a-z]+"]],
        avoid: [["Não usar \"of\" para posse (the car of...)", "\\bthe [a-z]+ of (my|luan|ana|maria|pedro)\\b"]],
        model: "This is my family. This is my wife. Her name is Carla and her job is in a hospital. This is my brother. His name is Rafael and his wife is a teacher. These are my parents. Their house is in Rio. My brother's son is ten."
      },
      test: [
        { t: "fill", q: "My brother is a teacher. ___ school is in Barra.", a: ["His"], tag: "poss" },
        { t: "fill", q: "My sister is married. ___ husband is a doctor.", a: ["Her"], tag: "poss" },
        { t: "fill", q: "I live with ___ wife.", a: ["my"], tag: "poss" },
        { t: "fill", q: "Are these ___ keys, Sean?", a: ["your"], tag: "poss" },
        { t: "fill", q: "My parents live in Rio. ___ house is big.", a: ["Their"], tag: "poss" },
        { t: "mc", q: "Diego and ___ girlfriend live in Cork.", o: ["his", "her", "its"], a: 0, tag: "poss" },
        { t: "mc", q: "Carla loves ___ job.", o: ["her", "his", "she"], a: 0, tag: "poss" },
        { t: "mc", q: "Choose the correct sentence.", o: ["It's cold today.", "Its cold today.", "Its is cold today."], a: 0, tag: "its" },
        { t: "mc", q: "Choose the correct sentence.", o: ["Their flat is small.", "There flat is small.", "They're flat is small."], a: 0, tag: "poss" },
        { t: "mc", q: "\"O quarto da minha mãe\":", o: ["my mother's room", "the room of my mother", "my mothers room"], a: 0, tag: "poss-s" },
        { t: "fix", q: "The phone of Ana is new.", a: ["Ana's phone is new."], tag: "poss-s" },
        { t: "fix", q: "My friend Sean and her wife are Irish.", a: ["My friend Sean and his wife are Irish."], tag: "poss" },
        { t: "fix", q: "We love ours house.", a: ["We love our house."], tag: "poss" },
        { t: "order", w: ["Whose", "phone", "is", "this?"], tag: "poss" },
        { t: "order", w: ["My", "father's", "name", "is", "Carlos."], tag: "poss-s" },
        { t: "lmc", say: "Hi, I'm Tom. My wife is Spanish and her parents live in Madrid.", q: "Who lives in Madrid?", o: ["Tom's wife's parents", "Tom's parents", "Tom"], a: 0, tag: "listen" },
        { t: "dict", say: "What's your address?", tag: "listen" },
        { t: "dict", say: "His name is Diego.", tag: "listen" }
      ]
    },

    /* ===================== A1.4 PRESENT SIMPLE ===================== */
    {
      title: "Present Simple: routines",
      goal: "Falar de rotina, trabalho e hábitos: o que você faz todo dia, onde trabalha, como vai ao trabalho.",
      grammar:
        "<h2>Present Simple: o que se repete</h2>" +
        "<p>Use para <b>rotina, hábitos e fatos</b>: o que você faz sempre, todo dia, toda semana.</p>" +
        '<div class="table-wrap"><table><tr><th>Sujeito</th><th>Afirmativa</th><th>Negativa</th><th>Pergunta</th></tr>' +
        "<tr><td>I / You / We / They</td><td>I <b>work</b></td><td>I <b>don't</b> work</td><td><b>Do</b> you work?</td></tr>" +
        "<tr><td>He / She / It</td><td>He <b>works</b></td><td>He <b>doesn't</b> work</td><td><b>Does</b> he work?</td></tr></table></div>" +
        "<h3>O -s do he / she / it</h3><ul>" +
        "<li>Maioria: <b>+s</b> → work<b>s</b>, live<b>s</b>, start<b>s</b></li>" +
        "<li>-o, -sh, -ch, -ss, -x: <b>+es</b> → go<b>es</b>, watch<b>es</b>, finish<b>es</b></li>" +
        "<li>consoante + y: <b>y → ies</b> → stud<b>ies</b> (mas play → play<b>s</b>)</li>" +
        "<li>Irregular: <b>have → has</b></li></ul>" +
        "<h3>Três regras de ouro</h3><ol>" +
        "<li>O -s vai <b>só</b> com he / she / it: <i>I work, she works</i>.</li>" +
        "<li>Com <b>does / doesn't</b> o verbo volta à forma básica: <i>Does she <b>work</b>? She doesn't <b>work</b>.</i></li>" +
        "<li>Rotina <b>não usa is/am/are + verbo</b>: <i>He works</i> (nunca “He is work”).</li></ol>" +
        "<h3>Palavras de frequência</h3><p><b>always · usually · often · sometimes · never</b> vêm antes do verbo: <i>I <b>usually</b> go by motorcycle.</i> Mas depois do <b>to be</b>: <i>I'm <b>always</b> tired on Mondays.</i></p>" +
        "<p>Meios de transporte: <b>by</b> bus, <b>by</b> car, <b>by</b> motorcycle · <b>on foot</b> (a pé) ou simplesmente <b>I walk</b>.</p>",
      examples: [
        "I work in Barra da Tijuca.",
        "I go to work by motorcycle.",
        "My wife works in an office. She doesn't work on Sundays.",
        "Do you live in Cork? Yes, I do.",
        "Does the bus stop here? No, it doesn't.",
        "I usually have lunch at one o'clock."
      ],
      pronunciation: "O -s final é pequeno, mas muda o sentido. <b>works</b> termina com som de “s”; <b>lives</b> e <b>goes</b> com som de “z”; <b>watches</b> e <b>finishes</b> ganham uma sílaba (“uó-tchiz”). <b>Do you</b> soa “dâ-iu” e <b>Does he</b> soa “dâ-zi”.",
      phrases: [
        ["What do you do?", "Qual é a sua profissão?"],
        ["I work in sales.", "Trabalho com vendas."],
        ["I'm off on Sundays.", "Eu folgo aos domingos."],
        ["What time do you finish?", "Que horas você termina?"]
      ],
      vocab: [
        ["wake up", "acordar", "I wake up at six."],
        ["get up", "levantar", "I get up at 6:15."],
        ["have breakfast", "tomar café da manhã", "I have breakfast at home."],
        ["have lunch", "almoçar", "We have lunch at one."],
        ["have dinner", "jantar", "They have dinner at eight."],
        ["start", "começar", "Work starts at nine."],
        ["finish", "terminar", "I finish at six."],
        ["go home", "ir para casa", "I go home by bus."],
        ["every day", "todo dia", "I study English every day."],
        ["usually", "geralmente", "I usually walk to work."],
        ["sometimes", "às vezes", "Sometimes it rains all day."],
        ["never", "nunca", "She never drinks coffee."],
        ["weekend", "fim de semana", "I'm off at the weekend."],
        ["shift", "turno", "My shift starts at 7 a.m."]
      ],
      dialogue: {
        title: "A part-time job interview",
        lines: [
          ["Manager", "So, Luan, what do you do in Brazil?"],
          ["Luan", "I work in sales. I start at nine and finish at six."],
          ["Manager", "Do you have experience in restaurants?"],
          ["Luan", "No, I don't. But I learn fast."],
          ["Manager", "Okay. What time does your English class finish?"],
          ["Luan", "It finishes at one o'clock, from Monday to Friday."],
          ["Manager", "Grand. Our evening shift starts at five. Does that work for you?"],
          ["Luan", "Yes, it does. I'm free every evening."]
        ],
        questions: [
          ["What does Luan do in Brazil?", ["He works in sales.", "He works in a restaurant.", "He's a teacher."], 0],
          ["Does Luan have experience in restaurants?", ["Yes, he does.", "No, he doesn't.", "A little."], 1],
          ["What time does his English class finish?", ["At one o'clock", "At five o'clock", "At nine o'clock"], 0],
          ["When does the evening shift start?", ["At five", "At six", "At one"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "My friend ___ in Cork. (live)", a: ["lives"], tag: "ps-s", ex: "He/she → +s: <b>lives</b>." },
        { t: "fill", q: "I ___ to work by motorcycle. (go)", a: ["go"], tag: "ps", ex: "I → forma básica: <b>go</b>." },
        { t: "fill", q: "She ___ English every day. (study)", a: ["studies"], tag: "ps-s", ex: "consoante + y → <b>ies</b>: studies." },
        { t: "fill", q: "He ___ like rain. (not)", a: [["doesn't", "does not"]], tag: "ps-neg", ex: "He → <b>doesn't</b> + verbo básico." },
        { t: "fill", q: "My wife ___ TV at night. (watch)", a: ["watches"], tag: "ps-s", ex: "-ch → <b>+es</b>: watches." },
        { t: "mc", q: "Choose the correct sentence.", o: ["He works in a shop.", "He is work in a shop.", "He work in a shop."], a: 0, tag: "ps-be", ex: "Rotina: <b>He works</b>. Sem is." },
        { t: "fix", q: "She don't speak English.", a: ["She doesn't speak English.", "She does not speak English."], tag: "ps-neg", ex: "She → <b>doesn't</b>." },
        { t: "fix", q: "Does he lives here?", a: ["Does he live here?"], tag: "ps-q", ex: "Com <b>does</b> o verbo fica básico: live." },
        { t: "mc", q: "___ you like Cork?", o: ["Do", "Does", "Are"], a: 0, tag: "ps-q", ex: "You → <b>Do</b>." },
        { t: "mc", q: "___ she work today?", o: ["Does", "Do", "Is"], a: 0, tag: "ps-q" },
        { t: "mc", q: "My brother ___ a car.", o: ["has", "have", "haves"], a: 0, tag: "ps-s", ex: "have → <b>has</b> com he/she/it." },
        { t: "order", w: ["I", "usually", "have", "lunch", "at", "one."], tag: "ps", ex: "Frequência antes do verbo: I <b>usually</b> have..." },
        { t: "order", w: ["What", "time", "do", "you", "finish?"], tag: "ps-q" },
        { t: "lmc", say: "My wife gets up at six, but I get up at seven. She goes to work by bus.", q: "How does his wife go to work?", o: ["By bus", "By car", "On foot"], a: 0, tag: "listen" },
        { t: "dict", say: "She doesn't work on Sundays.", a: ["She does not work on Sundays."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I work in sales.",
          "I go to work by motorcycle.",
          "My wife works in an office.",
          "She doesn't work on Sundays.",
          "What time do you finish?",
          "I usually have lunch at one o'clock."
        ],
        task: "Grave 45 segundos contando sua rotina, do acordar até a noite. Depois ouça: você disse o -s quando falou de outra pessoa?"
      },
      writing: {
        prompt: "Descreva sua rotina de um dia de semana em 4 frases (I...). Depois escreva 2 frases sobre a rotina de outra pessoa da família (He... / She...).",
        min: 6,
        checks: [["Frases com I + verbo", "\\bI (usually |always |often |sometimes |never )?(work|go|get|wake|have|start|finish|study|take|drive|ride|walk)\\b"], ["Frase com he/she + verbo com -s", "\\b(he|she|my \\w+) (usually |always |often |sometimes |never )?\\w+(s|es)\\b"], ["Usou uma palavra de frequência", "\\b(always|usually|often|sometimes|never)\\b"]],
        avoid: [["Não usar is + verbo para rotina (he is work)", "\\b(is|am|are) (work|go|study|live|wake|have|start|finish)\\b"], ["Não usar \"I works / I goes\"", "\\bI (works|goes|studies|has)\\b", ""]],
        model: "I wake up at six o'clock. I have breakfast at home and I go to work by motorcycle. I start work at nine and I finish at six. I usually have dinner at eight. My wife gets up at seven. She works in an office and she never works on Sundays."
      },
      test: [
        { t: "fill", q: "He ___ in Barra. (work)", a: ["works"], tag: "ps-s" },
        { t: "fill", q: "We ___ English on Mondays. (study)", a: ["study"], tag: "ps" },
        { t: "fill", q: "The bus ___ at 8 o'clock. (leave)", a: ["leaves"], tag: "ps-s" },
        { t: "fill", q: "My sister ___ to the gym every day. (go)", a: ["goes"], tag: "ps-s" },
        { t: "fill", q: "I ___ have a car. (not)", a: [["don't", "do not"]], tag: "ps-neg" },
        { t: "fill", q: "___ your wife work on Saturdays?", a: ["Does"], tag: "ps-q" },
        { t: "mc", q: "Choose the correct sentence.", o: ["She works at night.", "She is work at night.", "She work at night."], a: 0, tag: "ps-be" },
        { t: "mc", q: "Choose the correct sentence.", o: ["Does he speak Irish?", "Does he speaks Irish?", "Do he speak Irish?"], a: 0, tag: "ps-q" },
        { t: "mc", q: "Do you like rain? (short answer: no)", o: ["No, I don't.", "No, I doesn't.", "No, I'm not."], a: 0, tag: "ps-neg" },
        { t: "mc", q: "My boss ___ two children.", o: ["has", "have", "is have"], a: 0, tag: "ps-s" },
        { t: "fix", q: "He is work in a restaurant.", a: ["He works in a restaurant."], tag: "ps-be" },
        { t: "fix", q: "My father don't drink coffee.", a: ["My father doesn't drink coffee.", "My father does not drink coffee."], tag: "ps-neg" },
        { t: "fix", q: "She watch TV every night.", a: ["She watches TV every night."], tag: "ps-s" },
        { t: "order", w: ["Does", "the", "bus", "stop", "here?"], tag: "ps-q" },
        { t: "order", w: ["I", "never", "work", "on", "Sundays."], tag: "ps" },
        { t: "lmc", say: "Sean works in a hotel. He starts at seven in the morning and finishes at three.", q: "What time does Sean finish?", o: ["At three", "At seven", "At eleven"], a: 0, tag: "listen" },
        { t: "dict", say: "What do you do?", tag: "listen" },
        { t: "dict", say: "He goes to work by bus.", tag: "listen" }
      ]
    },

    /* ===================== A1.5 IN / ON / AT ===================== */
    {
      title: "Prepositions: in / on / at",
      goal: "Dizer e entender onde e quando as coisas acontecem: endereço, ponto de ônibus, horário de aula, dia do aluguel.",
      grammar:
        "<h2>in / on / at: do maior para o menor</h2>" +
        "<p>Pense em tamanho: <b>in</b> = dentro de algo grande ou fechado · <b>on</b> = superfície, linha, dia · <b>at</b> = ponto exato.</p>" +
        '<div class="table-wrap"><table><tr><th></th><th>in</th><th>on</th><th>at</th></tr>' +
        "<tr><td><b>Lugar</b></td><td>in Cork, in Ireland, in the kitchen, in a taxi</td><td>on Patrick Street, on the bus, on the second floor</td><td>at the bus stop, at work, at home, at 12 Main Street</td></tr>" +
        "<tr><td><b>Tempo</b></td><td>in December, in 2027, in the morning, in the evening</td><td>on Monday, on 5 March, on my birthday</td><td>at 9 o'clock, at night, at lunchtime, at the weekend</td></tr></table></div>" +
        "<h3>Como escolher (lugar)</h3><ul>" +
        "<li>Cidade, país, cômodo → <b>in</b>: <i>I live in Cork.</i></li>" +
        "<li>Rua (sem número) → <b>on</b>: <i>The school is on Grand Parade.</i></li>" +
        "<li>Endereço com número, ponto exato → <b>at</b>: <i>I live at 12 Main Street. I'm at the bus stop.</i></li>" +
        "<li>Transporte: <b>on</b> the bus / train / plane · <b>in</b> a car / taxi.</li>" +
        "<li><b>at home, at work, at school</b>: sem <i>the</i>.</li></ul>" +
        "<h3>Como escolher (tempo)</h3><ul>" +
        "<li>Mês, ano, partes do dia → <b>in</b>: <i>in January, in the morning</i> (exceção: <b>at night</b>).</li>" +
        "<li>Dia da semana e data → <b>on</b>: <i>on Monday, on the first of the month</i>.</li>" +
        "<li>Hora → <b>at</b>: <i>at 9 o'clock, at half eleven</i>.</li>" +
        "<li>Na Irlanda: <b>at the weekend</b>.</li></ul>",
      examples: [
        "I live in Cork, on Douglas Street.",
        "The class starts at 9 o'clock on Monday.",
        "I'm at the bus stop. The bus is late.",
        "The rent is due on the first of the month.",
        "It's very cold in January, especially at night.",
        "I'm on the bus now."
      ],
      pronunciation: "Em Cork, <b>grand</b> = ótimo, tudo certo. <b>Half eleven</b> = 11:30. As preposições são faladas fracas e rápidas: <i>at the</i> soa “ét-dhâ”, <i>on the</i> soa “ón-dhâ”. Não espere ouvir a palavra inteira.",
      phrases: [
        ["Does this bus go to the city centre?", "Esse ônibus vai para o centro?"],
        ["Where do I get off?", "Onde eu desço?"],
        ["I'm on my way.", "Estou a caminho."],
        ["See you at nine.", "Te vejo às nove."]
      ],
      vocab: [
        ["city centre", "centro da cidade", "I work in the city centre."],
        ["street", "rua", "I live on Barrack Street."],
        ["corner", "esquina", "The shop is on the corner."],
        ["bridge", "ponte", "Get off after the bridge."],
        ["get on", "subir (no ônibus)", "Get on the bus here."],
        ["get off", "descer (do ônibus)", "Get off at the next stop."],
        ["floor", "andar", "My flat is on the second floor."],
        ["morning", "manhã", "I study in the morning."],
        ["afternoon", "tarde", "I work in the afternoon."],
        ["evening", "noite (início)", "The shift is in the evening."],
        ["night", "noite", "The shop closes at night."],
        ["late", "atrasado, tarde", "The bus is late."],
        ["due", "com vencimento, previsto", "The rent is due on Friday."],
        ["half eleven", "onze e meia", "The last bus is at half eleven."]
      ],
      dialogue: {
        title: "Taking the bus to the English school",
        lines: [
          ["Luan", "Excuse me, does this bus go to the city centre?"],
          ["Driver", "It does, yeah. Where are you going?"],
          ["Luan", "To my English school. It's on Grand Parade."],
          ["Driver", "Grand Parade, grand. Get off at the stop after the bridge."],
          ["Luan", "Thanks! And what time is the last bus at night?"],
          ["Driver", "About half eleven. On Sundays it's at ten."],
          ["Luan", "Perfect. My class is at nine on Monday mornings."]
        ],
        questions: [
          ["Where is the English school?", ["On Grand Parade", "On Patrick Street", "At the bridge"], 0],
          ["Where does Luan get off?", ["At the stop after the bridge", "At the last stop", "Before the bridge"], 0],
          ["What time is the last bus (not Sunday)?", ["11:30", "10:30", "10:00"], 0],
          ["When is Luan's class?", ["At nine on Monday mornings", "At ten on Sundays", "At half eleven at night"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "My English class is ___ Tuesday ___ 10 a.m.", a: ["on", "at"], tag: "prep-time", ex: "Dia → <b>on</b>; hora → <b>at</b>." },
        { t: "fill", q: "I live ___ Cork, ___ Barrack Street.", a: ["in", "on"], tag: "prep-place", ex: "Cidade → <b>in</b>; rua → <b>on</b>." },
        { t: "fill", q: "I'm ___ the bus now.", a: ["on"], tag: "prep-place", ex: "Ônibus → <b>on</b> the bus." },
        { t: "fill", q: "The shop closes ___ night and opens ___ the morning.", a: ["at", "in"], tag: "prep-time", ex: "<b>at</b> night (exceção) / <b>in</b> the morning." },
        { t: "fill", q: "I was born ___ 1988.", a: ["in"], tag: "prep-time", ex: "Ano → <b>in</b>." },
        { t: "mc", q: "I'm ___ home today.", o: ["at", "in the", "on"], a: 0, tag: "prep-place", ex: "<b>at home</b>, sem the." },
        { t: "mc", q: "She lives ___ 25 Douglas Street.", o: ["at", "on", "in"], a: 0, tag: "prep-place", ex: "Endereço com número → <b>at</b>." },
        { t: "mc", q: "I'm ___ a taxi.", o: ["in", "on", "at"], a: 0, tag: "prep-place", ex: "Carro / táxi → <b>in</b>." },
        { t: "fix", q: "I work in Barra in Monday.", a: ["I work in Barra on Monday.", "I work in Barra on Mondays."], tag: "prep-time", ex: "Dia da semana → <b>on</b>." },
        { t: "fix", q: "See you in 9 o'clock.", a: ["See you at 9 o'clock.", "See you at nine o'clock."], tag: "prep-time" },
        { t: "fix", q: "I am in the home.", a: ["I am at home.", "I'm at home."], tag: "prep-place" },
        { t: "mc", q: "The rent is due ___ the first of the month.", o: ["on", "in", "at"], a: 0, tag: "prep-time", ex: "Data → <b>on</b>." },
        { t: "order", w: ["The", "class", "starts", "at", "nine", "on", "Monday."], tag: "prep-time" },
        { t: "lmc", say: "The doctor can see you on Thursday at half three.", q: "When is the appointment?", o: ["Thursday, 3:30", "Tuesday, 3:30", "Thursday, 2:30"], a: 0, tag: "listen", ex: "<b>Half three</b> = 3:30." },
        { t: "dict", say: "I'm at the bus stop.", a: ["I am at the bus stop."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I live in Cork, on Douglas Street.",
          "My class starts at nine on Monday.",
          "I'm at the bus stop.",
          "I'm on the bus now. I'm on my way.",
          "Does this bus go to the city centre?",
          "The rent is due on the first of the month."
        ],
        task: "Grave 30 segundos dizendo onde você mora, onde trabalha e como é seu horário: \"I live in... I work at... I start at... On Saturdays I...\""
      },
      writing: {
        prompt: "Escreva 6 frases sobre a sua semana usando in, on e at (pelo menos 2 de cada), misturando lugar e tempo.",
        min: 6,
        checks: [["Usou in", "\\bin\\b"], ["Usou on", "\\bon\\b"], ["Usou at", "\\bat\\b"], ["Usou dia da semana com on", "\\bon (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\\b"], ["Usou hora com at", "\\bat (\\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|half|noon|midnight|lunchtime)"]],
        avoid: [["Não usar \"in\" com dia da semana", "\\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)"], ["Não usar \"in\" com hora", "\\bin \\d+ ?(o'clock|am|pm|a\\.m|p\\.m)"], ["at home sem the", "\\b(in|at) the home\\b"]],
        model: "I live in Rio, on a quiet street. I work in Barra da Tijuca. I start work at nine and I finish at six. On Mondays and Wednesdays I have English class at seven. At the weekend I'm usually at home. In December I go to the beach with my family."
      },
      test: [
        { t: "fill", q: "I live ___ Ireland.", a: ["in"], tag: "prep-place" },
        { t: "fill", q: "The shop is ___ Patrick Street.", a: ["on"], tag: "prep-place" },
        { t: "fill", q: "See you ___ the bus stop.", a: ["at"], tag: "prep-place" },
        { t: "fill", q: "My birthday is ___ June.", a: ["in"], tag: "prep-time" },
        { t: "fill", q: "We have class ___ Wednesday.", a: ["on"], tag: "prep-time" },
        { t: "fill", q: "The film starts ___ eight o'clock.", a: ["at"], tag: "prep-time" },
        { t: "mc", q: "I usually study ___ the evening.", o: ["in", "on", "at"], a: 0, tag: "prep-time" },
        { t: "mc", q: "She's ___ work now.", o: ["at", "in the", "on"], a: 0, tag: "prep-place" },
        { t: "mc", q: "My flat is ___ the third floor.", o: ["on", "in", "at"], a: 0, tag: "prep-place" },
        { t: "mc", q: "I'm ___ the train.", o: ["on", "in", "at"], a: 0, tag: "prep-place" },
        { t: "fix", q: "The meeting is in Friday.", a: ["The meeting is on Friday."], tag: "prep-time" },
        { t: "fix", q: "I live in 12 Main Street.", a: ["I live at 12 Main Street."], tag: "prep-place" },
        { t: "fix", q: "It's cold in night.", a: ["It's cold at night.", "It is cold at night."], tag: "prep-time" },
        { t: "order", w: ["I'm", "at", "home", "on", "Sundays."], tag: "prep-place" },
        { t: "lmc", say: "The school is on Grand Parade, next to the library. Classes start at nine.", q: "Where is the school?", o: ["On Grand Parade", "In the library", "At nine"], a: 0, tag: "listen" },
        { t: "lmc", say: "The last bus is at half eleven.", q: "What time is the last bus?", o: ["11:30", "10:30", "11:00"], a: 0, tag: "listen" },
        { t: "dict", say: "I live in Cork.", tag: "listen" },
        { t: "dict", say: "Get off at the next stop.", tag: "listen" }
      ]
    },

    /* ===================== A1.6 CAN / CAN'T ===================== */
    {
      title: "Can / can't: ability and requests",
      goal: "Dizer o que você sabe ou consegue fazer, pedir coisas e ajuda de forma educada na rua, na loja e no trabalho.",
      grammar:
        "<h2>Can: saber, conseguir, poder</h2>" +
        "<p><b>Can</b> é igual para todas as pessoas (sem -s) e o verbo depois fica na forma básica (sem <i>to</i>).</p>" +
        '<div class="table-wrap"><table><tr><th>Afirmativa</th><th>Negativa</th><th>Pergunta</th></tr>' +
        "<tr><td>I / He / They <b>can</b> swim.</td><td>She <b>can't</b> (cannot) drive.</td><td><b>Can</b> you speak Irish?</td></tr></table></div>" +
        "<h3>Três usos</h3><ul>" +
        "<li><b>Habilidade</b>: <i>I can ride a motorcycle. I can't cook very well.</i></li>" +
        "<li><b>Permissão</b>: <i>Can I sit here? You can't park here.</i></li>" +
        "<li><b>Pedidos</b>: <i>Can I have a coffee, please? Can you help me?</i></li></ul>" +
        "<h3>Pedidos educados</h3><ul>" +
        "<li><b>Can I have...?</b> / <b>Can I get...?</b> (muito comum em cafés na Irlanda) → para pedir algo para você.</li>" +
        "<li><b>Could you...?</b> → mais educado, para pedir que alguém faça algo: <i>Could you repeat that, please?</i></li>" +
        "<li>Sempre com <b>please</b>. Resposta: <i>Sure! / Of course. / No problem. / Sorry, I can't.</i></li></ul>" +
        "<h3>Erros a evitar</h3><ul><li><i>He can <b>speak</b></i> (nunca “he cans”, “he can speaks” ou “can to speak”).</li>" +
        "<li>Respostas curtas: <b>Yes, I can. / No, I can't.</b></li></ul>",
      examples: [
        "I can ride a motorcycle, but I can't drive a truck.",
        "Can I have a cappuccino, please?",
        "Could you speak more slowly, please?",
        "Can you help me? I'm lost.",
        "She can speak three languages.",
        "You can't smoke here."
      ],
      pronunciation: "Na afirmativa, <b>can</b> é fraco: “I can swim” soa “ai kân suim”. Na negativa, <b>can't</b> é forte e longo. No sotaque irlandês/britânico <b>can't</b> soa “kánt” (com a aberto). Dica: se a palavra soou forte, provavelmente é <b>can't</b>.",
      phrases: [
        ["Can I have a coffee, please?", "Pode me ver um café?"],
        ["Can I get a sandwich, please?", "Me vê um sanduíche?"],
        ["Could you help me, please?", "Você poderia me ajudar?"],
        ["Can I pay by card?", "Posso pagar com cartão?"],
        ["Sorry, I can't.", "Desculpe, não posso."]
      ],
      vocab: [
        ["swim", "nadar", "I can swim."],
        ["drive", "dirigir (carro)", "Can you drive?"],
        ["ride", "andar de (moto, bicicleta)", "I can ride a motorcycle."],
        ["cook", "cozinhar", "He can cook very well."],
        ["speak", "falar (idioma)", "She can speak Spanish."],
        ["help", "ajudar", "Can you help me?"],
        ["pay by card", "pagar com cartão", "Can I pay by card?"],
        ["cash", "dinheiro vivo", "Sorry, cash only."],
        ["borrow", "pegar emprestado", "Can I borrow your pen?"],
        ["lost", "perdido", "Sorry, I'm lost."],
        ["sit", "sentar", "Can I sit here?"],
        ["open", "abrir", "Could you open the window?"],
        ["close", "fechar", "Can you close the door?"],
        ["of course", "claro", "Of course you can."]
      ],
      dialogue: {
        title: "At a café on Oliver Plunkett Street",
        lines: [
          ["Barista", "Hiya, what can I get you?"],
          ["Luan", "Hi. Can I have a large cappuccino, please?"],
          ["Barista", "Sure. Anything else?"],
          ["Luan", "Can I get a ham and cheese sandwich too?"],
          ["Barista", "No problem. Eat in or take away?"],
          ["Luan", "Take away, please. Can I pay by card?"],
          ["Barista", "You can, yeah. That's nine euro fifty."],
          ["Luan", "Sorry, could you say that again?"],
          ["Barista", "Nine fifty. Tap your card there. Thanks a million!"]
        ],
        questions: [
          ["What does Luan order to drink?", ["A large cappuccino", "A small coffee", "A tea"], 0],
          ["Does he eat at the café?", ["No, it's take away.", "Yes, he eats in.", "He doesn't say."], 0],
          ["How does he pay?", ["By card", "In cash", "He doesn't pay"], 0],
          ["How much is it?", ["€9.50", "€5.90", "€19.50"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "She ___ speak Portuguese.", o: ["can", "cans", "can to"], a: 0, tag: "can", ex: "<b>can</b> é igual para todos e não leva to." },
        { t: "mc", q: "Choose the correct sentence.", o: ["He can drive.", "He can drives.", "He cans drive."], a: 0, tag: "can", ex: "Depois de can, verbo básico: <b>can drive</b>." },
        { t: "fill", q: "I can swim, but I ___ cook. (negativa)", a: [["can't", "cannot", "can not"]], tag: "can" },
        { t: "fill", q: "___ I have a coffee, please?", a: ["Can"], tag: "can-req" },
        { t: "fill", q: "___ you speak more slowly, please? (mais educado)", a: ["Could"], tag: "can-req" },
        { t: "mc", q: "Can you ride a bike? (short answer: yes)", o: ["Yes, I can.", "Yes, I do.", "Yes, I can ride."], a: 0, tag: "can" },
        { t: "fix", q: "She can to speak English.", a: ["She can speak English."], tag: "can", ex: "Sem <b>to</b> depois de can." },
        { t: "fix", q: "Can you helps me?", a: ["Can you help me?"], tag: "can" },
        { t: "mc", q: "You want a sandwich in a café. You say:", o: ["Can I get a sandwich, please?", "I want sandwich.", "Give me a sandwich."], a: 0, tag: "can-req", ex: "Educado e natural: <b>Can I get / Can I have</b>... please?" },
        { t: "mc", q: "You didn't understand the price. You say:", o: ["Sorry, could you say that again?", "What?", "Repeat."], a: 0, tag: "can-req" },
        { t: "order", w: ["Can", "I", "pay", "by", "card?"], tag: "can-req" },
        { t: "order", w: ["Could", "you", "help", "me,", "please?"], tag: "can-req" },
        { t: "lmc", say: "I can speak English and Spanish, but I can't speak Irish.", q: "Which language can't he speak?", o: ["Irish", "Spanish", "English"], a: 0, tag: "listen" },
        { t: "dict", say: "Can I have a cappuccino, please?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Can I have a large cappuccino, please?",
          "Can I pay by card?",
          "Could you say that again, please?",
          "I can ride a motorcycle.",
          "I can't speak Irish.",
          "Could you help me, please? I'm lost."
        ],
        task: "Grave um pedido completo num café: cumprimente, peça uma bebida e algo para comer, diga se é para levar e pergunte se pode pagar com cartão."
      },
      writing: {
        prompt: "Escreva 5 frases: 3 sobre o que você pode/sabe e não sabe fazer (I can... / I can't...) e 2 pedidos educados que você usaria em Cork (Can I...? / Could you...?).",
        min: 5,
        checks: [["Usou I can", "\\bI can [a-z]+"], ["Usou can't / cannot", "\\b(can't|cannot|can not)\\b"], ["Fez um pedido com Can I...? ou Could you...?", "\\b(can i|could you|can you)\\b[^?]*\\?"], ["Usou please", "\\bplease\\b"]],
        avoid: [["Não usar \"can to\"", "\\bcan to\\b"], ["Não usar verbo com -s depois de can", "\\bcan (speaks|drives|swims|cooks|rides|helps)\\b"]],
        model: "I can ride a motorcycle and I can speak Portuguese. I can cook a little. I can't swim very well. Can I have a coffee, please? Could you speak more slowly, please?"
      },
      test: [
        { t: "fill", q: "My wife ___ speak English very well.", a: ["can"], tag: "can" },
        { t: "fill", q: "Sorry, I ___ come tomorrow. I work. (negativa)", a: [["can't", "cannot", "can not"]], tag: "can" },
        { t: "fill", q: "___ I sit here?", a: ["Can"], tag: "can-req" },
        { t: "mc", q: "Choose the correct sentence.", o: ["Can you speak Irish?", "Do you can speak Irish?", "Can you to speak Irish?"], a: 0, tag: "can" },
        { t: "mc", q: "Choose the correct sentence.", o: ["He can't cook.", "He doesn't can cook.", "He can't cooks."], a: 0, tag: "can" },
        { t: "mc", q: "Can she drive? (short answer: no)", o: ["No, she can't.", "No, she doesn't.", "No, she isn't."], a: 0, tag: "can" },
        { t: "mc", q: "Most polite way to ask for help:", o: ["Could you help me, please?", "Help me.", "You help me?"], a: 0, tag: "can-req" },
        { t: "mc", q: "You want to pay with your card:", o: ["Can I pay by card?", "Can I pay with the card of me?", "I can pay card?"], a: 0, tag: "can-req" },
        { t: "fix", q: "I can to swim.", a: ["I can swim."], tag: "can" },
        { t: "fix", q: "She cans drive.", a: ["She can drive."], tag: "can" },
        { t: "fix", q: "Can you repeats, please?", a: ["Can you repeat, please?", "Can you repeat please?"], tag: "can" },
        { t: "order", w: ["Can", "I", "borrow", "your", "pen?"], tag: "can-req" },
        { t: "order", w: ["I", "can't", "drive", "a", "car."], tag: "can" },
        { t: "lmc", say: "Sorry, we can't take cards today. It's cash only.", q: "How can you pay today?", o: ["In cash", "By card", "Online"], a: 0, tag: "listen" },
        { t: "lmc", say: "Hiya, what can I get you?", q: "Where are you, probably?", o: ["In a café or shop", "At the doctor", "At the bank"], a: 0, tag: "listen" },
        { t: "dict", say: "Could you help me, please?", tag: "listen" },
        { t: "dict", say: "I can't speak Irish.", a: ["I cannot speak Irish."], tag: "listen" }
      ]
    },

    /* ===================== A1.7 NUMBERS, PRICES, TIME, DATES ===================== */
    {
      title: "Numbers, prices, times and dates",
      goal: "Entender e dizer números, preços em euro, horas e datas: no supermercado, no horário de ônibus e ao marcar compromissos.",
      grammar:
        "<h2>Números que você vai ouvir todo dia</h2>" +
        "<p><b>13 thirteen</b> × <b>30 thirty</b> · <b>14 fourteen</b> × <b>40 forty</b> · <b>15 fifteen</b> × <b>50 fifty</b>. Nos números -teen a força vai no fim (thir<b>TEEN</b>); nas dezenas, no começo (<b>THIR</b>ty).</p>" +
        "<p>Centenas: <b>120 = a hundred and twenty</b> · <b>750 = seven hundred and fifty</b> · <b>1,200 = one thousand two hundred</b> (ou twelve hundred).</p>" +
        "<h3>Preços (euro)</h3><ul>" +
        "<li><b>€4.50</b> = four euro fifty (ou four fifty). Na Irlanda é comum dizer <b>euro</b> sem -s.</li>" +
        "<li><b>€0.80</b> = eighty cent. <b>€12.99</b> = twelve ninety-nine.</li>" +
        "<li>Perguntar: <b>How much is it?</b> (um) / <b>How much are they?</b> (vários).</li></ul>" +
        "<h3>Horas</h3>" +
        '<div class="table-wrap"><table><tr><th>Hora</th><th>Formal / digital</th><th>Como se fala na rua</th></tr>' +
        "<tr><td>9:00</td><td>nine o'clock</td><td>nine</td></tr><tr><td>9:15</td><td>nine fifteen</td><td>quarter past nine</td></tr>" +
        "<tr><td>9:30</td><td>nine thirty</td><td>half past nine / <b>half nine</b></td></tr><tr><td>9:45</td><td>nine forty-five</td><td>quarter to ten</td></tr>" +
        "<tr><td>9:10</td><td>nine ten</td><td>ten past nine</td></tr><tr><td>9:50</td><td>nine fifty</td><td>ten to ten</td></tr></table></div>" +
        "<p><b>half nine</b> = 9:30 (meia hora <b>depois</b> das nove). <b>a.m.</b> = manhã, <b>p.m.</b> = tarde/noite. Perguntar: <b>What time is it?</b> / <b>What time does it start?</b></p>" +
        "<h3>Datas</h3><ul><li>Ordinais: 1st <b>first</b>, 2nd <b>second</b>, 3rd <b>third</b>, 4th fourth, 5th <b>fifth</b>, 12th <b>twelfth</b>, 20th twentieth, 21st twenty-first.</li>" +
        "<li>Na Irlanda a data é escrita <b>dia/mês/ano</b>: 05/03/2027 = 5 March. Fala-se: <b>the fifth of March</b>.</li>" +
        "<li>Meses e dias sempre com maiúscula: <b>January, Monday</b>.</li></ul>",
      examples: [
        "How much is it? It's four euro fifty.",
        "The rent is seven hundred and fifty euro a month.",
        "The bus leaves at quarter past eight.",
        "My class finishes at half twelve.",
        "My birthday is on the twelfth of May.",
        "What's your phone number? It's 087 345 6789."
      ],
      pronunciation: "Números de telefone são ditos um a um: 087 = “oh eight seven”. O zero vira <b>oh</b>. Números repetidos: 55 = <b>double five</b>. Em Cork você ouvirá “half eight” (8:30), nunca “half to eight”.",
      phrases: [
        ["How much is it?", "Quanto custa?"],
        ["How much are they?", "Quanto custam?"],
        ["What time is it?", "Que horas são?"],
        ["What's the date today?", "Que dia é hoje?"],
        ["Do you have a receipt?", "Tem recibo/nota?"]
      ],
      vocab: [
        ["thirteen", "treze (13)", "Bus thirteen."],
        ["thirty", "trinta (30)", "It's thirty euro."],
        ["fifteen", "quinze (15)", "It's fifteen minutes away."],
        ["fifty", "cinquenta (50)", "Fifty cent, please."],
        ["hundred", "cem", "Three hundred euro."],
        ["thousand", "mil", "A thousand euro a month."],
        ["price", "preço", "The price is good."],
        ["cheap", "barato", "Lidl is cheap."],
        ["expensive", "caro", "Rent in Cork is expensive."],
        ["receipt", "recibo, nota fiscal", "Can I have a receipt?"],
        ["change", "troco", "Here's your change."],
        ["quarter past", "e quinze", "It's quarter past nine."],
        ["half past", "e meia", "It's half past six."],
        ["quarter to", "quinze para", "It's quarter to ten."]
      ],
      dialogue: {
        title: "At the supermarket and the bus timetable",
        lines: [
          ["Cashier", "Hiya. Do you need a bag?"],
          ["Luan", "Yes, please. How much is it?"],
          ["Cashier", "Twenty-two cent. So that's eighteen euro forty altogether."],
          ["Luan", "Eighteen forty? Here's twenty."],
          ["Cashier", "Thanks. One sixty change. Do you want the receipt?"],
          ["Luan", "Yes, please. Sorry, what time do you close tonight?"],
          ["Cashier", "We close at ten, and we open at eight in the morning."],
          ["Luan", "Great. And the 216 bus, does it leave at quarter to?"],
          ["Cashier", "I think it's at ten to, but check the app."]
        ],
        questions: [
          ["How much is the total?", ["€18.40", "€80.40", "€18.14"], 0],
          ["How much change does Luan get?", ["€1.60", "€6.10", "€1.16"], 0],
          ["What time does the shop close?", ["At ten", "At eight", "At quarter to ten"], 0],
          ["When does the cashier think the bus leaves?", ["At ten to the hour", "At quarter to the hour", "At half past"], 0]
        ]
      },
      practice: [
        { t: "lmc", say: "It's thirteen euro.", q: "How much is it?", o: ["€13", "€30", "€3"], a: 0, tag: "num", ex: "thir<b>TEEN</b> (força no fim) = 13. <b>THIR</b>ty = 30." },
        { t: "lmc", say: "That's fifty euro, please.", q: "How much?", o: ["€50", "€15", "€5"], a: 0, tag: "num" },
        { t: "mc", q: "9:30 in Ireland is often said:", o: ["half nine", "half ten", "nine and half"], a: 0, tag: "time", ex: "<b>half nine</b> = 9:30." },
        { t: "mc", q: "10:45 =", o: ["quarter to eleven", "quarter past ten", "quarter to ten"], a: 0, tag: "time" },
        { t: "mc", q: "8:15 =", o: ["quarter past eight", "quarter to eight", "eight and quarter"], a: 0, tag: "time" },
        { t: "mc", q: "€4.50 =", o: ["four euro fifty", "four fifty euros cent", "four and fifty"], a: 0, tag: "price" },
        { t: "fill", q: "How much ___ these apples?", a: ["are"], tag: "price", ex: "Plural (apples) → <b>How much are</b>...?" },
        { t: "fill", q: "My birthday is ___ the twelfth of May.", a: ["on"], tag: "date", ex: "Data → <b>on</b>." },
        { t: "mc", q: "3rd =", o: ["third", "threeth", "three"], a: 0, tag: "date" },
        { t: "mc", q: "05/03/2027 in Ireland is:", o: ["the fifth of March", "the third of May", "May third"], a: 0, tag: "date", ex: "Na Irlanda: dia/mês/ano." },
        { t: "fix", q: "My birthday is in 5 of march.", a: ["My birthday is on the fifth of March.", "My birthday is on 5 March.", "My birthday is on the 5th of March."], cs: false, tag: "date" },
        { t: "dict", say: "How much is it?", tag: "price" },
        { t: "lmc", say: "The next bus is at twenty past six.", q: "What time is the next bus?", o: ["6:20", "5:40", "6:02"], a: 0, tag: "time" },
        { t: "lmc", say: "My number is oh eight seven, double four, five six, nine one two.", q: "What is the number?", o: ["087 445 6912", "087 4 5 6912", "870 445 6912"], a: 0, tag: "num", ex: "<b>double four</b> = 44, <b>oh</b> = 0." }
      ],
      speaking: {
        sentences: [
          "How much is it?",
          "It's eighteen euro forty.",
          "The bus leaves at quarter past eight.",
          "My class finishes at half twelve.",
          "My birthday is on the twelfth of May.",
          "Can I have a receipt, please?"
        ],
        task: "Leia em voz alta: seu número de telefone (dígito por dígito), sua data de aniversário, o horário em que você acorda e o preço de 3 coisas que você compra (ex: a coffee is three euro fifty)."
      },
      writing: {
        prompt: "Escreva 5 frases sobre horários e preços da sua vida: a que horas você acorda, começa e termina o trabalho, quando é seu aniversário e quanto custam 2 coisas.",
        min: 5,
        checks: [["Usou uma hora com at", "\\bat (\\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|half|quarter)"], ["Usou um preço (euro)", "euro|€"], ["Data com on", "\\bon the \\w+ of \\w+|\\bon \\d+(st|nd|rd|th)?( of)? [A-Z]?[a-z]+"], ["Mês com maiúscula", "\\b(January|February|March|April|May|June|July|August|September|October|November|December)\\b"]],
        avoid: [["Mês com minúscula", "\\b(january|february|march|april|june|july|august|september|october|november|december)\\b", ""]],
        model: "I wake up at half six. I start work at nine and I finish at six. My birthday is on the twelfth of May. A coffee in Rio is about two euro. In Cork, a coffee is three euro fifty."
      },
      test: [
        { t: "lmc", say: "It's fourteen euro.", q: "How much?", o: ["€14", "€40", "€4"], a: 0, tag: "num" },
        { t: "lmc", say: "The rent is seven hundred and fifty a month.", q: "How much is the rent?", o: ["€750", "€715", "€570"], a: 0, tag: "num" },
        { t: "lmc", say: "We open at half eight.", q: "What time do they open?", o: ["8:30", "7:30", "8:00"], a: 0, tag: "time" },
        { t: "lmc", say: "The train leaves at quarter to five.", q: "What time?", o: ["4:45", "5:15", "5:45"], a: 0, tag: "time" },
        { t: "mc", q: "7:15 =", o: ["quarter past seven", "quarter to seven", "seven quarter"], a: 0, tag: "time" },
        { t: "mc", q: "11:50 =", o: ["ten to twelve", "ten past eleven", "ten to eleven"], a: 0, tag: "time" },
        { t: "mc", q: "€2.99 =", o: ["two ninety-nine", "two and ninety-nine cents euro", "twenty-nine nine"], a: 0, tag: "price" },
        { t: "mc", q: "21st =", o: ["twenty-first", "twenty-oneth", "twenty-one"], a: 0, tag: "date" },
        { t: "mc", q: "Choose the correct question.", o: ["How much are the shoes?", "How much is the shoes?", "How many is the shoes?"], a: 0, tag: "price" },
        { t: "fill", q: "My appointment is ___ Monday ___ quarter past ten.", a: ["on", "at"], tag: "date" },
        { t: "fill", q: "What ___ is it? It's half three.", a: ["time"], tag: "time" },
        { t: "fix", q: "My birthday is in july.", a: ["My birthday is in July."], cs: true, tag: "date" },
        { t: "dict", say: "What time is it?", tag: "time" },
        { t: "dict", say: "It's quarter past nine.", a: ["It is quarter past nine.", "It's a quarter past nine."], tag: "time" },
        { t: "lmc", say: "That's thirty-three euro sixty, please.", q: "How much?", o: ["€33.60", "€13.60", "€30.36"], a: 0, tag: "price" },
        { t: "lmc", say: "Your interview is on the third of February.", q: "When is the interview?", o: ["3 February", "13 February", "3 November"], a: 0, tag: "date" }
      ]
    },

    /* ===================== A1.8 PRESENT CONTINUOUS ===================== */
    {
      title: "Present Continuous: right now",
      goal: "Dizer o que está acontecendo agora: ao telefone, por mensagem, ou descrevendo o que você vê.",
      grammar:
        "<h2>Present Continuous: am / is / are + verbo-ing</h2>" +
        "<p>Use para o que está acontecendo <b>agora</b>, neste momento, ou nestes dias.</p>" +
        '<div class="table-wrap"><table><tr><th>Sujeito</th><th>Afirmativa</th><th>Negativa</th><th>Pergunta</th></tr>' +
        "<tr><td>I</td><td>I'm <b>working</b></td><td>I'm not working</td><td>Am I working?</td></tr>" +
        "<tr><td>You / We / They</td><td>You're <b>waiting</b></td><td>You aren't waiting</td><td>Are you waiting?</td></tr>" +
        "<tr><td>He / She / It</td><td>She's <b>studying</b></td><td>She isn't studying</td><td>Is it raining?</td></tr></table></div>" +
        "<h3>Como formar o -ing</h3><ul>" +
        "<li>Maioria: <b>+ing</b> → work<b>ing</b>, eat<b>ing</b>, study<b>ing</b></li>" +
        "<li>Termina em -e: tira o e → mak<b>ing</b>, com<b>ing</b>, driv<b>ing</b></li>" +
        "<li>Consoante-vogal-consoante curta: dobra → si<b>tt</b>ing, ru<b>nn</b>ing, swi<b>mm</b>ing, ge<b>tt</b>ing</li></ul>" +
        "<h3>Agora × sempre</h3>" +
        '<div class="table-wrap"><table><tr><th>Present Simple (rotina)</th><th>Present Continuous (agora)</th></tr>' +
        "<tr><td>I <b>work</b> in Barra. (sempre)</td><td>I'm <b>working</b> from home today.</td></tr>" +
        "<tr><td>It <b>rains</b> a lot in Cork.</td><td>It's <b>raining</b> now.</td></tr>" +
        "<tr><td>Palavras: every day, usually, always</td><td>Palavras: now, right now, today, at the moment</td></tr></table></div>" +
        "<p>Atenção: <b>nunca esqueça o am/is/are</b>: <i>I'm waiting</i> (não “I waiting”).</p>" +
        "<p>Alguns verbos de estado quase nunca usam -ing: <b>like, love, want, need, know, understand</b>. Diga <i>I <b>want</b> a coffee</i>, <i>I <b>understand</b></i>.</p>",
      examples: [
        "I'm waiting for the bus.",
        "I'm on my way. I'm coming!",
        "It's raining again.",
        "What are you doing? I'm cooking dinner.",
        "She isn't working today. She's sick.",
        "We're living in Douglas at the moment."
      ],
      pronunciation: "O -ing muitas vezes soa “-in”: <i>What are you doin'?</i>. <b>What are you</b> vira “uó-tâ-iu”. Em Cork: <b>What are you up to?</b> = O que você está fazendo? Resposta: <i>Not much, just chilling.</i>",
      phrases: [
        ["I'm on my way.", "Estou a caminho."],
        ["I'm running late, sorry.", "Estou atrasado, desculpe."],
        ["What are you up to?", "O que você está fazendo?"],
        ["I'm just looking, thanks.", "Só estou olhando, obrigado (em loja)."],
        ["I'm waiting for the bus.", "Estou esperando o ônibus."]
      ],
      vocab: [
        ["wait for", "esperar", "I'm waiting for the bus."],
        ["now", "agora", "I'm busy now."],
        ["at the moment", "no momento", "She's working at the moment."],
        ["on my way", "a caminho", "I'm on my way."],
        ["running late", "atrasado", "Sorry, I'm running late."],
        ["rain", "chover, chuva", "It's raining."],
        ["busy", "ocupado", "I'm busy right now."],
        ["look for", "procurar", "I'm looking for a room."],
        ["sick", "doente", "He's sick today."],
        ["cook", "cozinhar", "I'm cooking dinner."],
        ["call", "ligar", "Can I call you later?"],
        ["later", "mais tarde", "Talk to you later."],
        ["traffic", "trânsito", "The traffic is terrible."],
        ["just looking", "só olhando", "I'm just looking, thanks."]
      ],
      dialogue: {
        title: "A phone call with a housemate",
        lines: [
          ["Aoife", "Hi Luan! Where are you? We're waiting for you at the pub."],
          ["Luan", "Sorry, Aoife! I'm on my way. I'm on the bus now."],
          ["Aoife", "Grand. Is it raining there?"],
          ["Luan", "Yes, it's raining a lot and the traffic is terrible."],
          ["Aoife", "No worries. Sean and Maria are here. They're having dinner."],
          ["Luan", "Great. What are you doing?"],
          ["Aoife", "I'm watching the match. Cork are winning!"],
          ["Luan", "Brilliant! See you in fifteen minutes."]
        ],
        questions: [
          ["Where is Luan?", ["On the bus", "At the pub", "At home"], 0],
          ["What's the weather like?", ["It's raining.", "It's sunny.", "It's snowing."], 0],
          ["What are Sean and Maria doing?", ["Having dinner", "Watching the match", "Waiting for the bus"], 0],
          ["When will Luan arrive?", ["In fifteen minutes", "In fifty minutes", "Tomorrow"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I ___ waiting for the bus.", a: ["am"], tag: "pc", ex: "Present Continuous precisa do <b>am/is/are</b>." },
        { t: "fill", q: "It ___ raining now.", a: ["is"], tag: "pc" },
        { t: "fill", q: "They are ___ dinner now. (have)", a: ["having"], tag: "pc", ex: "have → tira o e → <b>having</b>." },
        { t: "fill", q: "She's ___ in the pool. (swim)", a: ["swimming"], tag: "pc", ex: "swim → dobra o m → <b>swimming</b>." },
        { t: "fill", q: "We ___ working today. (negativa)", a: [["aren't", "are not"]], tag: "pc" },
        { t: "mc", q: "Choose the correct sentence.", o: ["I'm waiting for you.", "I waiting for you.", "I'm wait for you."], a: 0, tag: "pc" },
        { t: "mc", q: "Look! It ___.", o: ["is raining", "rains", "raining"], a: 0, tag: "pc-vs-ps", ex: "Agora (Look!) → <b>is raining</b>." },
        { t: "mc", q: "I ___ in sales. It's my job.", o: ["work", "am working", "working"], a: 0, tag: "pc-vs-ps", ex: "Profissão / rotina → Present Simple: <b>I work</b>." },
        { t: "mc", q: "I ___ a coffee, please.", o: ["want", "am wanting", "wanting"], a: 0, tag: "pc-vs-ps", ex: "<b>want</b> é verbo de estado: não usa -ing." },
        { t: "fix", q: "What you are doing?", a: ["What are you doing?"], tag: "pc", ex: "Pergunta: <b>are</b> antes de you." },
        { t: "fix", q: "He is work now.", a: ["He is working now.", "He's working now."], tag: "pc" },
        { t: "order", w: ["Sorry,", "I'm", "running", "late."], tag: "pc" },
        { t: "order", w: ["Are", "you", "looking", "for", "a", "room?"], tag: "pc" },
        { t: "lmc", say: "Hi, I can't talk now. I'm driving. I'll call you later.", q: "What is the person doing?", o: ["Driving", "Cooking", "Working"], a: 0, tag: "listen" },
        { t: "dict", say: "I'm on my way.", a: ["I am on my way."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "Sorry, I'm on my way. I'm on the bus now.",
          "It's raining and the traffic is terrible.",
          "What are you doing?",
          "I'm waiting for the bus.",
          "I'm looking for a room in Cork.",
          "I'm just looking, thanks."
        ],
        task: "Imagine que um amigo liga e pergunta \"What are you up to?\". Grave 30 segundos dizendo onde você está, o que está fazendo, como está o tempo e o que as pessoas perto de você estão fazendo."
      },
      writing: {
        prompt: "Mande uma mensagem (5 frases) para um amigo em Cork dizendo o que você está fazendo agora, onde está, como está o tempo e o que outras pessoas estão fazendo.",
        min: 5,
        checks: [["Usou I'm + -ing", "\\b(I'm|I am) (\\w+ )?\\w+ing\\b"], ["Usou he/she/they/it + is/are + -ing", "\\b(he's|she's|it's|they're|is|are) (\\w+ )?\\w+ing\\b"], ["Usou now / at the moment / today", "\\b(now|at the moment|today|right now)\\b"]],
        avoid: [["Não esquecer am/is/are (I waiting)", "\\b(I|he|she|we|they) (\\w+ing)\\b", ""], ["Não usar want/like/need com -ing", "\\b(wanting|liking|needing|knowing|understanding)\\b"]],
        model: "Hi Aoife! I'm at home now. I'm studying English and drinking a coffee. It's raining a lot today. My wife is cooking dinner and my son is playing video games. What are you doing?"
      },
      test: [
        { t: "fill", q: "We ___ waiting for you.", a: ["are"], tag: "pc" },
        { t: "fill", q: "Look, the bus ___ coming!", a: ["is"], tag: "pc" },
        { t: "fill", q: "I'm ___ a room in Douglas. (look for)", a: ["looking for"], tag: "pc" },
        { t: "fill", q: "He's ___ to work now. (drive)", a: ["driving"], tag: "pc" },
        { t: "fill", q: "She ___ working today. She's sick. (negativa)", a: [["isn't", "is not"]], tag: "pc" },
        { t: "mc", q: "Choose the correct sentence.", o: ["What are you doing?", "What you doing are?", "What do you doing?"], a: 0, tag: "pc" },
        { t: "mc", q: "Choose the correct sentence.", o: ["It's raining now.", "It raining now.", "It rains now."], a: 0, tag: "pc" },
        { t: "mc", q: "My wife ___ in an office. (job)", o: ["works", "is working now", "working"], a: 0, tag: "pc-vs-ps" },
        { t: "mc", q: "Shh! The baby ___.", o: ["is sleeping", "sleeps", "sleep"], a: 0, tag: "pc-vs-ps" },
        { t: "mc", q: "I ___ what you mean.", o: ["understand", "am understanding", "understanding"], a: 0, tag: "pc-vs-ps" },
        { t: "fix", q: "I waiting for the bus.", a: ["I am waiting for the bus.", "I'm waiting for the bus."], tag: "pc" },
        { t: "fix", q: "They are siting in the park.", a: ["They are sitting in the park.", "They're sitting in the park."], tag: "pc" },
        { t: "fix", q: "Are you work today?", a: ["Are you working today?"], tag: "pc" },
        { t: "order", w: ["What", "are", "you", "up", "to?"], tag: "pc" },
        { t: "order", w: ["She's", "not", "working", "at", "the", "moment."], a: ["She's not working at the moment."], tag: "pc" },
        { t: "lmc", say: "Sorry I'm late. I'm stuck in traffic on the South Link.", q: "Why is the person late?", o: ["Traffic", "The rain", "The bus didn't come"], a: 0, tag: "listen" },
        { t: "dict", say: "It's raining again.", a: ["It is raining again."], tag: "listen" },
        { t: "dict", say: "What are you doing?", tag: "listen" }
      ]
    },

    /* ===================== A1.9 THIS / THAT, ARTICLES, PLURALS (CLOTHES) ===================== */
    {
      title: "Shopping for clothes: this / that, a / the, plurals",
      goal: "Comprar roupas e coisas numa loja: apontar (this, that), perguntar preço e tamanho, e usar a / an / the e plurais corretamente.",
      grammar:
        "<h2>this / that / these / those</h2>" +
        '<div class="table-wrap"><table><tr><th></th><th>perto de mim</th><th>longe de mim</th></tr>' +
        "<tr><td><b>1 coisa</b></td><td><b>this</b> jacket</td><td><b>that</b> jacket</td></tr>" +
        "<tr><td><b>2 ou mais</b></td><td><b>these</b> shoes</td><td><b>those</b> shoes</td></tr></table></div>" +
        "<p><i>How much is <b>this</b> scarf? How much are <b>those</b> boots?</i> Plural sempre com <b>are</b>.</p>" +
        "<h2>a / an / the</h2><ul>" +
        "<li><b>a / an</b> = um, uma, primeira vez que você fala da coisa: <i>I need <b>a</b> jacket.</i> (<b>an</b> antes de som de vogal: an umbrella, an hour)</li>" +
        "<li><b>the</b> = a coisa específica, que os dois já sabem qual é: <i>Can I try on <b>the</b> blue jacket?</i></li>" +
        "<li>Coisas únicas: <b>the</b> city centre, <b>the</b> sun, <b>the</b> bus station.</li>" +
        "<li>Sem artigo para falar em geral: <i>I like jeans. Clothes are expensive in Ireland.</i></li></ul>" +
        "<h2>Plurals</h2><ul>" +
        "<li>Regra: <b>+s</b> (shirt → shirts) · <b>+es</b> depois de -s, -sh, -ch, -x (dress → dresses, watch → watches)</li>" +
        "<li>consoante + y → <b>ies</b> (city → cities) · -f → <b>ves</b> (scarf → scarves)</li>" +
        "<li>Irregulares: man → <b>men</b> · woman → <b>women</b> · child → <b>children</b> · person → <b>people</b> · foot → <b>feet</b> · tooth → <b>teeth</b></li>" +
        "<li>Sempre plural: <b>jeans, trousers, shorts, glasses</b> → <i>These jeans <b>are</b> nice.</i> Para contar: <i>a pair of jeans</i>.</li></ul>" +
        "<h3>Cores e tamanho</h3><p>A cor vem <b>antes</b> da coisa: <i>a <b>black</b> jacket, <b>blue</b> jeans</i>. Tamanho: <i>What size are you? I'm a medium. Do you have this in a large?</i></p>",
      examples: [
        "How much is this jacket?",
        "How much are those boots?",
        "Can I try on the black one?",
        "These jeans are too small. Do you have them in a larger size?",
        "I need a warm coat and an umbrella.",
        "There are a lot of people in the shop today."
      ],
      pronunciation: "<b>this</b> (i curto) × <b>these</b> (i longo, “dhiiz”). <b>th</b> com a língua entre os dentes. Na loja: <b>Are you alright there?</b> = Posso ajudar? Resposta: <b>I'm just looking, thanks.</b> Provador = <b>fitting room</b>.",
      phrases: [
        ["Can I try this on?", "Posso provar?"],
        ["Where are the fitting rooms?", "Onde fica o provador?"],
        ["Do you have this in a medium?", "Tem esse em M?"],
        ["It's too big. / It's too small.", "Ficou grande. / Ficou pequeno."],
        ["I'll take it.", "Vou levar."]
      ],
      vocab: [
        ["jacket", "jaqueta", "This jacket is warm."],
        ["coat", "casaco", "You need a coat in Cork."],
        ["jumper", "suéter, blusa de lã (Irl/UK)", "A wool jumper."],
        ["jeans", "calça jeans", "These jeans are nice."],
        ["trousers", "calça (social)", "Black trousers for work."],
        ["shoes", "sapatos", "Those shoes are expensive."],
        ["boots", "botas", "Waterproof boots."],
        ["scarf", "cachecol", "A green scarf."],
        ["umbrella", "guarda-chuva", "Always take an umbrella!"],
        ["size", "tamanho", "What size are you?"],
        ["try on", "provar (roupa)", "Can I try it on?"],
        ["black", "preto", "A black coat."],
        ["grey", "cinza", "A grey jumper."],
        ["waterproof", "impermeável", "Is this jacket waterproof?"]
      ],
      dialogue: {
        title: "Buying a coat on Patrick Street",
        lines: [
          ["Assistant", "Hi there, are you alright?"],
          ["Luan", "Yes, thanks. I need a warm coat. How much is this one?"],
          ["Assistant", "That one is eighty-nine euro. It's waterproof too."],
          ["Luan", "Great. Can I try it on? I'm a large."],
          ["Assistant", "Sure. The fitting rooms are over there."],
          ["Luan", "Hmm, it's too big. Do you have it in a medium?"],
          ["Assistant", "We do, but only in grey. The black ones are all sold out."],
          ["Luan", "Grey is fine. I'll take it. And how much are those scarves?"],
          ["Assistant", "Those are fifteen each."]
        ],
        questions: [
          ["How much is the coat?", ["€89", "€98", "€19"], 0],
          ["What's the problem with the first coat?", ["It's too big.", "It's too small.", "It isn't waterproof."], 0],
          ["What colour does Luan buy?", ["Grey", "Black", "Blue"], 0],
          ["How much is one scarf?", ["€15", "€50", "€5"], 0]
        ]
      },
      practice: [
        { t: "mc", q: "How much ___ these shoes?", o: ["are", "is", "be"], a: 0, tag: "demo", ex: "these = plural → <b>are</b>." },
        { t: "mc", q: "(a jaqueta está longe de você) How much is ___ jacket?", o: ["that", "this", "those"], a: 0, tag: "demo" },
        { t: "mc", q: "(as botas estão nas suas mãos) ___ boots are great.", o: ["These", "Those", "This"], a: 0, tag: "demo" },
        { t: "fill", q: "I need ___ umbrella.", a: ["an"], tag: "article", ex: "Som de vogal → <b>an</b>." },
        { t: "fill", q: "I need a jacket. Can I try on ___ blue one?", a: ["the"], tag: "article", ex: "Uma específica (a azul) → <b>the</b>." },
        { t: "fill", q: "One child, two ___.", a: ["children"], tag: "plural" },
        { t: "fill", q: "One woman, three ___.", a: ["women"], tag: "plural" },
        { t: "fill", q: "One scarf, two ___.", a: ["scarves"], tag: "plural" },
        { t: "mc", q: "Choose the correct sentence.", o: ["These jeans are too small.", "This jeans is too small.", "These jean is too small."], a: 0, tag: "plural", ex: "<b>jeans</b> é sempre plural." },
        { t: "mc", q: "Choose the correct sentence.", o: ["I want a black jacket.", "I want a jacket black.", "I want an black jacket."], a: 0, tag: "article", ex: "Cor antes da coisa." },
        { t: "fix", q: "There are many peoples in the shop.", a: ["There are many people in the shop.", "There are a lot of people in the shop."], tag: "plural" },
        { t: "fix", q: "How much is those shoes?", a: ["How much are those shoes?"], tag: "demo" },
        { t: "order", w: ["Can", "I", "try", "this", "on?"], tag: "demo" },
        { t: "lmc", say: "The red jumpers are thirty euro, and the grey ones are twenty-five.", q: "How much are the grey jumpers?", o: ["€25", "€30", "€35"], a: 0, tag: "listen" },
        { t: "dict", say: "Do you have this in a medium?", tag: "listen" }
      ],
      speaking: {
        sentences: [
          "How much is this jacket?",
          "How much are those boots?",
          "Can I try this on?",
          "It's too big. Do you have it in a medium?",
          "These jeans are too small.",
          "I'll take it, thanks."
        ],
        task: "Simule uma compra (45 segundos): diga o que você precisa, pergunte o preço de duas coisas (this / those), peça para provar, diga que ficou grande e peça outro tamanho."
      },
      writing: {
        prompt: "Você vai para Cork no inverno. Escreva 5 frases sobre as roupas que você precisa comprar e o que viu numa loja (use this/that/these/those, a/an/the, cores e plurais).",
        min: 5,
        checks: [["Usou this ou that", "\\b(this|that)\\b"], ["Usou these ou those", "\\b(these|those)\\b"], ["Usou a ou an", "\\b(a|an) \\w+"], ["Usou the", "\\bthe\\b"], ["Usou uma cor", "\\b(black|white|grey|gray|blue|red|green|brown|yellow|pink|purple|orange)\\b"]],
        avoid: [["Não usar \"these/those + is\"", "\\b(these|those) \\w+ is\\b"], ["Não usar \"peoples\" / \"childrens\"", "\\b(peoples|childrens|womans|mans)\\b"], ["Não usar \"a\" antes de vogal (a umbrella)", "\\ba (umbrella|orange|old|apple|hour)\\b"]],
        model: "I need a warm coat and an umbrella for Cork. In the shop, I saw a black coat and a grey jumper. This coat is eighty euro, but it's waterproof. Those boots are nice, but they are too expensive. I'm going to buy the black coat and a pair of jeans."
      },
      test: [
        { t: "mc", q: "How much ___ this scarf?", o: ["is", "are", "it"], a: 0, tag: "demo" },
        { t: "mc", q: "___ trousers are too long. (nas suas mãos)", o: ["These", "This", "That"], a: 0, tag: "demo" },
        { t: "mc", q: "Look at ___ people over there!", o: ["those", "these", "that"], a: 0, tag: "demo" },
        { t: "mc", q: "I have ___ interview tomorrow.", o: ["an", "a", "the"], a: 0, tag: "article" },
        { t: "mc", q: "Where is ___ bus station?", o: ["the", "a", "an"], a: 0, tag: "article" },
        { t: "fill", q: "One person, two ___.", a: ["people"], tag: "plural" },
        { t: "fill", q: "One dress, two ___.", a: ["dresses"], tag: "plural" },
        { t: "fill", q: "My ___ hurt. (foot, plural)", a: ["feet"], tag: "plural" },
        { t: "fill", q: "Two ___. (city)", a: ["cities"], tag: "plural" },
        { t: "fix", q: "I want a jacket blue.", a: ["I want a blue jacket."], tag: "article" },
        { t: "fix", q: "This jeans is nice.", a: ["These jeans are nice."], tag: "plural" },
        { t: "fix", q: "I need a umbrella.", a: ["I need an umbrella."], tag: "article" },
        { t: "order", w: ["Do", "you", "have", "these", "in", "black?"], tag: "demo" },
        { t: "order", w: ["Where", "are", "the", "fitting", "rooms?"], tag: "article" },
        { t: "lmc", say: "Sorry, we don't have that coat in a small. We only have medium and large.", q: "Which size isn't available?", o: ["Small", "Medium", "Large"], a: 0, tag: "listen" },
        { t: "lmc", say: "These boots are on sale today. They were ninety, now they're sixty.", q: "What's the price today?", o: ["€60", "€90", "€16"], a: 0, tag: "listen" },
        { t: "dict", say: "Can I try this on?", tag: "listen" }
      ]
    },

    /* ===================== A1.10 LIKES, OBJECT PRONOUNS, CONNECTORS ===================== */
    {
      title: "Likes and dislikes: like + -ing, me / him / her, and / but / because",
      goal: "Falar do que você gosta e não gosta, falar sobre outras pessoas sem repetir o nome, e ligar frases com and, but, because.",
      grammar:
        "<h2>like / love / hate + -ing</h2>" +
        '<div class="table-wrap"><table><tr><th>Verb</th><th>Example</th></tr>' +
        "<tr><td>love ❤️❤️</td><td>I <b>love</b> watching football.</td></tr>" +
        "<tr><td>like ❤️</td><td>I <b>like</b> cooking.</td></tr>" +
        "<tr><td>don't mind 😐</td><td>I <b>don't mind</b> working on Saturdays.</td></tr>" +
        "<tr><td>don't like 👎</td><td>I <b>don't like</b> getting up early.</td></tr>" +
        "<tr><td>hate 👎👎</td><td>I <b>hate</b> waiting for the bus.</td></tr></table></div>" +
        "<p>Depois de like/love/hate, uma atividade vai com <b>-ing</b>: <i>I like <b>running</b>.</i> Com uma coisa, use o nome direto: <i>I like <b>coffee</b>.</i> Pergunta: <b>Do you like</b> living in Cork? Para he/she: <i>She <b>likes</b> dancing.</i></p>" +
        "<p><b>would like</b> é diferente: = queria, quero agora (educado): <i>I'd like a coffee.</i></p>" +
        "<h2>Object pronouns: me, you, him, her, it, us, them</h2>" +
        '<div class="table-wrap"><table><tr><th>Subject</th><th>I</th><th>you</th><th>he</th><th>she</th><th>it</th><th>we</th><th>they</th></tr>' +
        "<tr><th>Object</th><td><b>me</b></td><td><b>you</b></td><td><b>him</b></td><td><b>her</b></td><td><b>it</b></td><td><b>us</b></td><td><b>them</b></td></tr></table></div>" +
        "<p>O pronome objeto vem <b>depois</b> do verbo ou da preposição: <i>Call <b>me</b>. I like <b>her</b>. Can you help <b>us</b>? I live with <b>them</b>.</i></p>" +
        "<h2>and / but / because / so</h2><ul>" +
        "<li><b>and</b> = e (soma): <i>I like Cork <b>and</b> I like the people.</i></li>" +
        "<li><b>but</b> = mas (contraste): <i>I like Cork, <b>but</b> it's very rainy.</i></li>" +
        "<li><b>because</b> = porque (motivo): <i>I study English <b>because</b> I want to live in Ireland.</i></li>" +
        "<li><b>so</b> = então, por isso (resultado): <i>It's raining, <b>so</b> I'm taking the bus.</i></li></ul>",
      examples: [
        "I love riding my motorcycle.",
        "I don't like getting up early, but I go to the gym at six.",
        "My wife likes cooking. I love her food!",
        "Can you call me later?",
        "I'm learning English because I want to work in Ireland.",
        "It's very cold, so I'm wearing a jumper."
      ],
      pronunciation: "<b>him</b> e <b>her</b> ficam quase mudos na fala: <i>I like him</i> soa “ai laik im”; <i>call her</i> soa “cól âr”. <b>because</b> vira <b>'cause</b> (“cóz”) na fala rápida. Para dizer que adora algo em Cork: <i>I'm mad about it!</i>",
      phrases: [
        ["What do you like doing at the weekend?", "O que você gosta de fazer no fim de semana?"],
        ["I'm really into football.", "Curto muito futebol."],
        ["I don't mind.", "Tanto faz / não me importo."],
        ["Me too. / Me neither.", "Eu também. / Eu também não."],
        ["Call me later.", "Me liga mais tarde."]
      ],
      vocab: [
        ["love", "amar, adorar", "I love the sea."],
        ["hate", "odiar", "I hate the rain."],
        ["don't mind", "não me importo", "I don't mind walking."],
        ["enjoy", "curtir, gostar", "I enjoy cooking."],
        ["hobby", "passatempo", "What are your hobbies?"],
        ["gym", "academia", "I go to the gym."],
        ["running", "corrida", "She loves running."],
        ["reading", "leitura", "I like reading."],
        ["dancing", "dançar", "They love dancing."],
        ["music", "música", "What music do you like?"],
        ["because", "porque", "I'm happy because it's sunny."],
        ["but", "mas", "It's cheap, but it's small."],
        ["so", "então, por isso", "I'm tired, so I'm going home."],
        ["me too", "eu também", "I love pizza. Me too!"]
      ],
      dialogue: {
        title: "Getting to know a classmate",
        lines: [
          ["Marta", "So Luan, what do you like doing at the weekend?"],
          ["Luan", "I love going to the beach, but here it's too cold!"],
          ["Marta", "Ha! Me too. I'm from Spain. Do you like football?"],
          ["Luan", "Yes, I'm really into football. I watch it with my friends."],
          ["Marta", "My boyfriend loves it too. You should meet him."],
          ["Luan", "Sure! Does he play?"],
          ["Marta", "He plays on Sundays. I don't like watching, so I go running."],
          ["Luan", "Running in the rain? I hate getting wet!"]
        ],
        questions: [
          ["What does Luan love doing?", ["Going to the beach", "Running", "Cooking"], 0],
          ["Where is Marta from?", ["Spain", "Brazil", "Ireland"], 0],
          ["Who plays football on Sundays?", ["Marta's boyfriend", "Marta", "Luan"], 0],
          ["What does Luan hate?", ["Getting wet", "Football", "Running"], 0]
        ]
      },
      practice: [
        { t: "fill", q: "I love ___ football. (watch)", a: ["watching"], tag: "like-ing", ex: "love + <b>-ing</b>." },
        { t: "fill", q: "She hates ___ up early. (get)", a: ["getting"], tag: "like-ing", ex: "get → dobra o t → <b>getting</b>." },
        { t: "fill", q: "My brother ___ cooking. (like)", a: ["likes"], tag: "like-ing", ex: "He → <b>likes</b>." },
        { t: "mc", q: "I like Diego. I see ___ every day.", o: ["him", "he", "his"], a: 0, tag: "obj-pron", ex: "Depois do verbo → <b>him</b>." },
        { t: "mc", q: "Can you help ___? We're lost.", o: ["us", "we", "our"], a: 0, tag: "obj-pron" },
        { t: "mc", q: "My parents live in Rio. I call ___ on Sundays.", o: ["them", "they", "their"], a: 0, tag: "obj-pron" },
        { t: "mc", q: "Where's my phone? I can't find ___.", o: ["it", "him", "them"], a: 0, tag: "obj-pron" },
        { t: "mc", q: "I study English ___ I want to work in Ireland.", o: ["because", "but", "so"], a: 0, tag: "conj" },
        { t: "mc", q: "The room is cheap, ___ it's very small.", o: ["but", "because", "so"], a: 0, tag: "conj" },
        { t: "mc", q: "It's raining, ___ I'm taking the bus.", o: ["so", "but", "because"], a: 0, tag: "conj" },
        { t: "fix", q: "I like play football.", a: ["I like playing football.", "I like to play football."], tag: "like-ing" },
        { t: "fix", q: "Call I later.", a: ["Call me later."], tag: "obj-pron" },
        { t: "order", w: ["What", "do", "you", "like", "doing", "at", "the", "weekend?"], tag: "like-ing" },
        { t: "lmc", say: "I don't mind working at night, but I hate working on Sundays because I can't see my family.", q: "Why does she hate working on Sundays?", o: ["She can't see her family.", "It's at night.", "The pay is bad."], a: 0, tag: "listen" },
        { t: "dict", say: "I don't like getting up early.", a: ["I do not like getting up early."], tag: "listen" }
      ],
      speaking: {
        sentences: [
          "I love riding my motorcycle.",
          "I don't like getting up early.",
          "What do you like doing at the weekend?",
          "My wife likes cooking. I love her food.",
          "Can you call me later?",
          "I'm learning English because I want to work in Ireland."
        ],
        task: "Grave 45 segundos sobre você: 2 coisas que você adora fazer, 1 que você não se importa de fazer, 1 que você odeia, e por quê (because). Fale também do que uma pessoa da sua família gosta (he likes / she likes)."
      },
      writing: {
        prompt: "Escreva 6 frases para se apresentar num grupo de intercambistas em Cork, falando dos seus gostos. Use like/love/hate + -ing, pelo menos um pronome objeto (me, him, her, them) e as palavras because e but.",
        min: 6,
        checks: [["like / love / hate / enjoy + -ing", "\\b(like|likes|love|loves|hate|hates|enjoy|enjoys|mind) \\w+ing\\b"], ["Usou um pronome objeto (me, him, her, us, them)", "\\b(me|him|us|them)\\b|\\b(with|call|see|meet|help|love|like) her\\b"], ["Usou because", "\\bbecause\\b"], ["Usou but", "\\bbut\\b"]],
        avoid: [["Não usar \"like play / love watch\" (falta o -ing)", "\\b(like|love|hate|enjoy) (play|watch|go|cook|read|run|swim|dance|ride|walk|travel)\\b"], ["Não usar \"help I / call I / with he\"", "\\b(help|call|with|see|love|like) (I|he|she|we|they)\\b"]],
        model: "Hi everyone! I'm Luan from Brazil. I love riding my motorcycle and I like cooking. I don't mind getting up early, but I hate waiting for the bus. My wife loves reading and I buy books for her. I'm learning English because I want to work in Ireland. Message me if you want to play football!"
      },
      test: [
        { t: "fill", q: "We love ___ in the sea. (swim)", a: ["swimming"], tag: "like-ing" },
        { t: "fill", q: "Does she like ___ ? (dance)", a: ["dancing"], tag: "like-ing" },
        { t: "fill", q: "He ___ waiting. He's very impatient. (hate)", a: ["hates"], tag: "like-ing" },
        { t: "mc", q: "This is Ana. Do you know ___?", o: ["her", "she", "hers"], a: 0, tag: "obj-pron" },
        { t: "mc", q: "Please send ___ the address.", o: ["me", "I", "my"], a: 0, tag: "obj-pron" },
        { t: "mc", q: "These shoes are great. I love ___.", o: ["them", "it", "they"], a: 0, tag: "obj-pron" },
        { t: "mc", q: "Diego and I are going out. Come with ___!", o: ["us", "we", "our"], a: 0, tag: "obj-pron" },
        { t: "mc", q: "I'm tired ___ I worked all day.", o: ["because", "so", "but"], a: 0, tag: "conj" },
        { t: "mc", q: "I wanted to go out, ___ it was raining.", o: ["but", "and", "because"], a: 0, tag: "conj" },
        { t: "mc", q: "I love pizza. — ___! (eu também)", o: ["Me too", "I too", "Me also"], a: 0, tag: "conj" },
        { t: "fix", q: "She like reading.", a: ["She likes reading.", "She likes to read."], tag: "like-ing" },
        { t: "fix", q: "I love watch films.", a: ["I love watching films.", "I love to watch films."], tag: "like-ing" },
        { t: "fix", q: "Can you help I?", a: ["Can you help me?"], tag: "obj-pron" },
        { t: "order", w: ["I", "don't", "mind", "working", "on", "Saturdays."], tag: "like-ing" },
        { t: "lmc", say: "My housemate loves cooking, so I wash the dishes. It's a good deal!", q: "Who washes the dishes?", o: ["The speaker", "The housemate", "Nobody"], a: 0, tag: "listen" },
        { t: "lmc", say: "I'm not into football, but my husband is mad about it. He watches every match.", q: "Who loves football?", o: ["Her husband", "She does", "Both of them"], a: 0, tag: "listen" },
        { t: "dict", say: "Can you call me later?", tag: "listen" }
      ]
    }
,

    /* ===================== A1.11 HAVE GOT, IMPERATIVES, WOULD LIKE, SPELLING ===================== */
    {
      title: "Have got, imperatives, would like, spelling",
      goal: "Fazer um cadastro (academia, escola, médico): soletrar nome e e-mail, dizer o que você tem, entender instruções (Fill in this form) e pedir o que você quer com I'd like.",
      grammar:
        "<h2>The alphabet: spelling your name</h2>" +
        "<p>Vogais que confundem: <b>A</b> (“ei”) · <b>E</b> (“í”) · <b>I</b> (“ai”) · <b>O</b> (“ou”) · <b>U</b> (“iú”). Também: <b>G</b> (“dji”) × <b>J</b> (“djei”) · <b>H</b> (“eitch”, na Irlanda muitas vezes “heitch”) · <b>R</b> (“ar”) · <b>W</b> (“dâbliu”) · <b>Y</b> (“uai”) · <b>Z</b> (“zed”).</p>" +
        "<p>Letras repetidas: <b>double L</b> (ll), <b>double S</b>. E-mail: <b>@ = at</b> · <b>. = dot</b> · <b>_ = underscore</b> · <b>- = dash</b>.</p>" +
        "<h2>have got = have (posse)</h2>" +
        '<div class="table-wrap"><table><tr><th></th><th>Affirmative</th><th>Negative</th><th>Question</th></tr>' +
        "<tr><td>I / you / we / they</td><td>I<b>'ve got</b> a car.</td><td>I <b>haven't got</b> a car.</td><td><b>Have</b> you <b>got</b> a car?</td></tr>" +
        "<tr><td>he / she / it</td><td>She<b>'s got</b> two kids.</td><td>She <b>hasn't got</b> a car.</td><td><b>Has</b> she <b>got</b> a car?</td></tr></table></div>" +
        "<p>Muito comum na Irlanda e no Reino Unido. Significa o mesmo que <i>have</i>: <i>I've got a cold = I have a cold</i>. Short answers: <b>Yes, I have. / No, she hasn't.</b> Só no presente (no passado use <i>had</i>).</p>" +
        "<h2>Imperatives: instructions</h2><ul>" +
        "<li>Verbo na forma básica, sem sujeito: <b>Fill in</b> this form. <b>Sign</b> here. <b>Take</b> a seat. <b>Wait</b> here, please.</li>" +
        "<li>Negativo: <b>Don't</b> + verbo: <b>Don't</b> park here. <b>Don't</b> worry.</li>" +
        "<li>Sugestão para nós: <b>Let's</b> + verbo: <b>Let's</b> go!</li></ul>" +
        "<h2>would like = want (educado)</h2>" +
        "<p><b>I'd like</b> + coisa: <i>I'd like a membership, please.</i> · <b>I'd like to</b> + verbo: <i>I'd like to join the gym.</i> · Pergunta: <b>Would you like</b> a coffee? → <i>Yes, please. / No, thanks.</i></p>",
      examples: [
        "My name is Luan. That's L-U-A-N.",
        "My email is luan dot c at gmail dot com.",
        "I've got a Brazilian passport, but I haven't got a PPS number yet.",
        "Have you got any ID? Yes, I have.",
        "Please fill in this form and sign here.",
        "I'd like to join the gym, please."
      ],
      pronunciation: "Ao soletrar, fale devagar e agrupe: “L-U... A-N”. Se não entender uma letra, pergunte: <b>Is that B for Brazil or P for Paris?</b> <b>I've got</b> soa “aiv gót”; <b>She's got</b> soa “shíz gót”.",
      phrases: [
        ["How do you spell that?", "Como se soletra?"],
        ["Could you fill in this form, please?", "Pode preencher este formulário?"],
        ["Have you got any ID?", "Tem documento?"],
        ["I'd like to sign up, please.", "Quero me inscrever."],
        ["Don't worry.", "Não se preocupe."]
      ],
      vocab: [
        ["spell", "soletrar", "Can you spell your surname?"],
        ["form", "formulário", "Fill in this form."],
        ["fill in", "preencher", "Please fill in your details."],
        ["sign", "assinar", "Sign here, please."],
        ["date of birth", "data de nascimento", "What's your date of birth?"],
        ["ID", "documento de identidade", "Have you got any ID?"],
        ["membership", "inscrição, plano (academia)", "A monthly membership."],
        ["join", "entrar, se inscrever", "I'd like to join the gym."],
        ["at", "arroba (@)", "luan at gmail dot com"],
        ["dot", "ponto (.)", "gmail dot com"],
        ["double", "dobrado (letras)", "Double L."],
        ["take a seat", "sente-se", "Take a seat, please."],
        ["wait", "esperar", "Wait here, please."],
        ["I'd like", "eu gostaria", "I'd like a coffee."]
      ],
      dialogue: {
        title: "Joining a gym in Cork",
        lines: [
          ["Receptionist", "Hi there! How can I help?"],
          ["Luan", "Hi. I'd like to join the gym, please."],
          ["Receptionist", "No problem. Have you got any ID?"],
          ["Luan", "Yes, I've got my passport."],
          ["Receptionist", "Perfect. What's your surname?"],
          ["Luan", "It's Chianelli. C-H-I-A-N-E-double L-I."],
          ["Receptionist", "Thanks. And your email?"],
          ["Luan", "luan dot c at gmail dot com."],
          ["Receptionist", "Grand. Fill in this form, sign at the bottom, and don't forget your towel tomorrow!"]
        ],
        questions: [
          ["What does Luan want?", ["To join the gym", "To buy a towel", "To cancel a membership"], 0],
          ["What ID has he got?", ["His passport", "His driving licence", "His student card"], 0],
          ["How many Ls are in his surname?", ["Two together (double L)", "One", "None"], 0],
          ["What must he bring tomorrow?", ["A towel", "His passport", "The form"], 0]
        ]
      },
      practice: [
        { t: "lmc", say: "My name is Gareth. G-A-R-E-T-H.", q: "How do you write the name?", o: ["Gareth", "Jareth", "Garett"], a: 0, tag: "spell" },
        { t: "lmc", say: "It's Ellen, double L.", q: "Which one?", o: ["Ellen", "Elen", "Ellenn"], a: 0, tag: "spell" },
        { t: "dict", say: "sean at gmail dot com", a: ["sean@gmail.com"], inst: "Ouça e escreva o e-mail (use @ e .).", tag: "spell" },
        { t: "fill", q: "I ___ got two brothers.", a: [["have", "'ve"]], tag: "have-got" },
        { t: "fill", q: "She ___ got a car. (has)", a: [["has", "'s"]], tag: "have-got" },
        { t: "fill", q: "___ you got any ID?", a: ["Have"], tag: "have-got" },
        { t: "fill", q: "He ___ got a PPS number yet. (negativa)", a: [["hasn't", "has not"]], tag: "have-got" },
        { t: "mc", q: "Has she got a bike? (short answer: yes)", o: ["Yes, she has.", "Yes, she's got.", "Yes, she does."], a: 0, tag: "have-got" },
        { t: "mc", q: "Instruction on a form:", o: ["Sign here.", "You sign here?", "Signing here."], a: 0, tag: "imperative" },
        { t: "mc", q: "Sign on a car park:", o: ["Don't park here.", "No parks here.", "Not park here."], a: 0, tag: "imperative" },
        { t: "mc", q: "In a café, politely:", o: ["I'd like a tea, please.", "I like a tea, please.", "I want tea."], a: 0, tag: "would-like", ex: "<b>I'd like</b> = eu gostaria (pedido). <i>I like</i> = eu gosto (em geral)." },
        { t: "fix", q: "I would like join the gym.", a: ["I would like to join the gym.", "I'd like to join the gym."], tag: "would-like" },
        { t: "fix", q: "She have got a dog.", a: ["She has got a dog.", "She's got a dog."], tag: "have-got" },
        { t: "order", w: ["Please", "fill", "in", "this", "form."], tag: "imperative" },
        { t: "order", w: ["Would", "you", "like", "a", "coffee?"], tag: "would-like" }
      ],
      speaking: {
        sentences: [
          "My name is Luan. That's L-U-A-N.",
          "I've got a Brazilian passport.",
          "I haven't got a PPS number yet.",
          "I'd like to join the gym, please.",
          "How do you spell that?",
          "Could you fill in this form, please?"
        ],
        task: "Soletre em voz alta: seu nome completo, sua rua, seu e-mail. Depois diga 4 coisas que você tem e não tem (I've got... I haven't got...)."
      },
      writing: {
        prompt: "Escreva 5 frases: 2 sobre o que você tem e não tem (have got), 2 instruções que um professor dá na sala (imperativo, uma com Don't) e 1 pedido educado com I'd like.",
        min: 5,
        checks: [["Usou 've got / has got", "\\b('ve|have|'s|has) got\\b"], ["Usou haven't got / hasn't got", "\\b(haven't|hasn't|have not|has not) got\\b"], ["Imperativo negativo (Don't...)", "\\bdon't [a-z]+"], ["Usou I'd like / I would like", "\\b(I'd like|I would like)\\b"]],
        avoid: [["Não usar \"she have got / he have got\"", "\\b(she|he|it) have got\\b"], ["Não usar \"I'd like + verbo\" sem to", "\\b(I'd|would) like (join|go|have|book|buy|open|see|speak)\\b"]],
        model: "I've got a Brazilian passport and a motorcycle licence. I haven't got an Irish bank account yet. Open your books on page ten. Don't use your phone in class. I'd like to book a speaking test, please."
      },
      test: [
        { t: "lmc", say: "It's Weston. W-E-S-T-O-N.", q: "How do you write it?", o: ["Weston", "Wesson", "Uestom"], a: 0, tag: "spell" },
        { t: "lmc", say: "The code is H-J-seven-two.", q: "What's the code?", o: ["HJ72", "AG72", "HG72"], a: 0, tag: "spell" },
        { t: "dict", say: "maria underscore silva at yahoo dot com", a: ["maria_silva@yahoo.com"], inst: "Ouça e escreva o e-mail (use @, _ e .).", tag: "spell" },
        { t: "fill", q: "They ___ got a big house.", a: [["have", "'ve"]], tag: "have-got" },
        { t: "fill", q: "My sister ___ got three children.", a: [["has", "'s"]], tag: "have-got" },
        { t: "fill", q: "I ___ got any cash. (negativa)", a: [["haven't", "have not"]], tag: "have-got" },
        { t: "mc", q: "___ he got a car?", o: ["Has", "Have", "Does"], a: 0, tag: "have-got" },
        { t: "mc", q: "Have you got a pen? (short answer: no)", o: ["No, I haven't.", "No, I haven't got.", "No, I don't got."], a: 0, tag: "have-got" },
        { t: "mc", q: "Receptionist: \"___ a seat, please.\"", o: ["Take", "Takes", "You take"], a: 0, tag: "imperative" },
        { t: "mc", q: "\"Não se preocupe\":", o: ["Don't worry.", "No worry you.", "Not worry."], a: 0, tag: "imperative" },
        { t: "mc", q: "Would you like some water? — ___", o: ["Yes, please.", "Yes, I would like.", "Yes, I like."], a: 0, tag: "would-like" },
        { t: "fix", q: "I like a coffee, please.", a: ["I'd like a coffee, please.", "I would like a coffee, please.", "Can I have a coffee, please?"], tag: "would-like" },
        { t: "fix", q: "Not touch the paintings.", a: ["Don't touch the paintings.", "Do not touch the paintings."], tag: "imperative" },
        { t: "fix", q: "Do you have got a passport?", a: ["Have you got a passport?", "Do you have a passport?"], tag: "have-got" },
        { t: "order", w: ["How", "do", "you", "spell", "your", "surname?"], tag: "spell" },
        { t: "order", w: ["I'd", "like", "to", "join", "the", "gym."], tag: "would-like" },
        { t: "dict", say: "Sign here, please.", tag: "imperative" }
      ]
    }

  ],

  exam: {
    intro: "Prova final do A1: tudo o que você aprendeu (to be, there is/are, possessivos, Present Simple, in/on/at, can, números/horas, Present Continuous, compras e gostos), com várias questões de escuta. Situações reais de Cork.",
    speaking: [
      "Apresentação de 1 minuto: nome, idade, país, família, profissão e rotina.",
      "Simule a visita a um quarto: pergunte 5 coisas ao landlord (Is there...? Are there any...? How much...?).",
      "Ligue para um amigo e diga onde você está e o que está fazendo agora."
    ],
    items: [
      { t: "lmc", say: "Hi, I'm Niamh. I'm from Galway, but I live in Cork now. I work in a hotel on MacCurtain Street.", q: "Where does Niamh work?", o: ["In a hotel", "In Galway", "In a school"], a: 0, tag: "listen" },
      { t: "lmc", say: "The room is four hundred and fifty a month. There's a desk and a single bed, but there isn't a wardrobe.", q: "What is true?", o: ["There's no wardrobe.", "There's a double bed.", "It's €540 a month."], a: 0, tag: "listen" },
      { t: "lmc", say: "My shift starts at half seven on Saturdays and finishes at four.", q: "When does the shift start?", o: ["7:30 on Saturdays", "6:30 on Saturdays", "7:30 on Sundays"], a: 0, tag: "listen" },
      { t: "lmc", say: "Can I get a small latte and a croissant, please? It's to take away.", q: "What does the customer want?", o: ["A small latte and a croissant to go", "A large latte to drink in", "Only a croissant"], a: 0, tag: "listen" },
      { t: "lmc", say: "I can't come tonight. My daughter is sick and I'm staying at home with her.", q: "Why can't the person come?", o: ["The daughter is sick.", "He is working.", "The bus is late."], a: 0, tag: "listen" },
      { t: "dict", say: "Where do you live?", tag: "listen" },
      { t: "dict", say: "There isn't a washing machine.", a: ["There is not a washing machine."], tag: "listen" },
      { t: "fix", q: "My wife have 35 years and he works in a hospital.", a: ["My wife is 35 and she works in a hospital.", "My wife is 35 years old and she works in a hospital."], tag: "age", ex: "Idade com to be (<b>is 35</b>) e wife = <b>she</b>." },
      { t: "fix", q: "There is two shops in my street.", a: ["There are two shops on my street.", "There are two shops in my street."], tag: "there" },
      { t: "mc", q: "Choose the correct sentence.", o: ["I'm Brazilian and I live in Cork.", "i'm brazilian and i live in Cork.", "I'm brazilian and I live on Cork."], a: 0, tag: "caps" }
    ]
  }
};
