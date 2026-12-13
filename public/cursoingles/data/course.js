/* Course structure: levels, lesson roadmap and labels for weak points.
   Lesson content lives in data/<level>.js and registers itself with
   window.COURSE_CONTENT[levelId] = { lessons: [...], exam: {...} }. */
window.COURSE_CONTENT = window.COURSE_CONTENT || {};

window.COURSE = {
  passMark: 0.8,
  testSize: 10,
  examSize: 20,
  levels: [
    {
      id: "a1", name: "A1", title: "A base",
      desc: "Apresentar-se, falar da rotina, dizer onde e quando, pedir coisas e entender números e preços.",
      roadmap: [
        "Verb to be: introductions",
        "There is / There are",
        "Possessives: my, your, his, her",
        "Present Simple: routines",
        "Prepositions: in / on / at",
        "Can / can't: ability and requests",
        "Numbers, prices, times and dates",
        "Present Continuous: right now"
      ]
    },
    {
      id: "a2", name: "A2", title: "O dia a dia",
      desc: "Contar o que aconteceu, pedir direções, pedir comida, comparar, fazer planos, ir ao médico, falar ao telefone.",
      roadmap: [
        "Past Simple: was / were",
        "Past Simple: regular and irregular verbs",
        "Wh- questions and directions",
        "Food and ordering: some / any, countable",
        "Comparatives and superlatives",
        "Future: going to and plans",
        "Health: pharmacy and GP",
        "Phone calls and messages"
      ]
    },
    {
      id: "a2p", name: "A2+", title: "Mais segurança",
      desc: "Experiências, regras e conselhos, atendimento ao cliente, phrasal verbs, expressões irlandesas e reclamações.",
      roadmap: [
        "Present Perfect: experiences",
        "Present Perfect vs Past Simple: for / since",
        "Modals: should, have to, must",
        "Will: promises and quick decisions",
        "Everyday phrasal verbs",
        "Irish English expressions",
        "Complaining and solving problems"
      ]
    },
    {
      id: "b1", name: "B1", title: "Independência",
      desc: "Contar histórias, negociar, falar de hipóteses, entender avisos e contratos, dar opinião e relatar o que alguém disse.",
      roadmap: [
        "Past Continuous: telling stories",
        "First conditional: if + will",
        "Second conditional: if + would",
        "Passive voice: notices and contracts",
        "Relative clauses: who, which, where",
        "Giving opinions, agreeing and disagreeing",
        "Reported speech",
        "Final review and free conversation"
      ]
    }
  ],
  tags: {
    "be": "Verb to be (am / is / are)",
    "be-neg": "To be: negativa e pergunta",
    "caps": "Maiúsculas (I, nacionalidades)",
    "pronoun": "he / she / it",
    "age": "Idade com to be",
    "there": "There is / there are",
    "there-q": "Is there / Are there any",
    "article": "a / an / plural",
    "poss": "Possessivos (my, his, her...)",
    "poss-s": "Possessivo com 's",
    "its": "its x it's",
    "ps": "Present Simple (afirmativa)",
    "ps-s": "-s com he / she / it",
    "ps-neg": "don't / doesn't",
    "ps-q": "Perguntas com do / does",
    "ps-be": "Não usar is + verbo na rotina",
    "prep-place": "in / on / at (lugar)",
    "prep-time": "in / on / at (tempo)",
    "can": "can / can't",
    "can-req": "Pedidos: Can I...? Could you...?",
    "num": "Números",
    "price": "Preços",
    "time": "Horas",
    "date": "Datas e meses",
    "pc": "Present Continuous",
    "pc-vs-ps": "Present Continuous x Present Simple",
    "spell": "Ortografia",
    "vocab": "Vocabulário",
    "listen": "Escuta",
    "very": "very x a lot",
    "past-be": "Past: was / were",
    "past": "Past Simple (regulares)",
    "past-irr": "Past Simple (irregulares)",
    "past-neg": "Past: didn't",
    "past-q": "Past: perguntas com did",
    "wh": "Perguntas com Wh-",
    "dir": "Direções",
    "count": "Contáveis e incontáveis",
    "some-any": "some / any",
    "much-many": "much / many / how much / how many",
    "order-food": "Pedir comida",
    "comp": "Comparativos",
    "sup": "Superlativos",
    "going-to": "going to",
    "future-pc": "Planos com Present Continuous",
    "health": "Saúde e sintomas",
    "phone": "Telefone e mensagens"
  }
};
