/* ==========================================================================
   SuperNature — Central Portfolio Data Registry
   Populated with real project works from works/ and assets/
   ========================================================================== */

window.PORTFOLIO_DATA = {
  teamName: "SuperNature",
  course: "MMS102 Final Project",

  teamMembers: [
    {
      name: "Aqarys",
      initials: "AQ",
      github: "@aqarys",
      role: "Image Editing, 3D Graphics & Website Design",
      area: "Image Editing, 3D Modelling & UI Design",
      workCompleted: "Created photo composites (Forest Puffin Composite, Pine Forest Puzzle), modelled the Low-Poly Woodland Tree 3D scene, and designed the striped blue visual identity and multi-page CSS layout."
    },
    {
      name: "Dariya",
      initials: "DA",
      github: "@dariya",
      role: "Video Editing & Frontend JavaScript",
      area: "Video Editing & JavaScript",
      workCompleted: "Edited live event video footage, built custom HTML5 video player controls, Canvas 2D image inspector, and shared navigation architecture."
    },
    {
      name: "Nesibe",
      initials: "NE",
      github: "@nesibe",
      role: "Audio Editing & Documentation",
      area: "Audio Editing & Documentation",
      workCompleted: "Produced and balanced 4 audio tracks, implemented the Canvas 2D audio frequency visualizer and track controls, and prepared project documentation."
    },
    {
      name: "Doszhan",
      initials: "DO",
      github: "@doszhan",
      role: "Image Editing, 2D Animation & 3D Graphics",
      area: "Image Compositing, Animation & 3D",
      workCompleted: "Contributed to Forest Puffin Composite and Pine Forest Puzzle image edits, created the Soccer Ball Motion composition, 2D animations, and the Sphere & Ground Plane 3D scene."
    }
  ],

  images: [
    {
      id: "puffin-forest",
      title: "Forest Puffin Composite",
      src: "assets/media/images/puffin-forest.jpg",
      sourceFile: "works/AkarysSecondTask.png",
      aspect: "4 / 3",
      alt: "Photorealistic composite of an Atlantic puffin perched on a mossy tree branch in a sunlit green woodland.",
      concept: "Blending a coastal seabird naturally into a dense woodland environment while keeping realistic depth and lighting.",
      tools: "Adobe Photoshop: layer masking, colour balance, curves adjustment, and shadow painting.",
      workPerformed: "Isolated the puffin from its original backdrop with refined edge masking, positioned it on the foreground mossy branch, matched green-ambient colour cast, and painted contact shadows.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "forest-puzzle",
      title: "Pine Forest Puzzle",
      src: "assets/media/images/forest-puzzle.jpg",
      sourceFile: "works/Puzzle.png",
      aspect: "4 / 3",
      alt: "Wide-angle pine forest photograph divided into geometric puzzle panels with sunlight streaming between tall trunks.",
      concept: "Deconstructing a wide-angle woodland sunlight photograph into a tactile modular puzzle grid composition.",
      tools: "Adobe Photoshop: grid slicing, bevelled seam highlights, exposure recovery, and highlight/shadow balancing.",
      workPerformed: "Aligned multi-tile grid boundaries across tall pine trunks, preserved backlit sunflare detail, added subtle edge separation lines, and balanced shadow depth on the forest floor.",
      author: "Doszhan & Aqarys"
    }
  ],

  videos: [
    {
      id: "ufc-weighin",
      title: "UFC Fight Night — Weigh-In Edit",
      src: "assets/media/videos/ufc-weighin-edit.mp4",
      poster: "assets/media/videos/ufc-weighin-poster.jpg",
      sourceFile: "works/IMG_5259.mp4",
      durationLabel: "0:48",
      concept: "Live arena atmosphere cut capturing stage tension, fighter entrance, and crowd reaction at the weigh-in event.",
      tools: "Premiere Pro: pacing cuts, exposure lift, ambient audio levelling, and H.264 web compression.",
      workPerformed: "Sequenced vertical arena footage, smoothed camera motion transitions, balanced live arena speech and crowd peaks, and exported with fast-start streaming flags.",
      author: "Dariya"
    },
    {
      id: "doszhan-composition",
      title: "Soccer Ball Motion Study",
      src: "assets/media/videos/doszhan-composition.mp4",
      poster: "assets/media/videos/doszhan-composition-poster.jpg",
      sourceFile: "works/Композиция 1-Досжан.mp4",
      durationLabel: "0:30",
      concept: "Clean minimalist 2D motion study tracking ball trajectory, bounce spacing, and momentum across a studio canvas.",
      tools: "After Effects: position & rotation keyframes, Easy Ease velocity curves, H.264 export.",
      workPerformed: "Keyframed smooth parabolic bounce arcs and horizontal deceleration across a 30-second sequence, matching ball spin to travel direction.",
      author: "Doszhan"
    },
    {
      id: "basketball-motion",
      title: "Gymnasium Basketball Bounce",
      src: "assets/media/videos/bouncing-ball-animation.mp4",
      poster: "assets/media/videos/bouncing-ball-poster.jpg",
      sourceFile: "works/assignment4.mp4",
      durationLabel: "0:07",
      concept: "Physics-based bounce arc study demonstrating squash, stretch, rotation, and depth-of-field compositing.",
      tools: "After Effects: keyframe easing curves, motion blur, radial shadow tracking, and Gaussian court blur.",
      workPerformed: "Animated parabolic bounce keyframes across the blurred hardwood gymnasium floor, synced ball spin to travel speed, and keyed floor contact shadows.",
      author: "Doszhan"
    },
    {
      id: "wolf-walk",
      title: "Wolf Walk Cycle Sequence",
      src: "assets/media/videos/wolf-walk-animation.mp4",
      poster: "assets/media/videos/wolf-walk-poster.jpg",
      sourceFile: "works/wolf copy_6.mp4",
      durationLabel: "0:09",
      concept: "Stylized character walk-cycle animation layered over a warm sunset meadow landscape.",
      tools: "2D Rigging & After Effects: limb puppet rigging, walk-cycle looping, and sunbeam lighting overlay.",
      workPerformed: "Rigged arm and leg joints for an expressive stride loop, synchronized hip bob and foot placement with the ground plane, and composited volumetric sky rays.",
      author: "Doszhan"
    }
  ],

  audioTracks: [
    {
      id: "arena-atmosphere",
      title: "Arena Weigh-In Atmosphere",
      src: "assets/media/audio/arena-atmosphere.mp3",
      sourceNote: "Extracted & mastered from works/IMG_5259.mp4",
      duration: "0:48",
      author: "Nesibe & Dariya",
      concept: "Live event soundscape capturing crowd energy, stage announcer acoustics, and low-end hall ambience.",
      tools: "Audition & FFmpeg: audio extraction, high-pass rumble cleanup, peak normalization, and fade-in/out.",
      workPerformed: "Extracted the AAC track from the live arena recording, attenuated handling noise below 90 Hz, normalized speech peaks, and mastered to 160 kbps MP3."
    },
    {
      id: "rain-on-glass",
      title: "Rain on Glass",
      src: "assets/media/audio/rain-on-glass.mp3",
      duration: "0:22",
      author: "Nesibe",
      concept: "Calm interior rainfall soundscape built from filtered noise layers and subtle droplet transients.",
      tools: "Spectral filtering: pink noise shaping, band-pass attenuation, droplet transient synthesis, and fades.",
      workPerformed: "Shaped pink noise through a 140–1100 Hz filter curve to emulate muffled window rain, layered soft water-drop impulses, and added smooth entry/exit fades."
    },
    {
      id: "forest-ambience",
      title: "Forest Ambience",
      src: "assets/media/audio/forest-ambience.mp3",
      duration: "0:24",
      author: "Nesibe",
      concept: "Atmospheric woodland pad combining warm harmonic drones with a gentle low-passed breeze.",
      tools: "Multi-track mixing: harmonic sine layering, brown-noise wind filter, LFO swell modulation.",
      workPerformed: "Mixed four tuned harmonic tones with filtered brown noise, applied slow amplitude modulation for breathing wind movement, and balanced stereo headroom."
    },
    {
      id: "beat-sketch",
      title: "Beat Sketch (120 BPM)",
      src: "assets/media/audio/beat-sketch.mp3",
      duration: "0:20",
      author: "Nesibe",
      concept: "Minimal electronic rhythm loop demonstrating kick punch, crisp hi-hat transients, and bass groove.",
      tools: "Envelope synthesis: pitch-swept kick, noise snare, rhythmic ducking bassline, limiter.",
      workPerformed: "Designed a 120 BPM four-on-the-floor kick, layered transient snare and hi-hat hits, sidechained a pulsing sub-bass line, and prevented clipping with soft limiting."
    }
  ],

  models3d: [
    {
      id: "low-poly-tree",
      title: "Low-Poly Woodland Tree",
      glbPath: "assets/models/low-poly-tree.glb",
      sourceFile: "works/Untitled.blend",
      concept: "Stylized low-poly tree diorama built from geometric canopy volumes, tapered trunk, and ground plane.",
      tools: "Blender 5.0: primitive blocking, scaling, Principled BSDF material assignment, glTF/GLB export.",
      workPerformed: "Composed a 9-cube layered foliage crown atop a sculpted multi-ring cylinder trunk and grass plane, assigned varied green and bark Principled BSDF shaders, and exported to binary GLB.",
      author: "Aqarys"
    },
    {
      id: "doszhan-sphere-scene",
      title: "Sphere & Ground Plane",
      glbPath: "assets/models/doszhan-sphere-scene.glb",
      sourceFile: "Untitled-Досжан.blend1",
      concept: "Subdivided 3D sphere positioned in space relative to a scaled studio ground plane with Principled BSDF shading.",
      tools: "Blender 5.0: UV sphere subdivision (2,048 faces), ground plane scaling, studio lighting, glTF/GLB export.",
      workPerformed: "Modelled a high-density sphere mesh paired with a scaled ground plane, configured Principled BSDF surface roughness, and exported the scene to GLB.",
      author: "Doszhan"
    }
  ],

  animations: [
    {
      id: "doszhan-comp-anim",
      title: "Soccer Ball Motion Study",
      src: "assets/media/videos/doszhan-composition.mp4",
      poster: "assets/media/videos/doszhan-composition-poster.jpg",
      sourceFile: "works/Композиция 1-Досжан.mp4",
      concept: "Keyframe motion study of a bouncing and rolling soccer ball across a clean stage.",
      tools: "After Effects: transform keyframes, Easy Ease curves, rotational inertia.",
      workPerformed: "Animated trajectory arcs, rebound decay, and continuous angular rotation over a 30-second sequence.",
      author: "Doszhan"
    },
    {
      id: "wolf-walk-anim",
      title: "Wolf Walk Cycle",
      src: "assets/media/videos/wolf-walk-animation.mp4",
      poster: "assets/media/videos/wolf-walk-poster.jpg",
      sourceFile: "works/wolf copy_6.mp4",
      concept: "Character locomotion study featuring an anthropomorphic wolf walking across a stylized sunlit meadow.",
      tools: "2D Cutout Rigging & After Effects: joint hierarchy, walk-cycle keyframing, light-ray compositing.",
      workPerformed: "Animated continuous arm swing, torso bounce, and overlapping leg strides over a multi-plane painted meadow backdrop.",
      author: "Doszhan"
    },
    {
      id: "basketball-anim",
      title: "Basketball Arc & Gravity",
      src: "assets/media/videos/bouncing-ball-animation.mp4",
      poster: "assets/media/videos/bouncing-ball-poster.jpg",
      sourceFile: "works/assignment4.mp4",
      concept: "Timing and spacing exercise showing momentum loss and rotational inertia on a gym court.",
      tools: "After Effects: graph editor easing, rotation keyframes, dynamic floor shadow scale.",
      workPerformed: "Keyframed parabolic arcs with ease-in/out velocity curves, linked ball rotation to horizontal travel, and animated shadow opacity on impact.",
      author: "Doszhan"
    }
  ]
};
