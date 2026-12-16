/* ============================================================
   WIZJA — dane platformy
   ============================================================ */
window.WIZJA_DATA = {
  paths: [
    {
      id: "max",
      label: "Ścieżka 01",
      title: "3ds Max 3D",
      accent: "teal",
      description: "Od pierwszego uruchomienia do świadomego modelowania, arch-vizu, animacji i riggingu. Warsztat 3D w standardzie studiów wizualizacji.",
      courses: ["fundamenty", "modelowanie", "archviz", "animacja", "rigging"]
    },
    {
      id: "render",
      label: "Ścieżka 02",
      title: "Render i produkcja",
      accent: "blue",
      description: "Materiały PBR, światło, render, MAXScript i finalny projekt. Naucz się kończyć obraz i automatyzować powtarzalną pracę.",
      courses: ["materialy", "swiatlo", "rendering", "skryptowanie", "projekt"]
    }
  ],
  courses: [],
  enCourses: [],
  achievements: [
    { id: "first-scene", title: "Pierwsza scena", desc: "Ukończ swoją pierwszą lekcję.", icon: "spark" },
    { id: "warm-up", title: "Rozgrzewka", desc: "Ukończ 5 lekcji.", icon: "zap" },
    { id: "half-way", title: "Połowa drogi", desc: "Ukończ 20 lekcji.", icon: "target" },
    { id: "course-clear", title: "Zaliczone", desc: "Ukończ cały dowolny kurs.", icon: "award" },
    { id: "perfect", title: "Bezbłędnie", desc: "Zdobądź 100% w quizie.", icon: "star" },
    { id: "modeler", title: "Modeler", desc: "Ukończ 4 lekcje modelowania.", icon: "penTool" },
    { id: "rigger", title: "Rigger", desc: "Ukończ 4 lekcje riggingu.", icon: "user" },
    { id: "renderer", title: "Operator renderu", desc: "Ukończ cały kurs renderu.", icon: "camera" },
    { id: "scripter", title: "Skrypter", desc: "Ukończ cały kurs MAXScript.", icon: "type" },
    { id: "streak", title: "Rytm", desc: "Ucz się 3 dni z rzędu.", icon: "flame" },
    { id: "collector", title: "Kolekcjoner", desc: "Ukończ dwa kursy.", icon: "layers" },
    { id: "master", title: "Mistrz sceny", desc: "Ukończ wszystkie lekcje na platformie.", icon: "trophy" }
  ]
};

(function () {
  const D = window.WIZJA_DATA;
  const p = (text) => ({ type: "p", text });
  const h = (text) => ({ type: "h", text });
  const lead = (text) => ({ type: "lead", text });
  const list = (...items) => ({ type: "list", items });
  const steps = (...items) => ({ type: "steps", items });
  const tip = (title, text) => ({ type: "tip", title, text });
  const warn = (text) => ({ type: "warn", text });
  const note = (title, text) => ({ type: "note", title, text });
  const keys = (...items) => ({ type: "keys", items });
  const quote = (text, author) => ({ type: "quote", text, author });
  const demo = (id) => ({ type: "demo", id });
  const exercise = (title, text, ...checklist) => ({ type: "exercise", title, text, checklist });
  const l = (id, title, minutes, xp, summary, blocks) => ({ id, title, minutes, xp, summary, blocks });
  const c = (course) => {
    course.lessonOrder = [];
    const targetPaths = (window.WIZJA_LANG === "en" && D.enPaths) || D.paths;
    targetPaths.forEach((path) => { if (path.courses.indexOf(course.id) !== -1) course.path = path.id; });
    course.modules.forEach((m) => m.lessons.forEach((lesson) => course.lessonOrder.push(lesson)));
    if (window.WIZJA_LANG === "en") D.enCourses.push(course);
    else D.courses.push(course);
  };
  const pl = (n, one, few, many) => {
    const abs = Math.abs(n);
    if (abs === 1) return one;
    const mod10 = abs % 10;
    const mod100 = abs % 100;
    if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return few;
    return many;
  };
  const isEN = () => window.WIZJA_LANG === "en";
  const lessonsLabel = (n) => n + " " + (isEN() ? (n === 1 ? "lesson" : "lessons") : pl(n, "lekcja", "lekcje", "lekcji"));
  const coursesLabel = (n) => n + " " + (isEN() ? (n === 1 ? "course" : "courses") : pl(n, "kurs", "kursy", "kursów"));
  const questionsLabel = (n) => n + " " + (isEN() ? (n === 1 ? "question" : "questions") : pl(n, "pytanie", "pytania", "pytań"));
  window.WD = { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c, pl, lessonsLabel, coursesLabel, questionsLabel };
})();
