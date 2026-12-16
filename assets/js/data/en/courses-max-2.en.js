/* WIZJA — English: courses-max-2.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "modelowanie",
    title: "Hard-surface modeling",
    subtitle: "A clean mesh and deliberate shapes — from blockout to detail.",
    level: "Basics+",
    hours: 4,
    accent: "#38bdf8",
    palette: ["#38bdf8", "#34d399"],
    motif: "mask",
    icon: "penTool",
    description: "Learn to build hard surfaces in 3ds Max: from blockout through Editable Poly to TurboSmooth and booleans.",
    outcomes: ["You build forms from simple solids.", "You control topology for TurboSmooth.", "You use modifiers and booleans deliberately."],
    modules: [
      { title: "Block and detail", lessons: [
        l("m-06","Blockout and proportions",14,50,"A good model starts with big shapes, not with bolts.",[
          lead("Blockout is a decision about proportions. If the shape is wrong, detail will not save it."),
          list("Start with boxes and cylinders.","Check the silhouette from several views.","Set real-world scale from the very first object.","Add details only after the shape is approved."),
          steps("Gather references and settle the dimensions.","Build the main shapes without chamfers.","Place the camera at eye height.","Compare the silhouette with the reference."),
          tip("Proportion first, smoothness later", "TurboSmooth will not fix a bad form. Smooth only once the shape is right."),
          exercise("Object blockout", "Build a blockout of an object of your choice in 5–10 solids.", "Real-world scale", "A readable silhouette", "No details at this stage")
        ]),
        l("m-07","Editable Poly: extrude, bevel, inset",18,65,"These three operations will build 80% of your models.",[
          lead("Extrude, Bevel and Inset are the core Editable Poly tools. The difference between them decides whether an edge looks sharp or soft."),
          list("Extrude pushes geometry out along the normal.","Inset creates a smaller copy of the selection in the same plane.","Bevel combines an extrusion with an edge chamfer.","Chamfer rounds an edge without adding polygons all over."),
          steps("Enter the Polygon level.","Select a face and do an Inset.","Extrude it out.","Add a Bevel so the edge catches the light.","Check mesh density in the Wireframe view."),
          keys([["4","Polygon level"],["Shift+Move","Clone"],["Alt+Click","Edge loop"],["Ctrl+Z","Undo"]]),
          warn("Too large a Bevel value", "It can create self-intersections and ugly shading instantly. Start with small values and watch the silhouette."),
          exercise("Panel with a recess", "Build a rectangular panel with a recess and a chamfer.", "Even spacing", "No self-intersections", "The edge catches light")
        ]),
        l("m-08","Modifiers: TurboSmooth and Chamfer",16,60,"A stack of modifiers is the history of your model.",[
          lead("The order of modifiers matters. TurboSmooth smooths, Chamfer rounds edges, and Symmetry mirrors half the model."),
          demo("topology"),
          list("TurboSmooth: set iterations separately for the viewport and the renderer.","Chamfer modifier: control the chamfer without rewriting the mesh.","OpenSubdiv offers an alternative smoothing method.","Supporting edges keep the form sharp."),
          steps("Add TurboSmooth to a simple box.","Set 1 iteration in the viewport and 2 in the renderer.","Add supporting loops near the edges.","Compare the result with the Chamfer modifier."),
          tip("Keep the viewport fast", "Render at higher quality, but keep lower iterations in the viewport. Fluid work matters more than a perfect preview."),
          exercise("Smooth cube", "Make a shape that stays sharp despite TurboSmooth.", "Supporting loops in the right places", "Iterations set separately", "No “soapy” look")
        ]),
        l("m-09","Booleans and mesh cleanup",16,55,"Booleans are fast, but they do not forgive a messy mesh.",[
          lead("ProBoolean can cut a hole in seconds. Trouble starts when the mesh is uneven or objects intersect each other."),
          list("ProBoolean works best on closed, clean solids.","After a boolean, check the topology around the cut.","Weld and Target Weld fix stray vertices.","STL Check finds holes and geometry problems."),
          steps("Prepare two closed solids.","Run ProBoolean → Subtraction.","Enter Editable Poly and inspect the cut edges.","Clean up the vertices and add a Chamfer."),
          warn("Do not boolean everything", "If you can make the opening in Editable Poly with Inset and Extrude, it will often be cleaner than a boolean."),
          exercise("Window in a wall", "Cut an opening in a solid and get the edge in order.", "The solids were closed", "The cut edge is clean", "No duplicate vertices")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: hard-surface modeling",
      questions: [
        { q:"What does a good model start with?", options:["Details and bolts", "Blockout and proportions", "A material", "A render"], answer:1, explain:"Big shapes and the silhouette come first; details only later." },
        { q:"What does Bevel do in Editable Poly?", options:["Deletes a face", "Combines an extrusion with an edge chamfer", "Changes the renderer", "Adds a camera"], answer:1, explain:"Bevel extrudes the selection and chamfers the edge at the same time." },
        { q:"Which modifier smooths the mesh?", options:["Chamfer", "TurboSmooth", "Shell", "Symmetry"], answer:1, explain:"TurboSmooth (or OpenSubdiv) smooths the surface." },
        { q:"When is a boolean the most risky?", options:["On clean, closed solids", "On a dirty or open mesh", "On a simple box", "When you use Chamfer"], answer:1, explain:"Booleans do not forgive holes or intersecting faces." }
      ]
    }
  });

  c({
    id: "archviz",
    title: "Arch-viz and interiors",
    subtitle: "Walls, windows, furniture and optimization — a scene that looks like a project.",
    level: "Intermediate",
    hours: 4,
    accent: "#34d399",
    palette: ["#34d399", "#38bdf8"],
    motif: "frame",
    icon: "frame",
    description: "Build a convincing interior in 3ds Max: from the floor plan and walls, through window details, to a light scene ready to render.",
    outcomes: ["You model architecture at real scale.", "You build details that sell the scale.", "You optimize the scene with instances and proxies."],
    modules: [
      { title: "Arch-viz", lessons: [
        l("m-10","Architectural modeling",20,70,"Walls, openings and floor plans — working at real scale.",[
          lead("In arch-viz, scale and logic are what count. A wall has thickness, a window has a frame, and the floor plan has real dimensions."),
          list("Splines + Extrude is a fast way to build walls.","Editable Poly lets you add openings and recesses.","Grid snapping and units are your friends.","Model wall thickness, not single planes."),
          steps("Import or draw the room's floor plan.","Build the walls as splines and pull them out with Extrude.","Cut the openings for windows and doors.","Add the floor and ceiling as separate elements."),
          tip("Keep the wall thickness", "A single plane looks good from only one side. An interior needs thickness so light and shadow behave correctly."),
          exercise("Room from a floor plan", "Build a room from a simple floor plan.", "Real dimensions", "Walls have thickness", "Openings for a window and a door")
        ]),
        l("m-11","Windows, doors and details",18,65,"Details sell the scale.",[
          lead("A window is not just a hole. The frame, the glass, the sill and the reveal build the credibility of the whole interior."),
          list("A frame made of profiles and glass as a separate material.","Make repeating elements instances.","Chamfer the profile edges — they will catch the light.","Do not model details that the camera cannot see."),
          steps("Build a simple window frame from boxes.","Add the glass as a thin solid.","Chamfer the profiles.","Clone the window as an instance for the other openings."),
          warn("Glass with no thickness", "A thin plane can produce odd reflections and shadows. In arch-viz it is better to use a solid with real thickness."),
          exercise("Modular window", "Build a window with a frame, glass and a sill.", "The frame has chamfered edges", "The glass is a separate material", "The element can be cloned as an instance")
        ]),
        l("m-12","Furniture and assets",16,60,"A good asset is a readable shape with sensible topology.",[
          lead("A chair, a lamp or a sofa does not need millions of polygons. A well-chosen form and a few chamfers are enough."),
          demo("topology"),
          list("Start with blocks, then round them off.","Use Chamfer and TurboSmooth locally.","Instances save memory with repeating furniture.","Put the pivot at the base so the asset is easy to place."),
          steps("Build the furniture shape from boxes.","Add the seat, the back and the legs.","Round the edges with Chamfer.","Set the pivot at floor level.","Save the asset to your own library."),
          exercise("Chair in 30 minutes", "Build a simple chair with a readable silhouette.", "Pivot on the floor", "Edges chamfered", "Fewer than 20k polygons")
        ]),
        l("m-13","Scene optimization",14,55,"An arch-viz scene is not one model but hundreds of objects.",[
          lead("Optimization is not just polygon count. It is instances, proxies, layers and deliberately turning off what you cannot see."),
          list("Instances instead of copies for repeating furniture.","Proxies (V-Ray/Corona/Arnold) for heavy assets.","Layers let you hide elements you do not need.","Remove geometry outside the frame if it does not affect reflections."),
          steps("Count the objects and find the heaviest assets.","Turn repeating furniture into instances.","Swap heavy plants for proxies.","Tidy the layers and hide what is unnecessary."),
          warn("Optimize before you render", "Do not wait until the scene stops opening. Bring order as you go, not at the end."),
          exercise("A lighter scene", "Optimize the scene from the previous lessons.", "Repeating objects as instances", "Heavy assets as proxies", "Layers tidied up")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: arch-viz and interiors",
      questions: [
        { q:"Why should walls in arch-viz have thickness?", options:["To make them heavier", "For correct light, shadow and the view of the interior", "So booleans work", "They should not"], answer:1, explain:"Thickness affects shadows, reveals and the realism of the interior." },
        { q:"Why chamfer window profiles?", options:["To hide the glass", "So the edge catches the light", "To make the file bigger", "To turn off rendering"], answer:1, explain:"A chamfer produces a thin highlight line that sells the detail." },
        { q:"Where is the best place for a furniture pivot?", options:["In the middle of the mesh", "At floor / base level", "Far outside the object", "It does not matter"], answer:1, explain:"A pivot at the base makes it easy to place the asset on the floor." },
        { q:"Why use proxies for heavy assets?", options:["To increase the number of files", "To lighten the scene and the viewport", "To remove materials", "To turn off the lights"], answer:1, explain:"A proxy swaps heavy geometry for a lightweight representation." }
      ]
    }
  });
})();
