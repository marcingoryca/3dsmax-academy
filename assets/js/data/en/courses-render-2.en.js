/* WIZJA — English: courses-render-2.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "swiatlo",
    title: "Light and rendering",
    subtitle: "Physical light, HDRI and renderers — from setup to a believable frame.",
    level: "Intermediate",
    hours: 4,
    accent: "#fbbf24",
    palette: ["#fbbf24", "#f97316"],
    motif: "light",
    icon: "sun",
    description: "Learn to light a scene deliberately in 3ds Max: from three-point setup through HDRI to choosing a renderer and quality settings.",
    outcomes: ["You build a readable light setup.", "You use HDRI and ambient light.", "You choose the renderer and quality settings."],
    modules: [
      { title: "Light", lessons: [
        l("r-05","Three-point lighting",16,60,"Key, fill and rim are the alphabet of lighting.",[
          lead("Good lighting is not about adding many lamps. It is about deciding what should be brightest and what should disappear into shadow."),
          demo("light"),
          list("The key shapes the form and casts the main shadow.","The fill opens up shadows on the opposite side.","The rim separates the object from the background.","A softbox gives soft shadows; a small source gives hard ones."),
          steps("Place the key at 30–45° to the camera.","Add a fill at about 1/3 the key's strength.","Add a rim behind the object.","Turn off each lamp in turn and watch what disappears."),
          tip("One shadow first", "Before adding more lights, check that the key alone gives a readable form. The rest is only there to help."),
          exercise("Studio setup", "Build classic three-point lighting for a simple object.", "The key shapes the form", "The fill does not kill the shadow", "The rim separates the object from the background")
        ]),
        l("r-06","HDRI and ambient light",16,60,"An HDRI is an entire environment in one file.",[
          lead("An HDRI map gives realistic reflections and soft ambient light. It is the fastest way to stop the scene looking “empty”."),
          list("A Dome Light or Environment Map loads the HDRI.","Rotating the HDRI changes the direction of light and reflections.","Exposure and GI control the indirect brightness.","Not every scene needs an HDRI — sometimes a gradient is enough."),
          steps("Load the HDRI as the environment.","Rotate the map so the light comes from a sensible side.","Tune the intensity and exposure.","Add your own light if the HDRI gives too little contrast."),
          warn("HDRI is not magic", "Just loading the map does not guarantee a good image. The light direction and what reflects in the material are what count."),
          exercise("Scene in HDRI", "Light the object with HDRI only, then add one rim light.", "Reflections are readable", "The light direction makes sense", "The object does not merge with the background")
        ]),
        l("r-07","V-Ray, Corona, Arnold — which renderer?",16,60,"A renderer is a tool, not a religion.",[
          lead("V-Ray, Corona and Arnold have different strengths, but the rules of the world are the same. The choice depends on the project, the team and the hardware."),
          list("V-Ray: flexibility and a large ecosystem.","Corona: simplicity and fast arch-viz lookdev.","Arnold: consistency with a film pipeline.","All of them support PBR, GI and denoise."),
          steps("Set the renderer in Render Setup.","Check the scene units and scale.","Do a test at a small resolution.","Compare time and the character of the light, not just sample count."),
          tip("Do not change renderer mid-project", "Each uses different materials and settings. Switching at the end means rewriting half the scene."),
          exercise("Renderer test", "Render the same frame in two renderers and compare time and look.", "Same frame and lighting", "Saved settings", "Conclusions: time, noise, character")
        ]),
        l("r-08","Render settings and denoise",16,60,"More samples does not always mean better.",[
          lead("Render quality is a trade-off: time, noise and detail. Denoise can save a frame, but it can also eat fine textures."),
          list("Samples control noise, not sharpness.","Denoise works best on moderate noise.","Clamp and exposure help control blown-out areas.","Keep test settings separate from final ones."),
          steps("Set a test resolution of 50%.","Render with low samples and denoise.","Raise samples only where you see noise.","Compare detail before and after denoise."),
          warn("Forcing denoise", "Over-aggressive denoise smooths texture and creates plastic patches. Better a little noise than lost detail."),
          exercise("Test render", "Find the minimum settings that give a clean image without losing detail.", "Test at 50% resolution", "Denoise under control", "Final settings saved")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: light and rendering",
      questions: [
        { q:"What is the fill light for?", options:["Casting the main shadow", "Opening up shadows on the opposite side", "Rendering", "Modeling"], answer:1, explain:"The fill complements the key light and opens up shadows." },
        { q:"What does an HDRI provide?", options:["Only the background color", "Ambient light and reflections", "A new mesh", "A script"], answer:1, explain:"An HDRI provides both lighting and environment reflections." },
        { q:"What do samples control in a render?", options:["Texture sharpness", "Noise level", "Object count", "Light color"], answer:1, explain:"More samples reduce noise but increase render time." },
        { q:"When is denoise risky?", options:["When noise is moderate", "When it is too aggressive and eats detail", "When the render is small", "Never"], answer:1, explain:"Too much denoise smooths textures and creates patches." }
      ]
    }
  });

  c({
    id: "rendering",
    title: "Production rendering",
    subtitle: "Camera, lookdev, passes and final output — a render ready to publish.",
    level: "Advanced",
    hours: 4,
    accent: "#22d3ee",
    palette: ["#22d3ee", "#6366f1"],
    motif: "render",
    icon: "camera",
    description: "Finish the image in 3ds Max: deliberate camera, production materials, render passes and publishing without compromise.",
    outcomes: ["You set the camera and framing for the final render.", "You build materials that hold up to close-ups.", "You work with passes and output."],
    modules: [
      { title: "Production", lessons: [
        l("r-09","Product camera",16,60,"The camera decides what the viewer sees and at what scale.",[
          lead("Focal length, distance and camera height change the proportions of the object. It is a compositional decision, not a technical one."),
          demo("camera"),
          list("A long lens flattens perspective and organizes the product.","A short lens dramatizes but distorts.","Camera height changes whether the object dominates or feels neutral.","DOF guides the eye, but must not blur the key detail."),
          steps("Place the camera at the height of the object's center.","Choose the focal length for the character of the frame.","Turn on the safe frame.","Check the framing in the target aspect ratio, not just in the viewport."),
          keys([["C","Camera view"],["Shift+F","Safe frame"],["Ctrl+C","Fit camera to view"]]),
          tip("Framing first, light second", "Set the light for a specific frame. Otherwise you will redo the setup with every camera change."),
          exercise("Product frame", "Set the camera for a product shot with a readable hierarchy.", "Frame in the target aspect ratio", "Perspective without distortion", "The object has breathing room")
        ]),
        l("r-10","Lookdev and production materials",18,70,"A material has to look good from 20 cm away too.",[
          lead("Lookdev is not a one-off shader. It is checking how the material responds to light, angle and close-up."),
          demo("material"),
          list("A micro-bevel catches light on the edge.","A roughness map breaks up perfect smoothness.","A normal map adds detail without geometry.","Check the material at three camera distances."),
          steps("Build a basic PBR material.","Add a micro-bevel to the edges.","Add a roughness map with subtle variation.","Check the close-up and the wide shot.","Compare with the reference under the same light."),
          warn("A material from only one angle", "A material that looks good from one side can shine like plastic from another. Watch it in motion and from different angles."),
          exercise("Material for a close-up", "Refine a material that holds up in a close shot.", "Micro-bevel on the edge", "Roughness varies", "No visible texture repetition")
        ]),
        l("r-11","Render passes and AOVs",18,65,"One render is not all the data.",[
          lead("Render passes split the image into components: color, shadow, reflections, AO. You can then correct the image without rendering the scene again."),
          list("Beauty is the finished image.","AO and Shadow help refine contact and weight.","Reflection and Refraction are useful for glass and metal.","Save passes in a format that does not lose range — e.g. EXR."),
          steps("Enable Render Elements in Render Setup.","Add AO, Shadow and Reflection.","Render the scene and check each element.","Composite them in post or in the Compositor."),
          warn("Passes “just in case”", "Every element increases memory and time. Enable only the ones you will really use."),
          exercise("Three passes", "Render the scene with Beauty, AO and Shadow and compare what each adds.", "Passes visible in the output", "Saved without clipping", "Conclusions for correction")
        ]),
        l("r-12","Final render and publishing",16,60,"The last 10% of the work decides how the image is received.",[
          lead("The final is not just a higher resolution. It is consistent framing, a sensible format and a version you can show."),
          list("PNG 8/16-bit for presentation, EXR when you need data.","Settle the frame aspect ratio before the final render.","Subtle grain and vignette help, but do not save bad lighting.","Save a working version and a final version — comparing teaches the most."),
          steps("Set the target resolution and aspect ratio.","Turn on denoise and check it is not eating detail.","Render the final and inspect it at 100%.","Save the file with a readable version name."),
          note("Consistency wins", "A series of three frames in consistent light and color looks better than one flashy render with no context."),
          exercise("Finished render", "Deliver the final render with a caption: goal, format and lighting decisions.", "One final file", "Frame in the target aspect ratio", "Short description of decisions")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: production rendering",
      questions: [
        { q:"What does a long lens give a product shot?", options:["Strong distortion", "Flattened perspective and order", "No sharpness", "Noise"], answer:1, explain:"A long lens reduces distortion and organizes proportions." },
        { q:"Why use roughness maps?", options:["To change the mesh", "To add variation to reflections", "To add a camera", "To turn off shadows"], answer:1, explain:"A roughness map breaks up a surface's perfect smoothness." },
        { q:"What are render passes for?", options:["Modeling", "Correcting the image components separately", "Changing the renderer", "UVs"], answer:1, explain:"Passes split the image into elements that can be corrected separately." },
        { q:"When does EXR beat PNG?", options:["When you need a wider tonal range", "Always, because it is smaller", "Only for modeling", "Never"], answer:0, explain:"EXR stores more data, which is useful in post-production." }
      ]
    }
  });

  c({
    id: "skryptowanie",
    title: "MAXScript and automation",
    subtitle: "Write your first script that does the repetitive work for you.",
    level: "Advanced",
    hours: 3.5,
    accent: "#a78bfa",
    palette: ["#a78bfa", "#f472b6"],
    motif: "script",
    icon: "type",
    description: "Learn MAXScript from the first command to your own tool: variables, loops, functions and macros that speed up your work.",
    outcomes: ["You write and run simple scripts.", "You manipulate the scene from code.", "You package a script as a macro or your own tool."],
    modules: [
      { title: "MAXScript", lessons: [
        l("r-13","Your first MAXScript",14,55,"A single line of code is automation too.",[
          lead("MAXScript is the built-in language of 3ds Max. You do not have to be a programmer to write a script that saves ten clicks a day."),
          list("The Listener (F11) shows results and accepts commands.","The MAXScript Editor opens from Utilities or through New Script.","The $ sign refers to the selected object.","Any command can be done by hand and then saved as code."),
          steps("Open the MAXScript Listener (F11).","Type box() and press Enter.","Check what object appeared in the scene.","Save the command in a new script and run it."),
          keys([["F11","MAXScript Listener"],["Ctrl+E","Run script"],["Ctrl+S","Save script"]]),
          tip("Record, do not guess", "Turn on Macro Recorder and do the operation by hand. You get ready-made code you can simplify."),
          exercise("First object from code", "Create a script that adds a box with given dimensions.", "The script runs without errors", "The object has a name", "The dimensions are parameters")
        ]),
        l("r-14","Variables, loops and functions",16,60,"Code becomes useful when it stops being a one-off.",[
          lead("A variable stores a value, a loop repeats an operation, and a function gives it a name. Those are the three things that turn a script into a tool."),
          list("Declare variables with an equals sign: x = 10.","for obj in selection do — a loop over selected objects.","fn name arguments = (...) defines a function.","print and format show the result in the Listener."),
          steps("Store the list of objects in a variable.","Loop through the collection and change each object's height.","Wrap the operation in a function with a parameter.","Call the function with different values."),
          warn("Meaningless names", "a, b, c work, but in a week they say nothing. Name variables by function, e.g. wallHeight, offsetX."),
          exercise("Loop over the selection", "Write a script that moves every selected box 10 units up.", "Works for many objects", "Does not modify other objects", "The result shows in the Listener")
        ]),
        l("r-15","A script that changes the scene",16,65,"Automation makes sense when it touches real work.",[
          lead("The best scripts solve a specific problem: set pivots, rename objects, array objects or prepare the scene for export."),
          list("$.pos, $.rotation and $.scale are the object's transforms.","$.name changes the name.","collect and filter select objects by rule.","Undo records the operation as one step."),
          steps("Select the objects to process.","Build the list with filter or collect.","Loop through, renaming and re-pivoting each object.","Check the result and undo to test again."),
          tip("Always test on a copy", "Run a script that changes the whole scene on three objects first. Only then on the whole file."),
          exercise("Scene clean-up", "Write a script that renames selected objects and sets their pivot to the base.", "Names by pattern", "Pivot at the bottom of the shape", "The operation is undoable")
        ]),
        l("r-16","Your own tool and macro",18,70,"A script with a button becomes a tool.",[
          lead("A macro lets you run a script with one click or shortcut. That is the difference between code in a drawer and a tool you actually use."),
          list("macroScript creates a command available in 3ds Max.","You can assign a shortcut or add a button to a toolbar.","A rollout builds a simple interface with fields and buttons.","A good script has a description, a version and error protection."),
          steps("Wrap the working script in macroScript.","Give it a name, category and description.","Add a keyboard shortcut or a button.","Test it in a new scene."),
          note("A tool should be boring", "The best tools are predictable. Instead of a flashy interface, make three fields that do exactly what is needed."),
          exercise("Your own macro", "Turn the scene-organizing script into a macro with a button.", "Macro visible in 3ds Max", "It has a readable name and description", "It works in a new scene")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: MAXScript",
      questions: [
        { q:"What is the MAXScript Listener for?", options:["Rendering", "Typing commands and previewing results", "Modeling", "UVs"], answer:1, explain:"The Listener accepts commands and shows their results." },
        { q:"What does the loop for obj in selection do do?", options:["Creates a camera", "Repeats an operation for the selected objects", "Changes the renderer", "Saves the file"], answer:1, explain:"The loop iterates over the collection of selected objects." },
        { q:"Why use functions?", options:["To make code longer", "To name an operation and reuse it", "To delete the scene", "To change color"], answer:1, explain:"A function packages logic into a reusable block." },
        { q:"What does macroScript do?", options:["Creates a command run with one click", "Renders an animation", "Changes the mesh", "Deletes materials"], answer:0, explain:"macroScript saves the script as a command available in the interface." }
      ]
    }
  });
})();
