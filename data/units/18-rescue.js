// Unit 18 — Conversation rescue: keep talking instead of freezing (plan: December)
// Matches site lessons: Ako vysvetliť, že nerozumiem · Ako prijať pozvanie · Emócie a nálada · Citoslovcia
(window.SK_UNITS = window.SK_UNITS || []).push({
  id: "18-rescue",
  title: "Conversation rescue",
  icon: "🛟",
  lessonDates: ["2026-12-01"],
  items: [
    ["Môžeš to zopakovať?", "Can you repeat that? (to a friend)"],
    ["Môžeš hovoriť pomalšie?", "Can you speak more slowly? (to a friend)"],
    ["Ešte raz, prosím.", "Once more, please."],
    ["Čo znamená…?", "What does … mean?"],
    ["Ako sa povie po slovensky…?", "How do you say … in Slovak?"],
    ["Ako sa to píše?", "How do you write that?"],
    ["Neviem, ako sa to povie.", "I don't know how to say it."],
    ["Hovorím len trochu po slovensky.", "I only speak a little Slovak."],
    ["Ešte sa učím.", "I'm still learning."],
    ["Moment, rozmýšľam.", "One moment, I'm thinking."],
    ["Aha, už rozumiem.", "Oh, now I understand."],
    ["Myslíš…?", "Do you mean…?"],
    ["Áno, presne.", "Yes, exactly."],
    ["Ďakujem za pozvanie.", "Thank you for the invitation."],
    ["Rada prídem.", "I'd love to come. (woman)"],
    ["To je dobrý nápad.", "That's a good idea."],
    ["Bohužiaľ nemôžem.", "Unfortunately I can't."],
    ["Som šťastná.", "I'm happy. (woman)"],
    ["Som smutná.", "I'm sad. (woman)"],
    ["Som nervózna.", "I'm nervous. (woman)"],
    ["Mám strach.", "I'm scared."],
    ["Hnevám sa.", "I'm angry."],
    ["Mám radosť.", "I'm glad. / I'm delighted."],
    ["Au!", "Ouch!"],
    ["Fuj!", "Yuck!"],
    ["Ach jaj.", "Oh dear."],
    ["Hej.", "Yeah. (colloquial)"]
  ],
  grammar: [
    {
      id: "moct-present", title: "môcť — can",
      note: "Môžeš to zopakovať? · Nemôžem prísť.",
      rows: [["ja", "môžem"], ["ty", "môžeš"], ["on / ona / ono", "môže"], ["my", "môžeme"], ["vy", "môžete"], ["oni", "môžu"]]
    }
  ],
  dialogues: [
    { q: "Rozumieš?", en: "Do you understand?", a: ["Áno, rozumiem.", "Nerozumiem. Môžeš hovoriť pomalšie?"] },
    { q: "Prídeš v sobotu na večeru?", en: "Will you come to dinner on Saturday?", a: ["Áno, rada prídem. Ďakujem za pozvanie.", "Bohužiaľ nemôžem."] },
    { q: "Ako sa cítiš?", en: "How do you feel?", a: ["Som šťastná.", "Som trochu unavená."] },
    { q: "Vieš, čo znamená „kapor“?", en: "Do you know what \"kapor\" means?", a: ["Neviem. Čo znamená „kapor“?", "Áno, to je ryba."] }
  ]
});
