/* WIZJA — English: courses-render.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "materialy",
    title: "PBR materials and textures",
    subtitle: "Slate Material Editor, Physical Material and maps that respond to light.",
    level: "Basics+",
    hours: 4,
    accent: "#22d3ee",
    palette: ["#22d3ee", "#6366f1"],
    motif: "color",
    icon: "palette",
    description: "Learn to build PBR materials in 3ds Max: from Physical Material through maps to a consistent arch-viz lookdev.",
    outcomes: ["You build materials in the Slate Material Editor.", "You understand PBR maps and color space.", "You create believable glass, metal and fabric."],
    modules: [
      { title: "PBR in 3ds Max", lessons: [
        l("r-01","Slate Material Editor and Physical Material",16,60,"One good material starts with understanding its inputs.",[
          lead("Physical Material is the modern PBR standard in 3ds Max. You will build most realistic surfaces on it."),
          demo("material"),
          list("The Slate Material Editor (M) shows a material as a graph.","Base Color is the color/albedo, not the reflection color.","Roughness controls how blurred the reflections are.","Metalness separates dielectrics from metals.","IOR and a Normal map refine the realism."),
          steps("Open the Slate Material Editor.","Create a Physical Material and assign it to the object.","Set Base Color, Roughness and Metalness.","Add Normal Bump and check the result in the viewport."),
          keys([["M","Material Editor"],["Shift+M","Compact/Slate"],["F3","Wireframe/Shaded"]]),
          warn("Plastic that is too smooth", "Roughness 0 and metalness 0 do not make “clean plastic” — they make a strangely perfect surface. Real materials vary."),
          exercise("Three materials", "Make plastic, metal and a matte surface.", "Roughness chosen deliberately", "Metalness is not random", "The materials look different")
        ]),
        l("r-02","PBR maps and UVW",18,65,"A texture without correct UVs is a lottery.",[
          lead("PBR maps describe color, micro-detail and reflections. For them to work, the geometry needs sensible UVW."),
          list("Bitmaps are the most common source of maps.","Base Color, Roughness and Normal are the basic set.","Color space matters: color and normals are not linear data.","UVW Map and Unwrap UVW control the mapping."),
          steps("Add UVW Map to the object.","Fit the gizmo size and orientation.","Load the maps through Bitmap in Slate.","Check that the Normal map is not blown out."),
          warn("Wrong color space", "A normal map loaded as sRGB looks wrong. Set technical data to Linear/Non-Color."),
          exercise("Material with maps", "Build a material with Base Color, Roughness and Normal.", "UVW correct", "Color space set", "No visible texture stretching")
        ]),
        l("r-03","Arch-viz materials",18,65,"Glass, metal, wood and fabric each follow different rules.",[
          lead("In arch-viz, realism comes from detail: micro-bevels, grime and subtle roughness variation."),
          list("Glass: transmission, IOR, no metalness.","Metal: metalness 1 and color in Base Color.","Wood: a color map + normal + roughness variation.","Fabric: high roughness and a subtle normal."),
          steps("Build a simple glass material.","Add micro-bevels to the edges.","Make a metal with grime in roughness.","Compare matte and lacquered wood."),
          tip("Grime is realism", "Perfectly clean materials look artificial. Subtle dirt and unevenness make a huge difference."),
          exercise("Material samples", "Prepare 4 samples: glass, metal, wood, fabric.", "Glass has the correct IOR", "Metal reacts to the environment", "Wood has roughness variation")
        ]),
        l("r-04","Libraries and consistency",14,55,"A material made once should work in the next project.",[
          lead("A good material library saves days. Names, categories and consistent parameters are an investment."),
          list("Save materials to a .mat library.","Use names like wood_oak_matte, not Material #23.","Keep shared maps in one folder.","Color consistency across shots builds a professional look."),
          steps("Organize the materials in the scene.","Save the key ones to the library.","Set the shared maps and paths.","Make a test render of the samples."),
          note("Consistency wins", "A series of shots in one light and material looks better than a single flashy frame with no context."),
          exercise("Your own library", "Save 5 materials to a library with readable names.", "Names describe the material", "Maps are in one folder", "The library opens in a new scene")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: materials",
      questions: [
        { q:"What does Roughness control?", options:["Base color", "How blurred the reflections are", "Polygon count", "Exposure"], answer:1, explain:"Roughness decides how sharp or blurred the reflections are." },
        { q:"Why should a Normal map be Linear/Non-Color?", options:["It is data, not color", "It is heavy", "The renderer always requires it", "It does not matter"], answer:0, explain:"Normal maps store vectors, not sRGB color." },
        { q:"How do you make believable metal?", options:["Metalness 0 and high roughness", "Metalness 1 and color in Base Color", "White color only", "No reflections"], answer:1, explain:"Metals reflect tinted light; metalness 1 is the baseline." },
        { q:"Why save materials to a library?", options:["To make the file bigger", "To reuse them in other projects", "To turn off rendering", "To remove UVs"], answer:1, explain:"A library keeps consistency and saves time." }
      ]
    }
  });
})();
