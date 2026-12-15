/* Personalises the course text for the chosen learner (Lorena: 31, lawyer, married to Luan).
   The content is written for Luan; for Lorena his name, the pronouns that refer
   to him and the first-person details about his wife are rewritten before the
   engine starts. Runs on page load, after the content files and before app.js. */
(function () {
  var who = null;
  try { who = sessionStorage.getItem("efc-profile"); } catch (e) {}
  window.COURSE_PERSONA = who || "luan";
  if (who !== "lorena") return;

  // Whole first-person sentences about Luan's wife, rewritten for Lorena (husband = Luan).
  var EXACT = {
    "This is my wife. Her name is Carla.": "This is my husband. His name is Luan.",
    "This is my family. This is my wife. Her name is Carla and her job is in a hospital. This is my brother. His name is Rafael and his wife is a teacher. These are my parents. Their house is in Rio. My brother's son is ten.":
      "This is my family. This is my husband. His name is Luan and his job is in sales. This is my brother. His name is Rafael and his wife is a teacher. These are my parents. Their house is in Rio. My brother's son is ten.",
    "My wife works in an office. She doesn't work on Sundays.": "My husband works in an office. He doesn't work on Sundays.",
    "My wife works in an office.": "My husband works in an office.",
    "I wake up at six o'clock. I have breakfast at home and I go to work by motorcycle. I start work at nine and I finish at six. I usually have dinner at eight. My wife gets up at seven. She works in an office and she never works on Sundays.":
      "I wake up at six o'clock. I have breakfast at home and I go to work by bus. I start work at nine and I finish at six. I usually have dinner at eight. My husband gets up at seven. He works in sales and he never works on Sundays.",
    "Hi Aoife! I'm at home now. I'm studying English and drinking a coffee. It's raining a lot today. My wife is cooking dinner and my son is playing video games. What are you doing?":
      "Hi Aoife! I'm at home now. I'm studying English and drinking a coffee. It's raining a lot today. My husband is cooking dinner and my son is playing video games. What are you doing?",
    "vendedor": "advogado(a)",
    "Trabalho com vendas.": "Trabalho com direito.",
        "My wife likes cooking. I love her food!": "My husband likes cooking. I love his food!",
    "My wife likes cooking. I love her food.": "My husband likes cooking. I love his food.",
    "Hi everyone! I'm Luan from Brazil. I love riding my motorcycle and I like cooking. I don't mind getting up early, but I hate waiting for the bus. My wife loves reading and I buy books for her. I'm learning English because I want to work in Ireland. Message me if you want to play football!":
      "Hi everyone! I'm Lorena from Brazil. I love going to the beach and I like cooking. I don't mind getting up early, but I hate waiting for the bus. My husband loves football and I watch the matches with him. I'm learning English because I want to work in Ireland. Message me if you want to go for a coffee!"
  };
  var ALWAYS = [
    [/\bL-U-A-N\b/g, "L-O-R-E-N-A"],
    [/\bLuan\b/g, "Lorena"],
    // Lorena: 31 years old (born 1995), lawyer
    [/\bsalesman\b/g, "lawyer"],
    [/\bin sales\b/g, "in law"],
    [/\b38\b/g, "31"],
    [/\b1988\b/g, "1995"],
    [/\bFifteen years\b/g, "Eight years"],
    [/\bfifteen years\b/g, "eight years"],
    [/\b15 years\b/g, "8 years"],
    [/' experience in customer service\b/g, "' experience in civil law"],
    [/\bworked with customers\b/g, "worked with clients"],
    [/\bwith my wife\b/g, "with my husband"]
  ];
  // Only inside units that are about Luan himself.
  var SPOUSE = [[/\bMy wife\b/g, "My husband"], [/\bmy wife\b/g, "my husband"], [/'s wife\b/g, "'s husband"]];
  var M2F = [
    [/\bhe\b/g, "she"], [/\bHe\b/g, "She"], [/\bhim\b/g, "her"], [/\bhis\b/g, "her"], [/\bHis\b/g, "Her"],
    [/\bhimself\b/g, "herself"]
  ];
  var OTHER_MALE = /\b(Tom|Diego|Sean|Seán|Pedro|Rafael|Mark|Dave|John|Liam|Conor|Joe|Mike|Kevin|Brian|David|Michael|landlord|manager|driver|doctor|plumber|chef|brother|father|dad|son|husband|boyfriend|boss|client|Mr)\b/;
  // Dialogues whose questions talk about another man (pronoun stays "he").
  var NO_GENDER_Q = { "b1-9": 1 };

  function sub(s, rules) { for (var i = 0; i < rules.length; i++) s = s.replace(rules[i][0], rules[i][1]); return s; }
  function map(x, f) {
    if (typeof x === "string") return f(x);
    if (Array.isArray(x)) return x.map(function (v) { return map(v, f); });
    if (x && typeof x === "object") { var o = {}; for (var k in x) o[k] = map(x[k], f); return o; }
    return x;
  }
  function unit(u, aboutLuan, allowGender, maleScope) {
    var j = JSON.stringify(u);
    var luan = aboutLuan || /\bLuan\b/.test(j);
    var gender = luan && allowGender !== false && !OTHER_MALE.test((maleScope || j).replace(/\bLuan\b/g, ""));
    return map(u, function (s) {
      if (EXACT.hasOwnProperty(s)) return EXACT[s];
      if (luan) s = sub(s, SPOUSE);
      if (gender) s = sub(s, M2F);
      return sub(s, ALWAYS);
    });
  }
  function lesson(L, id) {
    var o = {};
    for (var k in L) {
      var v = L[k];
      if (k === "dialogue") {
        var luanMain = v.lines.some(function (l) { return l[0] === "Luan"; });
        o.dialogue = {
          title: unit(v.title),
          // the speaker's own line: swap the name, his own wife, and only pronouns when the text names him
          lines: v.lines.map(function (l) { return [unit(l[0]), unit(l[1], l[0] === "Luan" && /\bmy wife\b/i.test(l[1]), /\bLuan\b/.test(l[1]))]; }),
          // another man in the question itself keeps "he"; men named only in the options don't
          questions: v.questions.map(function (q) { return unit(q, luanMain, !NO_GENDER_Q[id], q[0]); })
        };
      } else if (Array.isArray(v)) o[k] = v.map(function (x) { return unit(x); });
      else if (v && typeof v === "object") { o[k] = {}; for (var kk in v) o[k][kk] = Array.isArray(v[kk]) ? v[kk].map(function (x) { return unit(x); }) : unit(v[kk]); }
      else o[k] = unit(v);
    }
    return o;
  }
  var C = window.COURSE_CONTENT || {};
  for (var lv in C) {
    C[lv] = {
      lessons: C[lv].lessons.map(function (L, i) { return lesson(L, lv + "-" + (i + 1)); }),
      exam: C[lv].exam ? map(C[lv].exam, function (s) { return unit(s); }) : C[lv].exam
    };
  }
})();
