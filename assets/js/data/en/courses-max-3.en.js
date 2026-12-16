/* WIZJA — English: courses-max-3.js */
window.WIZJA_LANG = "en";
(function () {
  const { p, h, lead, list, steps, tip, warn, note, keys, quote, demo, exercise, l, c } = window.WD;
  c({
    id: "animacja",
    title: "Animation and motion",
    subtitle: "Keyframes, curves and a camera — motion that makes sense.",
    level: "Intermediate",
    hours: 3.5,
    accent: "#a78bfa",
    palette: ["#a78bfa", "#38bdf8"],
    motif: "motion",
    icon: "play",
    description: "Learn to animate in 3ds Max: from keyframes through the Curve Editor to camera movement and constraints.",
    outcomes: ["You set keyframes and control timing.", "You edit curves in the Curve Editor.", "You animate the camera and objects along a path."],
    modules: [
      { title: "Motion basics", lessons: [
        l("m-14","Keyframes and the timeline",14,50,"Motion starts with a decision: what, when and where.",[
          lead("A keyframe stores a parameter's value at a specific frame. Two keyframes create a change, and timing gives it meaning."),
          list("Set Key records a key manually; Auto Key does it automatically.","Key Filters decide which parameters get recorded.","Time Configuration sets the animation length and FPS.","The track bar shows the keys of the selected object."),
          steps("Set the FPS and animation length in Time Configuration.","Turn on Set Key and place the object in its starting position.","Move to another frame and move the object.","Play the animation and judge the pacing."),
          keys([["N","Auto Key"],["K","Set Key"],["Space","Play"],["/","Show the whole animation"]]),
          tip("Blocking first", "Set the most important poses on key frames, then refine in between. The reverse order wastes time."),
          exercise("Bouncing ball", "Animate a ball bouncing three times.", "Visible change of pace", "Contact with the floor", "A calmer ending")
        ]),
        l("m-15","Curve Editor and timing",16,60,"The timeline says when. The Curve Editor says how.",[
          lead("Animation curves show acceleration and deceleration. That is where motion stops being mechanical."),
          list("Track View → Curve Editor edits values over time.","Tangents determine the character of the motion.","Ease-in/out gives natural acceleration.","Out-of-Range helps loop the motion."),
          steps("Open the Curve Editor for the animated object.","Select a key and change its tangent.","Compare linear motion with smooth motion.","Add a little anticipation before contact."),
          warn("Do not fix every key separately", "Set the overall rhythm first, then the details. Otherwise you lose the character of the motion."),
          exercise("Weight of the ball", "Improve the animation in the Curve Editor so the ball feels heavy.", "Visible ease-in/out", "The contact is springy", "The motion is not linear")
        ]),
        l("m-16","Camera and motion",14,55,"The camera is an actor too.",[
          lead("Good camera animation leads the eye instead of fighting the viewer. Every movement should have a reason."),
          demo("camera"),
          list("A Target Camera lets you aim at a point.","Dolly is moving the camera; zoom changes the focal length.","A longer lens calms; a shorter one dramatizes.","Avoid simultaneous pan/zoom/orbit."),
          steps("Create a Target Camera and set the framing.","Animate the camera position over 3 seconds.","Add a gentle start and stop.","Check the motion in real time."),
          keys([["C","Camera view"],["Shift+F","Safe frame"],["Alt+W","Maximize viewport"]]),
          exercise("Simple dolly", "Make a 3-second camera push-in on an object.", "Smooth start and stop", "Framing readable throughout", "No unnecessary movement")
        ]),
        l("m-17","Constraints and paths",16,60,"Instead of keying everything, let the scene calculate the motion.",[
          lead("A constraint is a rule: an object follows a target, looks at a point or rides along a path. That makes the animation easier to edit."),
          list("Path Constraint drives an object along a spline.","LookAt Constraint aims an axis at a target.","Link Constraint lets you change parent over time.","Position/Rotation Constraint is useful for cameras and lights."),
          steps("Draw a spline and add Path Constraint.","Set the axis and the path percentage.","Add LookAt Constraint for the camera or light.","Animate only what the constraint does not calculate."),
          tip("A constraint is not laziness", "A well-used constraint gives more stable motion than dozens of manual keys."),
          exercise("Flight along a path", "Drive an object along an arc and aim the camera at a target.", "The object does not slide off the path", "The camera looks at the target", "The motion is easy to change")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: animation",
      questions: [
        { q:"What does a keyframe store?", options:["The material color", "A parameter value at a given frame", "The render resolution", "The file name"], answer:1, explain:"A keyframe holds a parameter's value for a specific frame." },
        { q:"What is the Curve Editor for?", options:["Modeling", "Editing curves and timing", "UVs", "Rendering"], answer:1, explain:"The Curve Editor shows how values change over time." },
        { q:"What does Path Constraint do?", options:["Copies an object", "Drives an object along a path", "Changes the material", "Enables denoise"], answer:1, explain:"The object follows the selected spline." },
        { q:"Why does linear motion look artificial?", options:["It is too slow", "It lacks acceleration and deceleration", "It needs a GPU", "It only works in Eevee"], answer:1, explain:"Natural motion has ease-in and ease-out." }
      ]
    }
  });

  c({
    id: "rigging",
    title: "Rigging and characters",
    subtitle: "Bones, Skin and IK — from a simple skeleton to a moving character.",
    level: "Intermediate",
    hours: 4,
    accent: "#f472b6",
    palette: ["#f472b6", "#818cf8"],
    motif: "rig",
    icon: "user",
    description: "Build a skeleton in 3ds Max, bind the mesh with Skin, add IK and get the character ready for animation.",
    outcomes: ["You build a hierarchy of bones and dummies.", "You skin the mesh with the Skin modifier.", "You use the IK solver and the built-in Biped."],
    modules: [
      { title: "Skeleton and deformation", lessons: [
        l("m-18","Bones, dummies and hierarchy",16,60,"A rig is a hierarchy that moves the mesh for you.",[
          lead("In 3ds Max a rig is built from bones, dummies and links. The hierarchy decides what follows what."),
          list("You create bones from Create → Systems → Bones.","A Dummy is an invisible control point.","Linking (Select and Link) sets the parent.","Each bone's pivot matters for rotation."),
          steps("Create a chain of 3–4 bones along the object.","Add a Dummy as the root.","Link the bones to the dummy with Select and Link.","Test the rotation and check that the hierarchy works."),
          keys([["Q","Select"],["W","Move"],["Alt+A","Align"],["Shift+Click","Add to selection"]]),
          tip("Name bones by function", "root, spine_01, arm_L — not Bone001. You will come back to the rig in a week and need to understand it."),
          exercise("First skeleton", "Build a simple rig with 4 bones and a dummy.", "Readable names", "Correct hierarchy", "The whole rig moves")
        ]),
        l("m-19","Skin and weights",18,65,"Automatic weights are a start, not the end.",[
          lead("The Skin modifier binds the mesh to the bones. Weights decide how strongly each bone deforms the vertices."),
          demo("topology"),
          list("Envelopes are a quick start; the Weight Tool gives precision.","The Weight Tool lets you paint bone influence.","Normalize makes the sum of the weights correct.","Test extreme bends, not just subtle poses."),
          steps("Add Skin to the mesh and add all the bones.","Set the envelopes for the main zones.","Open the Weight Tool and fix the problem spots.","Bend the joint 90° and check the deformation."),
          warn("Candy wrapper effect", "Twisting around an axis can pinch the mesh. Extra loops and better weights help, not more modifiers."),
          exercise("Weights under control", "Bind the mesh and get the elbow bend in order.", "Normalized weights", "No collapsed joint", "Extreme pose tested")
        ]),
        l("m-20","IK and solvers",18,70,"IK calculates the angles so the end of the chain reaches the target.",[
          lead("In 3ds Max you add IK through Hierarchy → IK or Animation → IK Solver. The HI solver is the default choice for simple limbs."),
          list("The IK Goal is the target the chain reaches for.","Swivel Angle controls the bend direction of the knee or elbow.","Chain Length limits the number of bones in the solution.","FK and IK can coexist in one rig."),
          steps("Build a chain of two bones.","Add IK Solver → HI Solver.","Pick the end bone as the goal.","Set the swivel angle and test the movement."),
          tip("A controller does not deform", "Make the controller bone a non-deforming bone. Deformation should stay on the proper bones."),
          exercise("Arm with IK", "Build a 3-bone arm and control it with a goal.", "The elbow bends one way", "Swivel angle works", "The rig can be animated")
        ]),
        l("m-21","Biped, CAT and a character rig",20,75,"A ready-made rig is a faster start, but you have to understand it.",[
          lead("Biped and CAT give you ready-made character skeletons. You decide the proportions, the mesh and how it is attached."),
          list("Biped creates a body hierarchy with controls.","CAT offers flexible rigs and presets.","Skin or Physique binds the mesh to the skeleton.","Test 3 poses: neutral, extreme and dynamic."),
          steps("Create a Biped and set the proportions.","Fit the bones to the mesh.","Add Skin and assign the bones.","Fix the weights in the critical areas.","Test the poses and save a version of the rig."),
          note("Do not start with the face", "Body and readable movement first. Facial animation is a separate stage — morphers or a separate face rig."),
          quote("A rig is good when the animator forgets it is there.", "Workshop principle"),
          exercise("Character ready to move", "Prepare a simple character with Biped or CAT.", "At least 3 test poses", "Skin assigned correctly", "Readable names and layers")
        ])
      ]}
    ],
    quiz: {
      title: "Quiz: rigging",
      questions: [
        { q:"What does the Skin modifier do?", options:["Creates a material", "Binds the mesh to the bones", "Renders the scene", "Sets the camera"], answer:1, explain:"Skin links mesh vertices to bones and their weights." },
        { q:"What is the IK Goal for?", options:["UVs", "As the target the IK chain reaches for", "Saving the file", "Changing the renderer"], answer:1, explain:"The solver calculates angles so the end of the chain reaches the goal." },
        { q:"What does Swivel Angle control?", options:["Light color", "The bend direction of a joint", "The number of frames", "Resolution"], answer:1, explain:"Swivel Angle rotates the plane in which the knee or elbow bends." },
        { q:"What should you do before binding the mesh to a Biped?", options:["Fit the bones to the mesh", "Delete all materials", "Turn off the viewport", "Add 10 cameras"], answer:0, explain:"Fitting the skeleton to the geometry is crucial for deformation." }
      ]
    }
  });
})();
