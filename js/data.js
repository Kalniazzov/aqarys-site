/* ==========================================================================
   SuperNature — Central Portfolio Data Registry
   Populated with all project works from works/, assets/, and қосатын материалдар/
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
      workCompleted: "Created photo composites (Forest Puffin Composite, Pine Forest Puzzle) and 10 Photoshop filter studies, modelled 3D scenes in Blender (Low-Poly Woodland Tree and 3D prop collection), and designed the striped blue visual identity and multi-page CSS layout."
    },
    {
      name: "Dariya",
      initials: "DA",
      github: "@dariya",
      role: "Video Editing & Frontend JavaScript",
      area: "Video Editing & JavaScript",
      workCompleted: "Edited 13 video reels and motion edits (UFC Fight Night, SDU campus stories, Ázil Álemi 2026 promo, aerial mountain shot, and motion studies), built the full-screen HTML5 video player, Canvas 2D raw/edited image inspector, and shared navigation architecture."
    },
    {
      name: "Nesibe",
      initials: "NE",
      github: "@nesibe",
      role: "Audio Editing & Documentation",
      area: "Audio Editing & Documentation",
      workCompleted: "Produced and balanced audio soundscapes and event recordings, implemented the Canvas 2D audio frequency visualizer and track controls, and prepared project documentation."
    },
    {
      name: "Doszhan",
      initials: "DO",
      github: "@doszhan",
      role: "Audio Production, 2D Animation & 3D Graphics",
      area: "Audio Production, Image Compositing, Animation & 3D",
      workCompleted: "Produced 12 original beats, voice mixes, and ambient sound design tracks, co-created photo composites, built 2D animations, and modelled 3D scenes including Sphere & Ground Plane and the Blender 3D asset collection."
    }
  ],

  images: [
    {
      id: "puffin-forest",
      title: "Forest Puffin Composite",
      src: "assets/media/images/puffin-forest.jpg",
      rawSrc: null,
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
      rawSrc: null,
      sourceFile: "works/Puzzle.png",
      aspect: "4 / 3",
      alt: "Wide-angle pine forest photograph divided into geometric puzzle panels with sunlight streaming between tall trunks.",
      concept: "Deconstructing a wide-angle woodland sunlight photograph into a tactile modular puzzle grid composition.",
      tools: "Adobe Photoshop: grid slicing, bevelled seam highlights, exposure recovery, and highlight/shadow balancing.",
      workPerformed: "Aligned multi-tile grid boundaries across tall pine trunks, preserved backlit sunflare detail, added subtle edge separation lines, and balanced shadow depth on the forest floor.",
      author: "Doszhan & Aqarys"
    },
    {
      id: "filter-emboss",
      title: "Emboss Relief Study (Рельеф)",
      src: "assets/media/images/filter-emboss.jpg",
      rawSrc: null,
      sourceFile: "қосатын материалдар/фотолар/photo_2026-12-13_13-11-37_6294.jpg",
      aspect: "1 / 1",
      alt: "Mountain and coastal shoreline landscape rendered with a directional Emboss relief filter.",
      concept: "Transforming a scenic mountain landscape into a tactile, sculpted bas-relief surface by emphasizing directional edge luminance.",
      tools: "Adobe Photoshop: Stylize → Emboss filter, angle & height tuning, contrast framing.",
      workPerformed: "Applied directional emboss convolution across mountain ridges and shoreline ripples, tuned pixel height for crisp surface depth, and framed the result with typography.",
      author: "Aqarys"
    },
    {
      id: "filter-wet-paper",
      title: "Wet Paper Sunset (Мокрая бумага)",
      src: "assets/media/images/filter-wet-paper.jpg",
      rawSrc: null,
      sourceFile: "қосатын материалдар/фотолар/photo_2026-12-13_13-11-37_6295.jpg",
      aspect: "1 / 1",
      alt: "Vibrant sunset over mountain silhouettes and lake reflection processed with a Wet Paper texture filter.",
      concept: "Giving a high-contrast dusk lake reflection the organic bleed and fibrous paper texture of wet watercolor media.",
      tools: "Adobe Photoshop: Sketch → Water Paper filter, fiber length & brightness balancing.",
      workPerformed: "Blended sunset magenta and gold tones through vertical paper-grain diffusion while preserving dark silhouette reflections on the water.",
      author: "Aqarys"
    },
    {
      id: "filter-gaussian-blur",
      title: "Gaussian Blur Depth Study (Размытие по Гауссу)",
      src: "assets/media/images/filter-gaussian-blur.jpg",
      rawSrc: null,
      sourceFile: "қосатын материалдар/фотолар/photo_2026-12-13_13-11-37_6296.jpg",
      aspect: "1 / 1",
      alt: "Alpine river valley softened into smooth color gradients with a strong Gaussian Blur filter.",
      concept: "Abstracting a sharp valley photograph into pure atmospheric color fields using Gaussian distribution smoothing.",
      tools: "Adobe Photoshop: Blur → Gaussian Blur, radius calibration, feathered frame edges.",
      workPerformed: "Applied a wide-radius Gaussian kernel to dissolve fine foliage and rock detail into soft teal, emerald, and cobalt color zones.",
      author: "Aqarys"
    },
    {
      id: "filter-wave",
      title: "Wave Distortion Landscape (Волны)",
      src: "assets/media/images/filter-wave.jpg",
      rawSrc: null,
      sourceFile: "қосатын материалдар/фотолар/photo_2026-12-13_13-11-37_6297.jpg",
      aspect: "1 / 1",
      alt: "Sunny green meadow and mountain backdrop distorted into rhythmic square wave strips.",
      concept: "Breaking a realistic landscape into kinetic rhythmic strips using periodic square-wave spatial displacement.",
      tools: "Adobe Photoshop: Distort → Wave (Square generator), amplitude & wavelength control.",
      workPerformed: "Configured vertical square-wave displacement across the frame so sky, peaks, and grass form interlocking stepped columns.",
      author: "Aqarys"
    },
    {
      id: "filter-negative",
      title: "Negative Inversion Trees (Негатив)",
      src: "assets/media/images/filter-negative.jpg",
      rawSrc: null,
      sourceFile: "қосатын материалдар/фотолар/photo_2026-12-13_13-11-37_6298.jpg",
      aspect: "1 / 1",
      alt: "Silhouetted trees against a bright sky inverted into luminous white branches on a dark field.",
      concept: "Exploring tonal inversion to turn dark organic tree canopies into glowing X-ray-like silhouettes.",
      tools: "Adobe Photoshop: Adjustments → Invert (RGB channel inversion), tonal framing.",
      workPerformed: "Inverted all 256 RGB luminance levels, shifting warm daylight foliage into cool violet-blue ground tones and bright white branches against a black sky.",
      author: "Aqarys"
    },
    {
      id: "filter-watercolor",
      title: "Watercolor Butterfly (Акварель)",
      src: "assets/media/images/filter-watercolor.jpg",
      rawSrc: null,
      sourceFile: "қосатын материалдар/фотолар/photo_2026-12-13_13-11-37_6299.jpg",
      aspect: "1 / 1",
      alt: "Monarch-style butterfly on yellow-red flowers stylized with a painterly Watercolor effect.",
      concept: "Translating macro wildlife photography into a hand-painted botanical illustration.",
      tools: "Adobe Photoshop: Artistic → Watercolor filter, brush detail & shadow intensity tuning.",
      workPerformed: "Simplified petal and wing textures into rich pigment clusters with darkened paint edges and soft green background washes.",
      author: "Aqarys"
    },
    {
      id: "filter-radial-blur",
      title: "Radial Zoom Motion (Радиальное размытие)",
      src: "assets/media/images/filter-radial-blur.jpg",
      rawSrc: null,
      sourceFile: "қосатын материалдар/фотолар/photo_2026-12-13_13-11-37_6300.jpg",
      aspect: "1 / 1",
      alt: "Autumn mountains and lake streaked dynamically outward with Radial Zoom Blur.",
      concept: "Simulating high-speed camera zoom streaks across a calm mountain reflection.",
      tools: "Adobe Photoshop: Blur → Radial Blur (Zoom method), amount & quality optimization.",
      workPerformed: "Centered the zoom blur axis to pull golden autumn slopes and blue water reflections into diagonal kinetic light trails.",
      author: "Aqarys"
    },
    {
      id: "filter-mosaic",
      title: "Pixel Mosaic Sunset (Мозаика)",
      src: "assets/media/images/filter-mosaic.jpg",
      rawSrc: null,
      sourceFile: "қосатын материалдар/фотолар/photo_2026-12-13_13-11-37_6301.jpg",
      aspect: "1 / 1",
      alt: "Sunset field and tree silhouette quantized into uniform square Mosaic pixel tiles.",
      concept: "Reducing a richly detailed twilight field into a retro pixel-grid color matrix.",
      tools: "Adobe Photoshop: Pixelate → Mosaic, cell-size quantization.",
      workPerformed: "Averaged pixel regions into crisp square cells, preserving the glowing amber horizon, silhouetted tree, and purple wildflowers as a clean color mosaic.",
      author: "Aqarys"
    },
    {
      id: "filter-posterize",
      title: "Posterized Autumn Lake (Постеризация)",
      src: "assets/media/images/filter-posterize.jpg",
      rawSrc: null,
      sourceFile: "қосатын материалдар/фотолар/photo_2026-12-13_13-11-37_6302.jpg",
      aspect: "1 / 1",
      alt: "Autumn maple trees framing a mountain lake quantized into vivid graphic Posterize color bands.",
      concept: "Converting continuous photographic gradients into bold screen-print tonal bands.",
      tools: "Adobe Photoshop: Adjustments → Posterize, tonal level reduction.",
      workPerformed: "Compressed continuous color depth into discrete flat regions, making crimson foliage and mirrored cobalt peaks pop like a vintage travel poster.",
      author: "Aqarys"
    },
    {
      id: "filter-solarize",
      title: "Solarized Alpine Mirror (Соляризация)",
      src: "assets/media/images/filter-solarize.jpg",
      rawSrc: null,
      sourceFile: "қосатын материалдар/фотолар/photo_2026-12-13_13-11-37_6303.jpg",
      aspect: "1 / 1",
      alt: "Mountain lake reflection rendered with surreal darkroom Solarize tone reversals.",
      concept: "Recreating the classic Sabattier darkroom effect where highlights partially invert into neon-metallic hues.",
      tools: "Adobe Photoshop: Stylize → Solarize filter, tonal threshold blending.",
      workPerformed: "Blended positive shadow values with inverted bright mountain peaks and sky reflections, creating electric cyan, amber, and magenta edge contours.",
      author: "Aqarys"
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
      id: "sdu-life-campus-intro",
      title: "SDU Life — Social Affairs Feature",
      src: "assets/media/videos/sdu-life-campus-intro.mp4",
      poster: "assets/media/videos/sdu-life-campus-intro-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_0948.MOV",
      durationLabel: "1:16",
      concept: "Campus story introducing SDU Life Social Affairs activities and student interviews in front of the main university building.",
      tools: "Premiere Pro & CapCut: multi-shot sequencing, branded SDU Life motion watermark, colour balance, dialogue levelling.",
      workPerformed: "Cut outdoor campus dialogue and walk-up shots into a cohesive 76-second feature, overlaid animated club branding, and normalized speech audio.",
      author: "Dariya"
    },
    {
      id: "sdu-campus-walk-reel",
      title: "SDU University Campus Walk & Study Reel",
      src: "assets/media/videos/sdu-campus-walk-reel.mp4",
      poster: "assets/media/videos/sdu-campus-walk-reel-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_8124.MOV",
      durationLabel: "1:17",
      concept: "Day-in-the-life campus reel highlighting student academic life and university architecture.",
      tools: "Premiere Pro: rhythm-matched cuts, natural daylight colour grading, and H.264 web encoding.",
      workPerformed: "Assembled outdoor courtyard shots and close-up study moments into a smooth 77-second reel with balanced ambient and voiceover levels.",
      author: "Dariya"
    },
    {
      id: "maqtanu-interview",
      title: "Student Interview — Мақтанғаным емес",
      src: "assets/media/videos/maqtanu-interview.mp4",
      poster: "assets/media/videos/maqtanu-interview-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_2595.MOV",
      durationLabel: "0:33",
      concept: "Dynamic sit-down student interview accented with bold bilingual kinetic title overlays.",
      tools: "Premiere Pro & After Effects: kinetic typography, clean indoor colour correction, vocal clarity EQ.",
      workPerformed: "Synced animated two-tone headline text to key speech beats, balanced indoor glass-atrium lighting, and tightened pauses for engaging pacing.",
      author: "Dariya"
    },
    {
      id: "azil-alemi-2026",
      title: "ÁZIL ÁLEMI 2026 — Comedy Show Promo",
      src: "assets/media/videos/azil-alemi-2026.mp4",
      poster: "assets/media/videos/azil-alemi-2026-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_1967.MOV",
      durationLabel: "0:22",
      concept: "High-energy auditorium promo teaser introducing the ÁZIL ÁLEMI 2026 comedy cast.",
      tools: "After Effects & Premiere Pro: 3D-style title backdrop, speed-ramped group reveal, music sync.",
      workPerformed: "Composited bold red title graphics into the lecture hall depth plane, timed ensemble poses to beat drops, and graded warm/cool auditorium tones.",
      author: "Dariya"
    },
    {
      id: "sdu-mountain-aerial",
      title: "SDU Campus & Alatau Mountains Aerial",
      src: "assets/media/videos/sdu-mountain-aerial.mp4",
      poster: "assets/media/videos/sdu-mountain-aerial-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_2859.MP4",
      durationLabel: "0:23",
      concept: "Scenic aerial showcase of SDU campus framed against snow-capped Alatau mountain peaks.",
      tools: "Premiere Pro & After Effects: animated 'Rotate Your Phone' HUD overlay, stabilization, atmospheric contrast.",
      workPerformed: "Added a glowing green orientation prompt overlay, stabilized high-altitude panning footage, and graded crisp winter mountain highlights.",
      author: "Dariya"
    },
    {
      id: "sdu-night-quiz",
      title: "SDU Night Campus — Street Quiz",
      src: "assets/media/videos/sdu-night-quiz.mp4",
      poster: "assets/media/videos/sdu-night-quiz-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_1808.MOV",
      durationLabel: "0:20",
      concept: "Playful late-evening campus vox-pop quiz outside the illuminated university glass entrance.",
      tools: "Premiere Pro: low-light exposure recovery, reaction caption bar, fast reaction cuts.",
      workPerformed: "Lifted night shadows while preserving warm tungsten skin tones, timed translucent caption bars to comedic beats, and cleaned outdoor wind noise.",
      author: "Dariya"
    },
    {
      id: "sdu-dance-reel",
      title: "SDU Campus Trio Dance Reel",
      src: "assets/media/videos/sdu-dance-reel.mp4",
      poster: "assets/media/videos/sdu-dance-reel-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_2788.MOV",
      durationLabel: "0:15",
      concept: "Synchronized short-form choreography reel filmed in front of the SDU entrance.",
      tools: "Premiere Pro: beat-locked cuts, filmic muted contrast LUT, audio sync.",
      workPerformed: "Aligned choreography hits precisely to the music track, applied a soft matte film look, and trimmed transitions for seamless looping.",
      author: "Dariya"
    },
    {
      id: "motion-polaroid-heart",
      title: "Crocheted Heart — Polaroid Tilt Edit",
      src: "assets/media/videos/motion-polaroid-heart.mp4",
      poster: "assets/media/videos/motion-polaroid-heart-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_3440.MOV",
      durationLabel: "0:09",
      concept: "Tactile Polaroid-framed motion study playing with sunlight shadows and gentle rotation.",
      tools: "After Effects: 2.5D card framing, border drop shadow, smooth rotational easing.",
      workPerformed: "Mounted warm sunlit still photography inside an animated white Polaroid frame over a deep black backdrop with soft kinetic tilt.",
      author: "Dariya"
    },
    {
      id: "motion-crop-blur",
      title: "Dynamic Crop & Blur Transition Study",
      src: "assets/media/videos/motion-crop-blur.mp4",
      poster: "assets/media/videos/motion-crop-blur-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_3437.MOV",
      durationLabel: "0:08",
      concept: "UI-inspired crop-box motion graphic revealing sharp foreground focus against a blurred frame.",
      tools: "After Effects: animated dashed marquee mask, cursor keyframing, selective Gaussian blur.",
      workPerformed: "Animated a cursor dragging a dashed selection box to dynamically reveal crisp subject detail inside a softened background.",
      author: "Dariya"
    },
    {
      id: "motion-heart-giftbox",
      title: "Red Heart Gift Box Motion Cut",
      src: "assets/media/videos/motion-heart-giftbox.mp4",
      poster: "assets/media/videos/motion-heart-giftbox-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_3441.MOV",
      durationLabel: "0:06",
      concept: "Crisp studio white-backdrop rhythmic cut highlighting motion blur and colour pop.",
      tools: "Premiere Pro & After Effects: rhythmic match cuts, white-balance uniformity, speed ramping.",
      workPerformed: "Synchronized quick hand gestures and bright crimson prop movements on a clean high-key studio backdrop.",
      author: "Dariya"
    },
    {
      id: "motion-heart-glasses",
      title: "Heart Sunglasses Cutout Transition",
      src: "assets/media/videos/motion-heart-glasses.mp4",
      poster: "assets/media/videos/motion-heart-glasses-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_3438.MOV",
      durationLabel: "0:05",
      concept: "Playful split-frame slide transition on a pastel pink studio portrait.",
      tools: "After Effects: split-layer slide masking, directional motion blur, easy-ease curves.",
      workPerformed: "Built a rapid vertical wipe transition separating foreground and portrait layers with smooth motion blur.",
      author: "Dariya"
    },
    {
      id: "motion-kitten-grid",
      title: "Kitten Meadow Grid Motion Study",
      src: "assets/media/videos/motion-kitten-grid.mp4",
      poster: "assets/media/videos/motion-kitten-grid-poster.jpg",
      sourceFile: "қосатын материалдар/дария/IMG_3439.MOV",
      durationLabel: "0:05",
      concept: "Rule-of-thirds grid overlay and dynamic zoom study on natural meadow footage.",
      tools: "After Effects: animated composition grid lines, scale keyframes, vibrant green grading.",
      workPerformed: "Layered subtle geometric grid lines over playful kitten footage while animating smooth framing transitions.",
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
    },
    {
      id: "ambient-sounddesign",
      title: "Ambient Sound Design",
      src: "assets/media/audio/ambient-sounddesign.mp3",
      sourceNote: "қосатын материалдар/досжан/ambient sounddesign.mp3",
      duration: "0:34",
      author: "Doszhan",
      concept: "Atmospheric cinematic pad and environmental texture designed for moody scene transitions.",
      tools: "DAW Sound Design: layered reverb pads, stereo widening, slow filter sweeps.",
      workPerformed: "Layered evolving atmospheric textures, sculpted mid-range resonance, and automated stereo reverb tails for smooth spatial depth."
    },
    {
      id: "original-beat",
      title: "Original Beat",
      src: "assets/media/audio/original-beat.mp3",
      sourceNote: "қосатын материалдар/досжан/original beat.mp3",
      duration: "0:27",
      author: "Doszhan",
      concept: "Original instrumental beat built from punchy drum programming and melodic synth chords.",
      tools: "DAW Production: drum sequencer, sub-bass layering, bus compression, mastering limiter.",
      workPerformed: "Programmed crisp kick-snare groove, layered melodic chord progressions, sidechained low-end bass, and balanced stereo headroom."
    },
    {
      id: "voice-with-effects",
      title: "Voice with Effects",
      src: "assets/media/audio/voice-with-effects.mp3",
      sourceNote: "қосатын материалдар/досжан/voice with effects.mp3",
      duration: "0:16",
      author: "Doszhan",
      concept: "Creative vocal processing showcase transforming dry speech with spatial delay, modulation, and pitch effects.",
      tools: "Vocal FX Chain: pitch modulation, stereo ping-pong delay, plate reverb, de-essing.",
      workPerformed: "Cleaned dry vocal take, chained creative modulation and timed echo throws, and balanced wet/dry mix for clear articulation."
    },
    {
      id: "nesibe-mixed-voice",
      title: "Nesibe Mixed Voice",
      src: "assets/media/audio/nesibe-mixed-voice.mp3",
      sourceNote: "қосатын материалдар/досжан/Нессибе миксед войс.mp3",
      duration: "0:09",
      author: "Doszhan & Nesibe",
      concept: "Studio-mixed vocal recording with warm broadcast presence and controlled dynamics.",
      tools: "Vocal Mixing: high-pass cleanup, subtractive EQ, 4:1 vocal compression, subtle room ambience.",
      workPerformed: "Removed low-end rumble, tamed sibilance, applied smooth compression for consistent vocal level, and added natural studio air."
    },
    {
      id: "ars-radio-voice",
      title: "Ars Radio Voice",
      src: "assets/media/audio/ars-radio-voice.mp3",
      sourceNote: "қосатын материалдар/досжан/арс радио войс.mp3",
      duration: "0:11",
      author: "Doszhan",
      concept: "Vintage radio-style vocal effect with mid-band focus and subtle analog saturation.",
      tools: "Audio EQ & Saturation: narrow band-pass filter (400 Hz–3.2 kHz), tube drive, broadcast limiting.",
      workPerformed: "Shaped speech through a classic radio band-pass curve, added light harmonic warmth, and normalized output to broadcast loudness."
    },
    {
      id: "dori-cleaned-voice",
      title: "Dori Cleaned Voice",
      src: "assets/media/audio/dori-cleaned-voice.mp3",
      sourceNote: "қосатын материалдар/досжан/дори клинед войс.mp3",
      duration: "0:07",
      author: "Doszhan & Dariya",
      concept: "Dialogue restoration sample demonstrating background noise removal and crisp speech clarity.",
      tools: "Noise Reduction: spectral noise profiling, gate cleanup, presence EQ boost.",
      workPerformed: "Sampled ambient room hiss, attenuated background noise floor, and boosted 3 kHz vocal clarity without introducing metallic artifacts."
    },
    {
      id: "lowkey-beat",
      title: "Lowkey Beat",
      src: "assets/media/audio/lowkey-beat.mp3",
      sourceNote: "қосатын материалдар/досжан/лоуки бит.mp3",
      duration: "0:21",
      author: "Doszhan",
      concept: "Laid-back low-key instrumental beat with warm muted keys and relaxed drum pocket.",
      tools: "Beat Making: drum swing quantization, low-pass filtering, warm saturation.",
      workPerformed: "Arranged dusty percussion groove, rolled off harsh highs on melodic pads, and glued the drum bus with gentle compression."
    },
    {
      id: "melody-lowkey",
      title: "Melody Lowkey",
      src: "assets/media/audio/melody-lowkey.mp3",
      sourceNote: "қосатын материалдар/досжан/мелоди лоуки.mp3",
      duration: "0:21",
      author: "Doszhan",
      concept: "Melodic low-key motif built around mellow chord voicings and atmospheric bell accents.",
      tools: "Synth & Arrangement: Rhodes-style keys, stereo chorus, ambient reverb.",
      workPerformed: "Composed a gentle minor-key chord loop, added subtle stereo detune and shimmer, and balanced dynamic range."
    },
    {
      id: "melody-lowkey-2",
      title: "Melody Lowkey v2",
      src: "assets/media/audio/melody-lowkey-2.mp3",
      sourceNote: "қосатын материалдар/досжан/мелоди лоуки 2.mp3",
      duration: "0:21",
      author: "Doszhan",
      concept: "Alternate harmonic variation of the low-key melody featuring deeper bass support and counter-notes.",
      tools: "Arrangement & Mixing: counter-melody layering, EQ carving, stereo panning.",
      workPerformed: "Added a soft upper counter-melody, carved space in the lower mids for clarity, and matched loudness to v1."
    },
    {
      id: "trap-beat",
      title: "Trap Beat",
      src: "assets/media/audio/trap-beat.mp3",
      sourceNote: "қосатын материалдар/досжан/трап бит.mp3",
      duration: "0:27",
      author: "Doszhan",
      concept: "Hard-hitting trap instrumental driven by 808 sub-bass glides and rapid hi-hat rolls.",
      tools: "Trap Production: 808 tuning, 1/32 hi-hat automation, crisp clap layering, soft clipper.",
      workPerformed: "Programmed syncopated hi-hat subdivisions, tuned 808 bass slides to the dark synth lead, and maximized punch with soft clipping."
    },
    {
      id: "trap-beat-2",
      title: "Trap Beat 2",
      src: "assets/media/audio/trap-beat-2.mp3",
      sourceNote: "қосатын материалдар/досжан/трап бит 2.mp3",
      duration: "0:43",
      author: "Doszhan",
      concept: "Extended trap arrangement with dynamic intro build-up, drop switch, and percussive fills.",
      tools: "Beat Arrangement: filter automation, riser transitions, 808 sidechaining.",
      workPerformed: "Structured a 43-second multi-section beat with filtered intro tension, heavy drum drop, and rhythmic snare fills."
    },
    {
      id: "trap-beat-3",
      title: "Trap Beat 3",
      src: "assets/media/audio/trap-beat-3.mp3",
      sourceNote: "қосатын материалдар/досжан/трап бит 3.mp3",
      duration: "0:28",
      author: "Doszhan",
      concept: "Dark melodic trap beat pairing crisp percussion transients with atmospheric bell textures.",
      tools: "Sound Mixing: transient shaping, stereo delay throws, sub-bass mono compatibility.",
      workPerformed: "Kept sub-808 frequencies centered in mono while widening upper synth bells and crisp hi-hat pans."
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
    },
    {
      id: "cozy-house",
      title: "Stylized House",
      glbPath: "assets/models/cozy-house.glb",
      sourceFile: "қосатын материалдар/3/home.blend",
      concept: "Minimalist architectural house model featuring pitched roof, door, and dual front windows.",
      tools: "Blender 5.0: box modelling, roof extrusion, Principled BSDF color materials, glTF/GLB export.",
      workPerformed: "Blocked the main cottage volume, extruded a pitched overhang roof, inset window frames and entryway, and assigned distinct architectural shaders.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "macbook-laptop",
      title: "MacBook Pro Workstation",
      glbPath: "assets/models/macbook-laptop.glb",
      sourceFile: "қосатын материалдар/3/mac.blend",
      concept: "Detailed 63-part 3D laptop model with individually placed keyboard keys, trackpad recess, and slim display bezel.",
      tools: "Blender 5.0: hard-surface modelling, Bevel modifiers, key array layout, metallic Principled BSDF shaders.",
      workPerformed: "Constructed the unibody aluminum chassis, modelled individual chiclet keyboard keys and hinges, and applied metallic body and matte keycap materials.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "christmas-tree",
      title: "Festive Pine Tree & Star",
      glbPath: "assets/models/christmas-tree.glb",
      sourceFile: "қосатын материалдар/3/Без имени.blend",
      concept: "Layered stylized evergreen tree topped with a five-point geometric star.",
      tools: "Blender 5.0: stacked cone primitives, star mesh construction, Principled BSDF shaders.",
      workPerformed: "Stacked three tapered foliage cones over a cylindrical trunk, crowned the apex with a custom star mesh, and assigned rich evergreen and gold materials.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "stylized-mushroom",
      title: "Woodland Mushroom",
      glbPath: "assets/models/stylized-mushroom.glb",
      sourceFile: "қосатын материалдар/3/гриб.blend",
      concept: "Organic 14-part spotted mushroom character prop with curved cap and chunky stem.",
      tools: "Blender 5.0: sphere sculpting, proportional scaling, multi-material spot placement.",
      workPerformed: "Shaped the mushroom cap and stem from subdivided spheres, arranged raised surface spots across the cap, and shaded with matte organic materials.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "astronaut",
      title: "Low-Poly Astronaut",
      glbPath: "assets/models/astronaut.glb",
      sourceFile: "қосатын материалдар/3/космонавт .blend",
      concept: "Stylized 18-part space explorer figure complete with helmet visor, chest life-support panel, and antenna.",
      tools: "Blender 5.0: character blocking, Bevel modifiers, multi-part assembly, glossy visor shader.",
      workPerformed: "Modelled modular limbs, boots, gloves, backpack antenna, and reflective visor helmet, uniting all 18 components with contrasting suit materials.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "bedroom-bed",
      title: "Modern Bedroom Bed",
      glbPath: "assets/models/bedroom-bed.glb",
      sourceFile: "қосатын материалдар/3/кровать .blend",
      concept: "Cozy interior furniture model with wooden bedframe, headboard, mattress, blanket fold, and dual pillows.",
      tools: "Blender 5.0: furniture proportioning, Bevel smoothing, fabric & wood Principled BSDF materials.",
      workPerformed: "Built the four-leg timber base and headboard, layered mattress, draped blanket, and twin pillows with soft matte fabric shading.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "coffee-mug",
      title: "Ceramic Coffee Mug",
      glbPath: "assets/models/coffee-mug.glb",
      sourceFile: "қосатын материалдар/3/кружка.blend",
      concept: "Clean studio drinkware model pairing a hollow ceramic cup, curved handle, and coffee surface.",
      tools: "Blender 5.0: cylinder hollowing, torus handle shaping, glossy ceramic Principled BSDF.",
      workPerformed: "Created the tapered mug wall, bridged a smooth curved handle, added an interior coffee plane, and calibrated ceramic glaze roughness.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "desk-lamp",
      title: "Studio Desk Lamp",
      glbPath: "assets/models/desk-lamp.glb",
      sourceFile: "қосатын материалдар/3/лампа .blend",
      concept: "Minimalist desk lamp combining weighted circular base, angled neck, conical shade, and glowing bulb.",
      tools: "Blender 5.0: cone & cylinder lathe modelling, emissive bulb shader, metallic finish.",
      workPerformed: "Assembled the base, stem, tilted conical lampshade, and spherical bulb with contrasting metallic and warm-diffuser shaders.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "stylized-car",
      title: "Compact Stylized Car",
      glbPath: "assets/models/stylized-car.glb",
      sourceFile: "қосатын материалдар/3/машина.blend",
      concept: "23-part stylized hatchback vehicle with sculpted hood, trunk, windows, bumpers, and four wheels.",
      tools: "Blender 5.0: hard-surface vehicle blocking, Bevel modifiers, automotive paint & tire materials.",
      workPerformed: "Blocked body shell, hood, trunk, front/rear bumpers, side windows, taillights, and four wheel-and-rim assemblies.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "space-rocket",
      title: "Retro Space Rocket",
      glbPath: "assets/models/space-rocket.glb",
      sourceFile: "қосатын материалдар/3/ракета.blend",
      concept: "Classic sleek spacecraft featuring pointed nose cone, cylindrical fuselage, porthole window, and stabilizer fins.",
      tools: "Blender 5.0: cone & cylinder primitive shaping, fin symmetry, metallic hull shaders.",
      workPerformed: "Combined nose cone, main hull, thruster nozzle, porthole sphere, and angled stabilizer fins with high-contrast aerospace colors.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "skateboard",
      title: "Street Skateboard",
      glbPath: "assets/models/skateboard.glb",
      sourceFile: "қосатын материалдар/3/скейт .blend",
      concept: "15-part street skateboard with curved deck, grip tape top layer, metal trucks, axles, and four urethane wheels.",
      tools: "Blender 5.0: curved deck shaping, Bevel & Weighted Normal modifiers, multi-material rigging.",
      workPerformed: "Shaped kicktail deck and grip-tape surface, mounted dual metal trucks and axles, and fitted four detailed wheel-and-hub assemblies.",
      author: "Aqarys & Doszhan"
    },
    {
      id: "snowman",
      title: "Winter Snowman",
      glbPath: "assets/models/snowman.glb",
      sourceFile: "қосатын материалдар/3/снеговиик.blend",
      concept: "Cheerful 25-part winter character featuring stacked snowballs, top hat with red band, carrot nose, and buttons.",
      tools: "Blender 5.0: sphere stacking, Bevel modifiers, multi-color Principled BSDF shaders.",
      workPerformed: "Stacked three snow spheres, modelled a brimmed top hat with red ribbon, sculpted carrot nose, eyes, and coat buttons.",
      author: "Aqarys & Doszhan"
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
