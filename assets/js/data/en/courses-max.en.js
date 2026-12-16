/* WIZJA — English: courses-max.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "fundamenty",
    title: "3ds Max foundations",
    subtitle: "Interface, navigation and your first model — with no guesswork.",
    level: "Basics",
    hours: 4,
    accent: "#00b8a3",
    palette: ["#00b8a3", "#38bdf8"],
    motif: "origin",
    icon: "compass",
    description: "Learn the logic of 3ds Max: viewports, the Command Panel, transforms and Editable Poly. This is the foundation for all the work that follows.",
    outcomes: ["You move around the interface confidently.", "You set units and organize your scene.", "You model simple shapes in Editable Poly."],
    modules: [
      { title: "Starting out in 3ds Max", lessons: [
        l("m-01","An interface that makes sense",14,50,"3ds Max looks dense, but it follows a clear logic.",[
          lead("Most of your work happens in three places: the viewports, the Command Panel and the toolbar. Everything else is shortcuts and consequence."),
          list("The Command Panel holds Create, Modify, Hierarchy, Motion, Display and Utilities.","Viewports show the scene from different angles.","The Quad menu (right mouse button) offers the most common commands right under the cursor.","The Time slider and track bar are for animation, not modeling."),
          steps("Set units: Customize → Units Setup → Metric → Meters.","Turn on autosave and check the backup folder.","Arrange the workspace for your monitor.","Save the starter file as scene_start.max."),
          keys([["Q","Select"],["W","Move"],["E","Rotate"],["R","Scale"],["Alt+W","Maximize viewport"],["Ctrl+S","Save"]]),
          tip("The right mouse button is a shortcut", "The Quad menu is faster than hunting for a command in the menu. After a week of work you use it without thinking."),
          warn("Do not model in random units. Visualization without scale means trouble with light, the camera and proportions."),
          exercise("Startup setup", "Get 3ds Max ready to work and save scene_start.max.", "Units set to meters", "Autosave enabled", "A clear workspace")
        ]),
        l("m-02","Navigation and viewports",14,50,"The camera is your eyes. Navigation has to become muscle memory.",[
          lead("Orbit, pan and zoom are three moves you make hundreds of times a day. Without them, every edit is a struggle."),
          list("Alt + middle mouse button orbits the view.","The middle mouse button pans the view.","The mouse wheel zooms.","Z frames the selected objects, Alt+W maximizes the viewport.","The F, T, L and P keys switch views."),
          steps("Create a few boxes in different places.","Walk all the way around the scene without losing orientation.","Zoom in on a detail and come back to a wide shot.","Save your favorite perspective view."),
          keys([["Alt+MMB","Orbit"],["MMB","Pan"],["Z","Zoom Extents"],["Alt+W","Maximize"],["F / T / L / P","Views"]]),
          tip("Work in perspective", "Orthographic views are good for aligning things, but judge the form in perspective. That is where the user will see it."),
          exercise("Scene fly-around", "Build five boxes and walk around them without losing the framing.", "Smooth orbit", "Quick framing with the Z key", "A return to the saved view")
        ]),
        l("m-03","Objects, transforms and the pivot",16,55,"Every object has a transform and a point of reference.",[
          lead("Move, rotate and scale change an object relative to its pivot. A badly placed pivot can ruin the simplest operation."),
          list("The pivot is the point around which you rotate and scale.","The World, Local and View coordinate systems change how the axes behave.","Snap (S) helps you place objects to the centimeter.","Reset XForm clears the transform history."),
          steps("Create a Box and put its pivot on a corner.","Rotate the object around the new pivot.","Turn on snapping and place two objects perfectly side by side.","Apply Reset XForm and check that nothing moved."),
          warn("Non-uniform scaling before modifiers", "It can break wall thickness and chamfers. Apply Reset XForm before you add modifiers."),
          exercise("A set of blocks", "Build a simple set of solids aligned to the grid.", "Pivot placed deliberately", "Snapping works", "No accidental rotations")
        ]),
        l("m-04","Editable Poly from the inside",18,65,"Real modeling starts after Convert to Editable Poly.",[
          lead("Editable Poly gives you access to vertices, edges, borders, polygons and elements. That is five levels of editing on a single mesh."),
          list("Level 1: Vertex, 2: Edge, 3: Border, 4: Polygon, 5: Element.","Extrude pushes the selection out, Inset shrinks it inward.","Bevel combines an extrusion with a chamfer.","Bridge connects two borders with new geometry."),
          steps("Create a Box and Convert to Editable Poly.","Enter the Polygon level (4).","Select the top face and do an Inset.","Extrude it out and add a Bevel.","Switch to Vertex and fix the proportions."),
          keys([["1–5","Sub-object levels"],["Q","Select"],["Shift+Move","Clone"],["Ctrl+Z","Undo"]]),
          tip("Less clicking, more looking", "After every Extrude, rotate the view and check the silhouette. Modeling “flat” hides mistakes."),
          exercise("A box with a hole", "Make a solid with a recess and a chamfered edge.", "Correct Inset", "Controlled Extrude", "Bevel with no self-intersections")
        ]),
        l("m-05","Scene organization and saving",14,50,"A file you can find your way around is half the battle.",[
          lead("A scene grows faster than you think. Names, layers and groups save hours when it is time to revise."),
          list("The Scene Explorer shows the hierarchy and lets you filter it.","Layers group objects logically, e.g. walls, furniture, lights.","Groups are convenient but make it harder to reach inside.","File → Archive packs the scene together with its textures."),
          steps("Name every object by its function.","Create layers: architecture, furniture, lighting, cameras.","Group repeating elements.","Run Archive and check that the textures are in the package."),
          note("Names matter", "An object called “Box023” says nothing. “wall_kitchen_north” says everything — including to a coworker."),
          exercise("Tidy file", "Organize the scene from the previous lessons.", "Layers named logically", "No unnamed objects", "Archive includes the textures")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: 3ds Max foundations",
      questions: [
        { q:"What does Alt + middle mouse button do?", options:["Clones an object", "Orbits the view", "Opens the Material Editor", "Renders the scene"], answer:1, explain:"It is the default orbit shortcut in the viewport." },
        { q:"What is the pivot for?", options:["For rendering", "As the reference point for transforms", "For saving the file", "For UVs"], answer:1, explain:"The pivot defines what the object rotates and scales around." },
        { q:"Which Editable Poly level corresponds to polygons?", options:["1", "2", "4", "5"], answer:2, explain:"Level 4 is Polygon; 5 is Element." },
        { q:"What does File → Archive do?", options:["Deletes the scene", "Packs the scene with its assets", "Changes the renderer", "Converts the mesh"], answer:1, explain:"Archive collects the file and its dependencies, such as textures." }
      ]
    }
  });
})();
