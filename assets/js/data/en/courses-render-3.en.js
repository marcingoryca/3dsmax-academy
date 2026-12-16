/* WIZJA — English: courses-render-3.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "projekt",
    title: "Project: product visualization",
    subtitle: "From brief to final render — a complete project in 3ds Max.",
    level: "Advanced",
    hours: 4,
    accent: "#f59e4a",
    palette: ["#f59e4a", "#22d3ee"],
    motif: "hero",
    icon: "target",
    description: "Combine all your skills into one project: brief, blockout, materials, lighting, camera and the final product render.",
    outcomes: ["You run a project from brief to final.", "You make deliberate visual decisions.", "You deliver a consistent render ready to publish."],
    modules: [
      { title: "Final project", lessons: [
        l("r-17","Brief, references and moodboard",14,55,"A good render starts before 3ds Max.",[
          lead("A brief is not a formality. It answers the questions: what are we selling, to whom, in what mood and in what format."),
          list("Collect 5–8 references: lighting, materials, framing.","Write down what exactly you like in each.","Settle the aspect ratio and where it will be published.","Define the hero of the frame and what should disappear into the background."),
          steps("Write the project goal in one sentence.","Collect the references in one folder.","List 3 things you want to achieve.","List 3 things you want to avoid."),
          tip("A reference is not a copy", "Do not copy someone else's frame. Extract the principle from it: light direction, contrast, type of background. Apply it to your own object."),
          exercise("One-page brief", "Prepare a brief: goal, audience, format, mood and 5 references.", "Goal in one sentence", "Format and aspect ratio", "5 references with descriptions")
        ]),
        l("r-18","Blockout and materials",18,70,"Form and scale first, shaders later.",[
          lead("Blockout protects you from polishing a bad idea. Only once the volume and framing work do you add materials."),
          list("Build the object and environment from simple volumes.","Set the camera and check the framing without materials.","Add basic PBR materials.","Refine micro-bevels and roughness only at the end."),
          steps("Build the blockout of the object and background.","Set the camera in the target aspect ratio.","Do a test render with gray materials.","Add materials and check them under the same light.","Save a working version."),
          warn("Materials before form", "If the volume is bad, the best shader will not hide it. The framing and silhouette have to work in grayscale."),
          exercise("Blockout with materials", "Build the scene, set the framing and add basic materials.", "The frame works without materials", "PBR materials are consistent", "Working version saved")
        ]),
        l("r-19","Light, camera and iterations",18,70,"A good image comes from a series of comparisons.",[
          lead("Do not look for the perfect setup in one attempt. Make three lighting variants and compare them in the same frame."),
          demo("light"),
          list("Start with a single key light.","Add fill and rim only where they help.","Change focal length and camera height to compare proportions.","Save every iteration as a separate file or version."),
          steps("Set the key and do a test render.","Add fill and compare the shadow.","Add rim and check separation from the background.","Make a variant with and without HDRI.","Pick the best and justify the choice."),
          tip("Compare, do not guess", "Render variants at the same resolution and put them side by side. Differences only show up in comparison."),
          exercise("Three lighting variants", "Render three lighting versions and choose the best.", "Same frame", "Three different characters of light", "Justified choice")
        ]),
        l("r-20","Final render and presentation",18,70,"A project ends with an image, not a .max file.",[
          lead("The final is a decision about format, resolution and presentation. A render that is not shown in good context loses half its value."),
          list("Set the final resolution and aspect ratio.","Turn on denoise and check the detail at 100%.","Save the final version and the source file.","Prepare a short description: goal, lighting, materials, decisions."),
          steps("Set the final render parameters.","Render the image at full resolution.","Inspect it at 100% and fix errors.","Save the file with a readable name.","Add the project description to your portfolio."),
          keys([["F9","Render"],["Shift+Q","Render Setup"],["Ctrl+S","Save scene"]]),
          note("Consistency wins", "Three frames in one light and material look better than one flashy render with no context."),
          exercise("Project complete", "Deliver the final render and a short description of the design decisions.", "Final render at full resolution", "Source file saved", "Description of goal and decisions")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: final project",
      questions: [
        { q:"What should a good brief contain?", options:["Only a file name", "Goal, audience, format and mood", "A list of errors", "Renderer settings"], answer:1, explain:"A brief organizes visual and technical decisions." },
        { q:"Why do the blockout before materials?", options:["To hide mistakes", "To check form and framing first", "To speed up the render", "To remove the light"], answer:1, explain:"Form and framing must work in grayscale before you add shaders." },
        { q:"What is the hero of a product scene?", options:["A random object", "The product / main object", "Only the background", "The sample count"], answer:1, explain:"Light and composition should support the main object." },
        { q:"How is it best to compare lighting variants?", options:["From memory", "In the same frame and resolution side by side", "Only in the viewport", "Do not compare"], answer:1, explain:"Comparing under the same conditions shows real differences." }
      ]
    }
  });
})();
