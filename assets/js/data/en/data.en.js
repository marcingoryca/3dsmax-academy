/* ============================================================
   WIZJA — English data: paths and achievements
   Loaded after data.js and before i18n.js.
   ============================================================ */
window.WIZJA_DATA = window.WIZJA_DATA || {};

window.WIZJA_DATA.enPaths = [
  {
    id: "max",
    label: "Track 01",
    title: "3ds Max 3D",
    accent: "teal",
    description:
      "From the first launch to confident modelling, arch-viz, animation and rigging. A 3D workshop at the standard of visualisation studios.",
    courses: ["fundamenty", "modelowanie", "archviz", "animacja", "rigging"]
  },
  {
    id: "render",
    label: "Track 02",
    title: "Rendering and production",
    accent: "blue",
    description:
      "PBR materials, light, rendering, MAXScript and a final project. Learn how to finish an image and automate repetitive work.",
    courses: ["materialy", "swiatlo", "rendering", "skryptowanie", "projekt"]
  }
];

window.WIZJA_DATA.enAchievements = [
  { id: "first-scene", title: "First scene", desc: "Complete your first lesson.", icon: "spark" },
  { id: "warm-up", title: "Warm-up", desc: "Complete 5 lessons.", icon: "zap" },
  { id: "half-way", title: "Halfway there", desc: "Complete 20 lessons.", icon: "target" },
  { id: "course-clear", title: "Passed", desc: "Complete any full course.", icon: "award" },
  { id: "perfect", title: "Flawless", desc: "Score 100% on a quiz.", icon: "star" },
  { id: "modeler", title: "Modeler", desc: "Complete 4 modelling lessons.", icon: "penTool" },
  { id: "rigger", title: "Rigger", desc: "Complete 4 rigging lessons.", icon: "user" },
  { id: "renderer", title: "Render operator", desc: "Complete the whole rendering course.", icon: "camera" },
  { id: "scripter", title: "Scripter", desc: "Complete the whole MAXScript course.", icon: "type" },
  { id: "streak", title: "Rhythm", desc: "Learn 3 days in a row.", icon: "flame" },
  { id: "collector", title: "Collector", desc: "Complete two courses.", icon: "layers" },
  { id: "master", title: "Scene master", desc: "Complete every lesson on the platform.", icon: "trophy" }
];
