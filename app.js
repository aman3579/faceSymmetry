// ===== GLOBAL VARIABLES =====
let faceMesh;
let camera;
let videoElement;
let canvasElement;
let canvasCtx;
let lastAnalysisResult = null;
let settings = {
    sensitivity: 5,
    showLandmarks: true,
    soundEnabled: false
};

// ===== LANDMARK INDICES (MediaPipe Face Mesh) =====
const LANDMARKS = {
    // Facial midline points
    MIDLINE: [10, 152, 9, 8, 168, 6, 197, 195, 5],

    // Eyes
    LEFT_EYE: [33, 133, 160, 159, 158, 157, 173],
    RIGHT_EYE: [362, 263, 387, 386, 385, 384, 398],
    LEFT_EYE_CENTER: 468,
    RIGHT_EYE_CENTER: 473,

    // Eyebrows
    LEFT_EYEBROW: [70, 63, 105, 66, 107],
    RIGHT_EYEBROW: [300, 293, 334, 296, 336],

    // Nose
    NOSE_TIP: 4,
    NOSE_LEFT: 2,
    NOSE_RIGHT: 98,
    NOSE_BOTTOM: [19, 94],

    // Mouth
    MOUTH_LEFT: 61,
    MOUTH_RIGHT: 291,
    UPPER_LIP: [13, 312, 311, 310, 415],
    LOWER_LIP: [14, 317, 316, 315, 405],

    // Jaw
    JAW_LEFT: 234,
    JAW_RIGHT: 454,
    CHIN: 152,

    // Cheeks
    LEFT_CHEEK: 205,
    RIGHT_CHEEK: 425
};

// ===== EXERCISE DATABASE =====
// Comprehensive collection of 35 professional facial exercises
// Based on research from facial yoga experts, dental professionals, and massage therapists
const EXERCISES = [
    // ========== EYE SYMMETRY MODULE (Exercises 1-7) ==========
    {
        id: 1,
        name: "Eye Lift with Resistance",
        icon: "👁️",
        target: ["eyes"],
        module: "Eye Symmetry",
        description: "Strengthens muscles around the eyes and helps even out eyelids by providing resistance training.",
        steps: [
            "Warm up by gently massaging your temples and the area around your eyes",
            "Place your index fingers directly under your eyebrows and gently push them upwards",
            "While holding your eyebrows up, try to close your eyes, feeling the resistance",
            "Hold this position for 10 seconds",
            "Relax and repeat 10 times for each eye",
            "Focus extra repetitions on the side that appears smaller or droopier"
        ],
        duration: "5-10 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Strengthens orbicularis oculi muscle, reduces drooping eyelids, improves eye symmetry",
        youtubeUrl: "https://www.youtube.com/watch?v=l8WD0rRSHhE"
    },
    {
        id: 2,
        name: "The 'V' Exercise",
        icon: "✌️",
        target: ["eyes"],
        module: "Eye Symmetry",
        description: "Named for the V-shape hand position, this targets the muscles around the eyes for balanced appearance.",
        steps: [
            "Make a 'V' shape with your index and middle fingers",
            "Position them on either side of your eyes (one finger at outer corner, one at eyebrow)",
            "Look up towards the ceiling",
            "Squint your eyes while applying gentle outward pressure with your fingers",
            "Hold for 10 seconds, breathing deeply",
            "Relax and repeat 10 times",
            "If one eye is weaker, do 5 additional repetitions on that side"
        ],
        duration: "5 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Reduces crow's feet, tones eye area, improves symmetry between eyes",
        youtubeUrl: "https://www.youtube.com/watch?v=cK4yNLnSCTA"
    },
    {
        id: 3,
        name: "Eye Widening Exercise",
        icon: "👀",
        target: ["eyes"],
        module: "Eye Symmetry",
        description: "Helps retrain eye muscles for symmetrical movement and makes eyes appear more balanced.",
        steps: [
            "Place your index fingers on your eyebrows",
            "Place your thumbs or palms on your forehead for support",
            "Widen your eyes as much as you can without raising your eyebrows",
            "Ensure both eyes are working equally - watch in a mirror",
            "Hold for 5 seconds, breathe deeply",
            "Relax and blink naturally",
            "Repeat 15 times"
        ],
        duration: "5 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Strengthens levator palpebrae muscle, creates more alert appearance, balances eye size",
        youtubeUrl: "https://www.youtube.com/watch?v=luwPPnJOd4o"
    },
    {
        id: 4,
        name: "Targeted Asymmetry Correction",
        icon: "🎯",
        target: ["eyes"],
        module: "Eye Symmetry",
        description: "Specifically targets the weaker side to balance dominant and non-dominant eyes.",
        steps: [
            "Identify which side of your face is more dominant (usually the side that droops less)",
            "Frame your dominant side by placing forefinger above eyebrow and thumb under eye",
            "This prevents the dominant side from overworking",
            "Lift your less dominant eyebrow individually, holding for 10 seconds",
            "If needed, gently push it up with your other hand's fingers",
            "Repeat for 10-15 rounds",
            "Release tension from temples on dominant side by massaging outward and upward"
        ],
        duration: "10 minutes",
        frequency: "1-2x daily",
        difficulty: "intermediate",
        benefits: "Corrects muscle imbalance, strengthens weaker side, reduces dominance patterns",
        youtubeUrl: "https://www.youtube.com/watch?v=4zccJhELFh4"
    },
    {
        id: 5,
        name: "Eye Massage & Circulation Boost",
        icon: "💆",
        target: ["eyes"],
        module: "Eye Symmetry",
        description: "Improves blood flow around the eyes and reduces puffiness that can cause asymmetry.",
        steps: [
            "Close your eyes and relax",
            "Using your middle fingers, gently massage in small circles around eye sockets",
            "Start from inner corners, move along brow bone",
            "Continue under eyes from outer to inner corner",
            "Apply gentle pressure at acupressure points (inner corner, center of brow, outer corner)",
            "Massage for 2-3 minutes on each eye",
            "Spend extra time on the puffier or more tired-looking side"
        ],
        duration: "10 minutes",
        frequency: "Daily",
        difficulty: "beginner",
        benefits: "Reduces puffiness, improves circulation, relieves eye strain, promotes lymphatic drainage",
        youtubeUrl: "https://www.youtube.com/watch?v=a8ReFx2qO4U"
    },
    {
        id: 6,
        name: "Half Wink Exercise",
        icon: "😉",
        target: ["eyes"],
        module: "Eye Symmetry",
        description: "Targets upper cheek and eye muscles to improve drooping and asymmetry.",
        steps: [
            "Squint one eye almost to a wink (half-closed position)",
            "Use your index finger to gently pull skin above that eye upward",
            "Use your middle finger to gently pull skin below that eye downward",
            "This creates resistance for the eye muscles",
            "Close your eye tightly for 1 second",
            "Release and relax",
            "Repeat 20 times on each eye",
            "Focus on the eye that appears smaller or droops more"
        ],
        duration: "5-7 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Strengthens upper cheeks, lifts eye area, reduces asymmetry, tones muscles",
        youtubeUrl: "https://www.youtube.com/watch?v=l8WD0rRSHhE"
    },
    {
        id: 7,
        name: "Eye Focus Training",
        icon: "🔍",
        target: ["eyes"],
        module: "Eye Symmetry",
        description: "Coordinates eye muscles and improves balanced eye movement.",
        steps: [
            "Hold your index finger about 10 inches from your face",
            "Focus both eyes on your fingertip",
            "Slowly move your finger in different directions (up, down, left, right, circular)",
            "Ensure both eyes track together smoothly",
            "If one eye lags, practice slower movements",
            "Perform for 3-5 minutes",
            "End with palming: rub hands together and cup them over closed eyes for 30 seconds"
        ],
        duration: "5 minutes",
        frequency: "Daily",
        difficulty: "beginner",
        benefits: "Improves eye coordination, strengthens eye muscles, reduces strain",
        youtubeUrl: "https://www.youtube.com/watch?v=NRHEnn3P0OA"
    },

    // ========== EYEBROW SYMMETRY MODULE (Exercises 8-13) ==========
    {
        id: 8,
        name: "Eyebrow Pull Exercise",
        icon: "〰️",
        target: ["eyebrows"],
        module: "Eyebrow Symmetry",
        description: "Lifts and balances the brows while engaging the ring muscles around the eyes.",
        steps: [
            "Place your index fingertips on the outer edge of your eyebrows",
            "Gently pull your eyebrows away from each other (outward)",
            "Ensure an even pull on both sides - use a mirror",
            "Simultaneously, open your eyes wide to engage eye ring muscles",
            "Hold for 20-30 seconds while breathing deeply",
            "Release and relax",
            "Repeat 3 times"
        ],
        duration: "5 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Lifts brows, smooth forehead lines, strengthens frontalis muscle",
        youtubeUrl: "https://www.youtube.com/watch?v=jWiUJgM8kCk"
    },
    {
        id: 9,
        name: "Brow Smooth and Hold",
        icon: "✋",
        target: ["eyebrows"],
        module: "Eyebrow Symmetry",
        description: "Creates tension to pull eyebrows into more symmetrical position.",
        steps: [
            "Bring both index fingers together in the middle of your forehead",
            "Apply gentle pressure",
            "Slowly smooth your fingers outward across your forehead",
            "Stop when your fingers reach the outer corners of your eyebrows",
            "Apply gentle tension to pull the eyebrows slightly outwards",
            "Widen your eyes to engage the muscles",
            "Hold for 20-30 seconds",
            "Repeat 4 times"
        ],
        duration: "5 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Smooths forehead, balances brow position, reduces wrinkles",
        youtubeUrl: "https://www.youtube.com/watch?v=yJx6ZLwj0y4"
    },
    {
        id: 10,
        name: "Brow Lift with Resistance",
        icon: "💪",
        target: ["eyebrows"],
        module: "Eyebrow Symmetry",
        description: "Strengthens forehead muscles and helps balance eyebrow height.",
        steps: [
            "Rest your index fingers just under your eyebrows, tips near your nose",
            "Gently lift your eyebrows upwards with your fingers",
            "Make sure they are level - adjust pressure if needed",
            "Keep your fingers in place to create tension",
            "Try to close your eyes while fingers resist",
            "Hold for about 10 seconds, breathing deeply",
            "Relax and repeat 10-15 times"
        ],
        duration: "5-7 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Strengthens frontalis, lifts sagging brows, improves symmetry",
        youtubeUrl: "https://www.youtube.com/watch?v=qGIMAKLNVnE"
    },
    {
        id: 11,
        name: "Single Brow Strengthening",
        icon: "↕️",
        target: ["eyebrows"],
        module: "Eyebrow Symmetry",
        description: "Targets the weaker eyebrow to create balance.",
        steps: [
            "Identify which eyebrow is lower or less active",
            "Place a finger just above the more active eyebrow and gently push downward",
            "This prevents it from doing extra work",
            "Try to lift only the weaker eyebrow 10-15 times",
            "If you can't isolate it, use your fingers to help lift it",
            "Hold each lift for 5 seconds",
            "Massage both temples afterwards to release tension"
        ],
        duration: "5 minutes",
        frequency: "2x daily",
        difficulty: "intermediate",
        benefits: "Corrects asymmetry, strengthens weaker side, balances facial expressions",
        youtubeUrl: "https://www.youtube.com/watch?v=yJx6ZLwj0y4"
    },
    {
        id: 12,
        name: "Brow Lifter with Palm Resistance",
        icon: "🤚",
        target: ["eyebrows"],
        module: "Eyebrow Symmetry",
        description: "Uses palm resistance to strengthen forehead muscles.",
        steps: [
            "Place your palm gently across your forehead",
            "Apply light downward pressure",
            "Try to lift your eyebrows up and down against the resistance of your hand",
            "Ensure both eyebrows move evenly",
            "Repeat 20 times",
            "Focus on smooth, controlled movements"
        ],
        duration: "3-5 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Strengthens frontalis muscle, smooths forehead lines, improves brow control",
        youtubeUrl: "https://www.youtube.com/watch?v=oIfVd6WEcz0"
    },
    {
        id: 13,
        name: "Forehead Temple Release",
        icon: "🌀",
        target: ["eyebrows"],
        module: "Eyebrow Symmetry",
        description: "Releases tension that can pull eyebrows asymmetrically.",
        steps: [
            "Place the bases of your palms on your temples",
            "Apply gentle pressure",
            "Slowly drag your hands outwards and upwards towards your hairline",
            "This releases tension in the temporalis muscle",
            "Repeat 10 times",
            "Then massage temples in small circles for 1 minute",
            "Pay extra attention to the tenser side"
        ],
        duration: "5 minutes",
        frequency: "Daily",
        difficulty: "beginner",
        benefits: "Relieves tension headaches, releases muscle tightness, promotes brow symmetry",
        youtubeUrl: "https://www.youtube.com/watch?v=MNL_DAUplbs"
    },

    // ========== NOSE SYMMETRY MODULE (Exercises 14-16) ==========
    {
        id: 14,
        name: "Nose Deviation Massage",
        icon: "👃",
        target: ["nose"],
        module: "Nose Symmetry",
        description: "Massages and stimulates muscles around the nose to improve alignment.",
        steps: [
            "Place your index fingers on both sides of your nose bridge",
            "Apply gentle but firm pressure",
            "Massage in small circular motions",
            "Move from the bridge down to the nostrils",
            "Spend 30 seconds on each section",
            "Apply slightly more pressure on the deviated side",
            "Repeat the entire sequence 3 times"
        ],
        duration: "5 minutes",
        frequency: "3x daily",
        difficulty: "beginner",
        benefits: "Improves circulation, releases tension, may help with minor deviation",
        youtubeUrl: "https://www.youtube.com/watch?v=4sK-H8BG-1U"
    },
    {
        id: 15,
        name: "Nostril Flare Exercise",
        icon: "💨",
        target: ["nose"],
        module: "Nose Symmetry",
        description: "Strengthens the muscles around the nostrils for better symmetry.",
        steps: [
            "Sit up straight and relax your face",
            "Flare your nostrils wide as if you're trying to smell something strong",
            "Hold for 5 seconds",
            "Relax completely",
            "Repeat 15 times",
            "Ensure both nostrils flare equally - if one is weaker, add 5 extra reps"
        ],
        duration: "3-5 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Strengthens nasalis muscle, improves breathing, balances nostril size",
        youtubeUrl: "https://www.youtube.com/watch?v=8MBQxBugFic"
    },
    {
        id: 16,
        name: "Nose Lifting Exercise",
        icon: "⬆️",
        target: ["nose"],
        module: "Nose Symmetry",
        description: "Tones muscles that support the nose structure.",
        steps: [
            "Use your index finger to gently push the tip of your nose upward",
            "Resist by trying to push your nose down with your facial muscles",
            "Create tension without moving the nose much",
            "Hold for 10 seconds",
            "Relax and repeat 20 times",
            "This strengthens the procerus and nasalis muscles"
        ],
        duration: "5 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Prevents nose drooping, strengthens nasal muscles, improves definition",
        youtubeUrl: "https://www.youtube.com/watch?v=VU5FpJQM1hQ"
    },

    // ========== MOUTH SYMMETRY MODULE (Exercises 17-23) ==========
    {
        id: 17,
        name: "Mouth Corner Lift",
        icon: "👄",
        target: ["mouth"],
        module: "Mouth Symmetry",
        description: "Balances the corners of the mouth and improves smile symmetry.",
        steps: [
            "Tuck your lips inward (like you're hiding your lips)",
            "Lift the corners of your mouth upwards toward your temples",
            "Ensure both corners lift evenly - use a mirror",
            "Use your fingers to smooth out any lines on the sides",
            "Hold for 20 seconds",
            "Relax and repeat 10 times",
            "Focus on lifting the lower corner more"
        ],
        duration: "5-7 minutes",
        frequency: "3x daily",
        difficulty: "beginner",
        benefits: "Lifts mouth corners, reduces marionette lines, improves smile symmetry",
        youtubeUrl: "https://www.youtube.com/watch?v=VFZteBNIJJM"
    },
    {
        id: 18,
        name: "Smile Stretch Exercise",
        icon: "😃",
        target: ["mouth"],
        module: "Mouth Symmetry",
        description: "Strengthens muscles for a more symmetrical smile.",
        steps: [
            "Sit or stand with straight back and relaxed shoulders",
            "Smile as widely as possible, showing your teeth",
            "Hold for 5 seconds - feel the stretch",
            "Relax your face completely",
            "Now stretch your lips even wider, almost to discomfort",
            "Hold for 5 seconds",
            "Relax and repeat 15 times",
            "Ensure both sides of your smile reach the same height"
        ],
        duration: "5 minutes",
        frequency: "2-3x daily",
        difficulty: "beginner",
        benefits: "Strengthens zygomaticus muscles, creates fuller smile, balances facial expression",
        youtubeUrl: "https://www.youtube.com/watch?v=bSUxnBPgxws"
    },
    {
        id: 19,
        name: "Asymmetric Corner Correction",
        icon: "🎯",
        target: ["mouth"],
        module: "Mouth Symmetry",
        description: "Specifically targets the drooping side of the mouth.",
        steps: [
            "Identify which corner of your mouth is lower",
            "Tilt your head slightly away from that side",
            "Lift and extend your chin upward on the drooping side",
            "Place your hand on your chin for resistance",
            "Try to push your chin down against your hand",
            "Hold for 10 seconds",
            "Repeat 10 times on the weaker side only"
        ],
        duration: "5 minutes",
        frequency: "2x daily",
        difficulty: "intermediate",
        benefits: "Corrects uneven smile, strengthens depressor muscles, improves balance",
        youtubeUrl: "https://www.youtube.com/watch?v=OytVIbxuhvg"
    },
    {
        id: 20,
        name: "Cheek Puffer Exercise",
        icon: "😙",
        target: ["mouth", "cheeks"],
        module: "Mouth Symmetry",
        description: "Tones cheek muscles and helps balance uneven cheeks, lips, and mouth.",
        steps: [
            "Take a deep breath in through your nose",
            "Hold the air in your cheeks, puffing them out",
            "Move the air from one cheek to the other",
            "Transfer the air back and forth for 20 seconds",
            "Release the air slowly",
            "Repeat 10 times"
        ],
        duration: "5 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Tones buccinator muscles, reduces cheek asymmetry, strengthens lips",
        youtubeUrl: "https://www.youtube.com/watch?v=r91NbfMqxEo"
    },
    {
        id: 21,
        name: "Lip Resistance Training",
        icon: "💋",
        target: ["mouth"],
        module: "Mouth Symmetry",
        description: "Strengthens lip muscles for better balance and fullness.",
        steps: [
            "Purse your lips together tightly as if saying 'ooo'",
            "Place your index fingers on the corners of your mouth",
            "Try to smile against the resistance of your fingers",
            "Hold for 10 seconds",
            "Relax and repeat 15 times"
        ],
        duration: "5 minutes",
        frequency: "Daily",
        difficulty: "beginner",
        benefits: "Strengthens orbicularis oris, defines lip line, improves mouth symmetry",
        youtubeUrl: "https://www.youtube.com/watch?v=TfmlY5ux5QQ"
    },
    {
        id: 22,
        name: "Mouth Stretch Exercise",
        icon: "😮",
        target: ["mouth", "jaw"],
        module: "Mouth Symmetry",
        description: "Stretches mouth muscles and improves jaw mobility.",
        steps: [
            "Open your mouth as wide as possible without pain",
            "Hold for 5 seconds",
            "Close mouth completely",
            "Repeat 15 times",
            "Ensure your mouth opens symmetrically - not pulling to one side",
            "If it pulls to one side, consciously guide it to center"
        ],
        duration: "3-5 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Improves jaw mobility, stretches facial muscles, reduces asymmetry",
        youtubeUrl: "https://www.youtube.com/watch?v=EM18snVgV_c"
    },
    {
        id: 23,
        name: "Fish Face Exercise",
        icon: "🐟",
        target: ["mouth", "cheeks"],
        module: "Mouth Symmetry",
        description: "Tones cheeks and mouth area for better definition.",
        steps: [
            "Suck in your cheeks to make a fish face",
            "While holding this position, try to smile",
            "Hold for 10 seconds",
            "Release and relax",
            "Repeat 10 times",
            "For extra intensity, push against your lips with fingers while sucking in cheeks"
        ],
        duration: "5 minutes",
        frequency: "Daily",
        difficulty: "beginner",
        benefits: "Tones cheeks, defines cheekbones, strengthens facial muscles",
        youtubeUrl: "https://www.youtube.com/watch?v=r91NbfMqxEo"
    },

    // ========== JAW ALIGNMENT MODULE (Exercises 24-29) ==========
    {
        id: 24,
        name: "Jaw Opening with Resistance",
        icon: "🦴",
        target: ["jaw"],
        module: "Jaw Alignment",
        description: "Strengthens jaw muscles and improves alignment through resistance training.",
        steps: [
            "Place your thumb at the base of your jaw, just below the chin",
            "Apply gentle upward pressure with your thumb",
            "Try to open your mouth against this resistance",
            "Open slowly and controlled",
            "Move your jaw left and right while partially open",
            "Repeat the opening motion at least 5 times",
            "Do this exercise 5 times daily for best results"
        ],
        duration: "5-10 minutes",
        frequency: "5x daily",
        difficulty: "intermediate",
        benefits: "Strengthens masseter and temporalis muscles, improves TMJ function, balances jaw",
        youtubeUrl: "https://www.youtube.com/watch?v=EM18snVgV_c"
    },
    {
        id: 25,
        name: "Tongue on Roof Technique (Mewing)",
        icon: "👅",
        target: ["jaw", "mouth"],
        module: "Jaw Alignment",
        description: "Proper tongue posture helps improve overall facial symmetry and jaw alignment.",
        steps: [
            "Close your mouth with teeth gently touching",
            "Press your entire tongue flat against the roof of your mouth",
            "The tip should be just behind your front teeth (not touching them)",
            "The entire tongue, including the back, should touch the palate",
            "Hold this position throughout the day as your resting posture",
            "Practice swallowing while keeping tongue up",
            "Consistency is key - this is a postural exercise"
        ],
        duration: "Continuous",
        frequency: "All day",
        difficulty: "intermediate",
        benefits: "Realigns jaw, improves facial structure, enhances breathing, defines jawline",
        youtubeUrl: "https://www.youtube.com/watch?v=TY3bIMRKil8"
    },
    {
        id: 26,
        name: "Jaw Tracking Exercise",
        icon: "📏",
        target: ["jaw"],
        module: "Jaw Alignment",
        description: "Coordinates jaw muscles during opening and closing for smooth, balanced movement.",
        steps: [
            "Place your tongue on the roof of your mouth",
            "Place fingers on jaw muscles (near jaw joint and temples)",
            "Slowly open your mouth while monitoring muscle activation",
            "Ensure muscles on both sides activate together evenly",
            "Your jaw should open in a smooth arc, not jerking or clicking",
            "If it clicks, release and start slower",
            "Practice 10-15 slow, controlled opens and closes"
        ],
        duration: "5 minutes",
        frequency: "2x daily",
        difficulty: "intermediate",
        benefits: "Improves coordination, reduces clicking, balances muscle activation",
        youtubeUrl: "https://www.youtube.com/watch?v=bXU1k1XQH_E"
    },
    {
        id: 27,
        name: "Isometric Jaw Exercise",
        icon: "✊",
        target: ["jaw"],
        module: "Jaw Alignment",
        description: "Uses isometric resistance to relax and balance the jaw bone.",
        steps: [
            "Place a fist under your chin",
            "Apply gentle upward pressure",
            "Try to open your jaw against the resistance of your fist",
            "Don't actually open - just create tension",
            "Hold for 10 seconds, then release",
            "Repeat 10 times",
            "Then do side resistance: Press fist against one side of jaw for 10 seconds",
            "Repeat on opposite side"
        ],
        duration: "10 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Relaxes jaw tension, strengthens muscles evenly, reduces TMJ pain",
        youtubeUrl: "https://www.youtube.com/watch?v=lFQkfG2MvPM"
    },
    {
        id: 28,
        name: "Jaw Circular Motion",
        icon: "🌀",
        target: ["jaw"],
        module: "Jaw Alignment",
        description: "Improves jaw mobility and strengthens the mandibular area.",
        steps: [
            "Relax your jaw and let it hang slightly open",
            "Move your lower jaw in a slow circular motion",
            "Do 5 circles clockwise",
            "Then do 5 circles counterclockwise",
            "Then move jaw side to side 10 times",
            "Move slowly and controlled - no pain",
            "If you feel clicking, reduce the range of motion"
        ],
        duration: "5 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Increases mobility, strengthens muscles, reduces stiffness",
        youtubeUrl: "https://www.youtube.com/watch?v=qJ3m0FO3K5M"
    },
    {
        id: 29,
        name: "Jaw Self-Release Massage",
        icon: "💆",
        target: ["jaw"],
        module: "Jaw Alignment",
        description: "Releases tight muscles that can cause jaw asymmetry.",
        steps: [
            "Locate the masseter muscle (clench teeth and feel the muscle that bulges on your jaw)",
            "Using your thumbs, massage this muscle in circular motions",
            "Apply firm pressure - it may be tender",
            "Massage for 2 minutes on each side",
            "Then massage behind the angle of your jaw toward your throat",
            "Use light pressure and muscle stripping motions",
            "Spend extra time on the tighter side"
        ],
        duration: "10 minutes",
        frequency: "Daily",
        difficulty: "beginner",
        benefits: "Releases tension, reduces pain, improves jaw alignment, promotes relaxation",
        youtubeUrl: "https://www.youtube.com/watch?v=vQVA8V8YqH0"
    },

    // ========== CHEEK SYMMETRY MODULE (Exercises 30-35) ==========
    {
        id: 30,
        name: "Cheek Lift Exercise",
        icon: "😊",
        target: ["cheeks"],
        module: "Cheek Symmetry",
        description: "Tones cheek muscles and balances facial fullness.",
        steps: [
            "Sit upright with relaxed shoulders",
            "Smile without opening your mouth or showing teeth",
            "Use your middle and index fingers to lift each cheek upward",
            "Push your cheeks up towards your eyes",
            "Hold for 10 seconds",
            "Release and repeat 10 times per side",
            "Focus extra effort on the flatter or droopier cheek"
        ],
        duration: "5-7 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Lifts sagging cheeks, tones muscles, creates fuller appearance, balances contours",
        youtubeUrl: "https://www.youtube.com/watch?v=5pWFYFD7gD0"
    },
    {
        id: 31,
        name: "Cheek Resistance Toner",
        icon: "💪",
        target: ["cheeks"],
        module: "Cheek Symmetry",
        description: "Uses resistance to strengthen and tone cheek muscles.",
        steps: [
            "Place the three middle fingers of each hand on your upper cheek muscles",
            "Apply gentle pressure downwards",
            "While pressing down, raise your lips into a smile",
            "Smile as hard as you can to create maximum resistance",
            "Hold for 10 seconds",
            "Release and relax",
            "Repeat 15 times",
            "Keep your head still throughout"
        ],
        duration: "5 minutes",
        frequency: "2x daily",
        difficulty: "beginner",
        benefits: "Strengthens zygomaticus muscles, lifts cheeks, reduces sagging",
        youtubeUrl: "https://www.youtube.com/watch?v=FnbRvq57bT0"
    },
    {
        id: 32,
        name: "Cheekbone Sculpting Massage",
        icon: "✨",
        target: ["cheeks"],
        module: "Cheek Symmetry",
        description: "Massage technique to improve cheekbone definition and balance.",
        steps: [
            "With your mouth slightly open, locate the muscle between cheekbones and jaw",
            "Use the flat part of your fist to move this muscle in a left-right motion",
            "Roll the skin slightly upward for a lifting effect",
            "Repeat 10-15 times",
            "Then use three fingers to massage along cheekbones",
            "Move from beside your nose toward your ears",
            "Apply firm upward pressure",
            "Repeat 3 times on each side"
        ],
        duration: "7-10 minutes",
        frequency: "Daily",
        difficulty: "beginner",
        benefits: "Defines cheekbones, lifts midface, improves circulation, reduces puffiness",
        youtubeUrl: "https://www.youtube.com/watch?v=G77sU4fLc2o"
    },
    {
        id: 33,
        name: "Balancing Jawline-Cheek Pull",
        icon: "🎯",
        target: ["cheeks", "jaw"],
        module: "Cheek Symmetry",
        description: "Targets the connection between jaw and cheek for better facial balance.",
        steps: [
            "Place three fingers at the end of your jawbone (near ear)",
            "Use circular motions to massage the muscle upward",
            "Pull the muscle up toward your cheekbone",
            "Do 10-15 repetitions, applying pressure when pulling up",
            "This creates a lifting effect",
            "Repeat on the other side",
            "Spend extra time (5 more reps) on the side that's droopier"
        ],
        duration: "5-7 minutes",
        frequency: "2x daily",
        difficulty: "intermediate",
        benefits: "Lifts jowls, defines jawline, tones cheeks, creates symmetry",
        youtubeUrl: "https://www.youtube.com/watch?v=mkmr_r-Ygw0"
    },
    {
        id: 34,
        name: "Cheek Tapping Technique",
        icon: "👆",
        target: ["cheeks"],
        module: "Cheek Symmetry",
        description: "Boosts circulation and tones facial muscles through gentle tapping.",
        steps: [
            "Using your fingertips, gently tap all over your cheeks",
            "Use a rapid but light tapping motion",
            "Start from the nostrils and tap outward toward ears",
            "Then tap from chin up to cheekbones",
            "Continue tapping for 2-3 minutes",
            "This boosts circulation and awakens facial muscles",
            "Spend a bit more time on the flatter cheek"
        ],
        duration: "5 minutes",
        frequency: "Daily",
        difficulty: "beginner",
        benefits: "Improves circulation, tones skin, reduces puffiness, energizes face",
        youtubeUrl: "https://www.youtube.com/watch?v=aLtBIJdQz5M"
    },
    {
        id: 35,
        name: "Full Face Integrated Yoga",
        icon: "🧘",
        target: ["eyes", "eyebrows", "mouth", "cheeks", "jaw"],
        module: "Comprehensive",
        description: "Comprehensive facial exercise that works all areas for overall symmetry improvement.",
        steps: [
            "Phase 1 - The Surprise: Open mouth and eyes wide, hold for 5 seconds",
            "Phase 2 - The Squeeze: Scrunch entire face tightly, hold for 5 seconds",
            "Phase 3 - The Lion: Open mouth wide, stick tongue out as far as possible, eyes wide, hold 5 seconds",
            "Phase 4 - Fish Lips: Pucker lips and suck in cheeks, hold 5 seconds",
            "Relax completely between each phase",
            "Repeat the entire sequence 10 times",
            "Focus on symmetrical movements throughout"
        ],
        duration: "10-15 minutes",
        frequency: "Daily",
        difficulty: "beginner",
        benefits: "Overall toning, improves circulation, balances all facial regions, stress relief",
        youtubeUrl: "https://www.youtube.com/watch?v=V09NKZaLhPE"
    }
];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initializeElements();
    showDisclaimerModal();
    loadSettings();
    setupEventListeners();
});

function initializeElements() {
    videoElement = document.getElementById('webcam');
    canvasElement = document.getElementById('canvas');
    canvasCtx = canvasElement.getContext('2d');
}

function showDisclaimerModal() {
    const modal = document.getElementById('disclaimerModal');
    const acceptBtn = document.getElementById('acceptDisclaimer');

    modal.classList.add('active');

    acceptBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
            initializeCamera();
        }, 300);
    });
}

function loadSettings() {
    const saved = localStorage.getItem('faceAnalyzerSettings');
    if (saved) {
        settings = JSON.parse(saved);
        document.getElementById('sensitivitySlider').value = settings.sensitivity;
        document.getElementById('sensitivityValue').textContent = settings.sensitivity;
        document.getElementById('showLandmarks').checked = settings.showLandmarks;
        document.getElementById('soundEnabled').checked = settings.soundEnabled;
    }
}

function saveSettings() {
    localStorage.setItem('faceAnalyzerSettings', JSON.stringify(settings));
}

// ===== CAMERA & MEDIAPIPE =====
async function initializeCamera() {
    updateStatus('Initializing camera...');

    try {
        // Initialize MediaPipe Face Mesh
        faceMesh = new FaceMesh({
            locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
        });

        faceMesh.setOptions({
            maxNumFaces: 1,
            refineLandmarks: true,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5
        });

        faceMesh.onResults(onResults);

        // Start camera
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                width: { ideal: 1280 },
                height: { ideal: 720 },
                facingMode: 'user'
            }
        });

        videoElement.srcObject = stream;

        videoElement.addEventListener('loadeddata', () => {
            // Set canvas size to match video
            canvasElement.width = videoElement.videoWidth;
            canvasElement.height = videoElement.videoHeight;

            updateStatus('Camera ready! Position your face in the frame.');
            document.getElementById('statusOverlay').classList.add('hidden');
            document.getElementById('analyzeBtn').disabled = false;

            // Start processing
            processFrame();
        });

    } catch (error) {
        console.error('Camera error:', error);
        updateStatus('Camera access denied. Please allow camera permissions and refresh the page.');
    }
}

async function processFrame() {
    if (faceMesh && videoElement.readyState === 4) {
        await faceMesh.send({ image: videoElement });
    }
    requestAnimationFrame(processFrame);
}

function onResults(results) {
    // Clear canvas
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

    if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
        const landmarks = results.multiFaceLandmarks[0];

        if (settings.showLandmarks) {
            drawLandmarks(landmarks);
        }

        // Store landmarks for analysis
        window.currentLandmarks = landmarks;
    } else {
        window.currentLandmarks = null;
    }
}

function drawLandmarks(landmarks) {
    // Draw facial landmarks
    canvasCtx.fillStyle = 'rgba(139, 92, 246, 0.8)';

    landmarks.forEach((landmark) => {
        const x = landmark.x * canvasElement.width;
        const y = landmark.y * canvasElement.height;
        canvasCtx.beginPath();
        canvasCtx.arc(x, y, 1, 0, 2 * Math.PI);
        canvasCtx.fill();
    });

    // Draw midline
    canvasCtx.strokeStyle = 'rgba(236, 72, 153, 0.8)';
    canvasCtx.lineWidth = 2;
    canvasCtx.beginPath();

    LANDMARKS.MIDLINE.forEach((idx, i) => {
        const point = landmarks[idx];
        const x = point.x * canvasElement.width;
        const y = point.y * canvasElement.height;

        if (i === 0) {
            canvasCtx.moveTo(x, y);
        } else {
            canvasCtx.lineTo(x, y);
        }
    });

    canvasCtx.stroke();
}

// ===== SYMMETRY ANALYSIS =====
function analyzeSymmetry() {
    if (!window.currentLandmarks) {
        alert('No face detected. Please position your face in the camera frame.');
        return;
    }

    const analyzeBtn = document.getElementById('analyzeBtn');
    analyzeBtn.classList.add('analyzing');
    analyzeBtn.textContent = '🔍 Analyzing...';
    analyzeBtn.disabled = true;

    // Simulate analysis delay for better UX
    setTimeout(() => {
        const landmarks = window.currentLandmarks;
        const results = calculateSymmetryScores(landmarks);

        displayResults(results);
        saveAnalysisToHistory(results);

        analyzeBtn.classList.remove('analyzing');
        analyzeBtn.innerHTML = '<span class="btn-icon">🔍</span> Analyze Symmetry';
        analyzeBtn.disabled = false;
    }, 1500);
}

function calculateSymmetryScores(landmarks) {
    const scores = {
        overall: 0,
        regions: {
            eyes: 0,
            eyebrows: 0,
            nose: 0,
            mouth: 0,
            jaw: 0,
            cheeks: 0
        },
        timestamp: new Date().toISOString()
    };

    // Calculate midline (average of midline points)
    const midlineX = LANDMARKS.MIDLINE.reduce((sum, idx) => {
        return sum + landmarks[idx].x;
    }, 0) / LANDMARKS.MIDLINE.length;

    // Eye symmetry
    scores.regions.eyes = calculateEyeSymmetry(landmarks, midlineX);

    // Eyebrow symmetry
    scores.regions.eyebrows = calculateEyebrowSymmetry(landmarks, midlineX);

    // Nose symmetry
    scores.regions.nose = calculateNoseSymmetry(landmarks, midlineX);

    // Mouth symmetry
    scores.regions.mouth = calculateMouthSymmetry(landmarks, midlineX);

    // Jaw symmetry
    scores.regions.jaw = calculateJawSymmetry(landmarks, midlineX);

    // Cheek symmetry
    scores.regions.cheeks = calculateCheekSymmetry(landmarks, midlineX);

    // Calculate overall score (weighted average)
    const weights = { eyes: 0.25, eyebrows: 0.15, nose: 0.2, mouth: 0.2, jaw: 0.1, cheeks: 0.1 };
    scores.overall = Object.keys(scores.regions).reduce((sum, region) => {
        return sum + (scores.regions[region] * weights[region]);
    }, 0);

    // Round scores
    scores.overall = Math.round(scores.overall);
    Object.keys(scores.regions).forEach(region => {
        scores.regions[region] = Math.round(scores.regions[region]);
    });

    return scores;
}

function calculateEyeSymmetry(landmarks, midlineX) {
    // Compare distances of eye landmarks from midline
    const leftEyeDistances = LANDMARKS.LEFT_EYE.map(idx =>
        Math.abs(landmarks[idx].x - midlineX)
    );
    const rightEyeDistances = LANDMARKS.RIGHT_EYE.map(idx =>
        Math.abs(landmarks[idx].x - midlineX)
    );

    const leftAvg = leftEyeDistances.reduce((a, b) => a + b) / leftEyeDistances.length;
    const rightAvg = rightEyeDistances.reduce((a, b) => a + b) / rightEyeDistances.length;

    const difference = Math.abs(leftAvg - rightAvg);
    const symmetryScore = Math.max(0, 100 - (difference * 1000));

    return symmetryScore;
}

function calculateEyebrowSymmetry(landmarks, midlineX) {
    const leftBrowDistances = LANDMARKS.LEFT_EYEBROW.map(idx =>
        Math.abs(landmarks[idx].x - midlineX)
    );
    const rightBrowDistances = LANDMARKS.RIGHT_EYEBROW.map(idx =>
        Math.abs(landmarks[idx].x - midlineX)
    );

    // Also compare heights
    const leftBrowY = LANDMARKS.LEFT_EYEBROW.reduce((sum, idx) =>
        sum + landmarks[idx].y, 0) / LANDMARKS.LEFT_EYEBROW.length;
    const rightBrowY = LANDMARKS.RIGHT_EYEBROW.reduce((sum, idx) =>
        sum + landmarks[idx].y, 0) / LANDMARKS.RIGHT_EYEBROW.length;

    const distDiff = Math.abs(
        (leftBrowDistances.reduce((a, b) => a + b) / leftBrowDistances.length) -
        (rightBrowDistances.reduce((a, b) => a + b) / rightBrowDistances.length)
    );

    const heightDiff = Math.abs(leftBrowY - rightBrowY);

    const symmetryScore = Math.max(0, 100 - ((distDiff * 800) + (heightDiff * 300)));

    return symmetryScore;
}

function calculateNoseSymmetry(landmarks, midlineX) {
    const noseTip = landmarks[LANDMARKS.NOSE_TIP];
    const deviation = Math.abs(noseTip.x - midlineX);

    const symmetryScore = Math.max(0, 100 - (deviation * 2000));

    return symmetryScore;
}

function calculateMouthSymmetry(landmarks, midlineX) {
    const leftCorner = landmarks[LANDMARKS.MOUTH_LEFT];
    const rightCorner = landmarks[LANDMARKS.MOUTH_RIGHT];

    const leftDist = Math.abs(leftCorner.x - midlineX);
    const rightDist = Math.abs(rightCorner.x - midlineX);
    const heightDiff = Math.abs(leftCorner.y - rightCorner.y);

    const distDiff = Math.abs(leftDist - rightDist);

    const symmetryScore = Math.max(0, 100 - ((distDiff * 1000) + (heightDiff * 800)));

    return symmetryScore;
}

function calculateJawSymmetry(landmarks, midlineX) {
    const leftJaw = landmarks[LANDMARKS.JAW_LEFT];
    const rightJaw = landmarks[LANDMARKS.JAW_RIGHT];

    const leftDist = Math.abs(leftJaw.x - midlineX);
    const rightDist = Math.abs(rightJaw.x - midlineX);
    const heightDiff = Math.abs(leftJaw.y - rightJaw.y);

    const distDiff = Math.abs(leftDist - rightDist);

    const symmetryScore = Math.max(0, 100 - ((distDiff * 800) + (heightDiff * 600)));

    return symmetryScore;
}

function calculateCheekSymmetry(landmarks, midlineX) {
    const leftCheek = landmarks[LANDMARKS.LEFT_CHEEK];
    const rightCheek = landmarks[LANDMARKS.RIGHT_CHEEK];

    const leftDist = Math.abs(leftCheek.x - midlineX);
    const rightDist = Math.abs(rightCheek.x - midlineX);
    const heightDiff = Math.abs(leftCheek.y - rightCheek.y);

    const distDiff = Math.abs(leftDist - rightDist);

    const symmetryScore = Math.max(0, 100 - ((distDiff * 900) + (heightDiff * 700)));

    return symmetryScore;
}

// ===== DISPLAY RESULTS =====
function displayResults(results) {
    lastAnalysisResult = results;

    // Show results section
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Display overall score
    const scoreElement = document.getElementById('overallScore');
    animateValue(scoreElement, 0, results.overall, 1500);

    // Update score circle
    const circumference = 2 * Math.PI * 90;
    const offset = circumference - (results.overall / 100) * circumference;
    document.getElementById('scoreProgress').style.strokeDashoffset = offset;

    // Update rating
    const ratingElement = document.getElementById('scoreRating');
    if (results.overall >= 90) {
        ratingElement.textContent = '🌟 Excellent Symmetry';
        ratingElement.className = 'score-rating excellent';
    } else if (results.overall >= 80) {
        ratingElement.textContent = '✨ Good Symmetry';
        ratingElement.className = 'score-rating good';
    } else if (results.overall >= 70) {
        ratingElement.textContent = '⚡ Moderate Asymmetry';
        ratingElement.className = 'score-rating moderate';
    } else {
        ratingElement.textContent = '💪 Needs Improvement';
        ratingElement.className = 'score-rating needs-work';
    }

    // Display regional scores
    Object.keys(results.regions).forEach(region => {
        const score = results.regions[region];
        const scoreElement = document.getElementById(`${region}Score`);
        const barElement = document.getElementById(`${region}Bar`);

        if (scoreElement && barElement) {
            animateValue(scoreElement, 0, score, 1000);
            setTimeout(() => {
                barElement.style.width = `${score}%`;
            }, 200);
        }
    });

    // Generate exercise recommendations
    generateExerciseRecommendations(results);
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current);
    }, 16);
}

// ===== EXERCISE RECOMMENDATIONS =====
function generateExerciseRecommendations(results) {
    const exercisesSection = document.getElementById('exercisesSection');
    const exercisesList = document.getElementById('exercisesList');

    // Find regions that need improvement (score < 85)
    const weakRegions = Object.keys(results.regions).filter(region =>
        results.regions[region] < 85
    );

    // Filter exercises that target weak regions
    let recommendedExercises = EXERCISES.filter(exercise =>
        exercise.target.some(target => weakRegions.includes(target))
    );

    // If no specific exercises, recommend general ones
    if (recommendedExercises.length === 0) {
        recommendedExercises = EXERCISES.filter(ex => ex.target.length > 2);
    }

    // Limit to top 6 exercises
    recommendedExercises = recommendedExercises.slice(0, 6);

    // Render exercises
    exercisesList.innerHTML = recommendedExercises.map(exercise => `
        <div class="exercise-card" onclick="showExerciseDetail(${exercise.id})">
            <div class="exercise-header">
                <div class="exercise-icon">${exercise.icon}</div>
                <div>
                    <div class="exercise-title">${exercise.name}</div>
                    <div class="exercise-target">
                        <span>🎯</span> ${exercise.target.map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(', ')}
                    </div>
                </div>
            </div>
            <div class="exercise-description">${exercise.description}</div>
            <div class="exercise-meta">
                <div class="exercise-meta-item">
                    <span>⏱️</span> ${exercise.duration}
                </div>
                <div class="exercise-meta-item">
                    <span>📅</span> ${exercise.frequency}
                </div>
                <div class="difficulty-badge difficulty-${exercise.difficulty}">${exercise.difficulty}</div>
            </div>
        </div>
    `).join('');

    exercisesSection.style.display = 'block';
}

function showExerciseDetail(exerciseId) {
    const exercise = EXERCISES.find(ex => ex.id === exerciseId);
    if (!exercise) return;

    const modal = document.getElementById('exerciseModal');
    const detailDiv = document.getElementById('exerciseDetail');

    detailDiv.innerHTML = `
        <div style="text-align: center; font-size: 3rem; margin-bottom: 1rem;">${exercise.icon}</div>
        <h2>${exercise.name}</h2>
        <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">${exercise.description}</p>
        
        <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; justify-content: center;">
            <div class="exercise-meta-item"><span>🎯</span> ${exercise.target.join(', ')}</div>
            <div class="exercise-meta-item"><span>⏱️</span> ${exercise.duration}</div>
            <div class="exercise-meta-item"><span>📅</span> ${exercise.frequency}</div>
            <div class="difficulty-badge difficulty-${exercise.difficulty}">${exercise.difficulty}</div>
        </div>
        
        <h3 style="margin-bottom: 1rem;">How to Perform:</h3>
        <ol style="line-height: 2; color: var(--text-secondary); padding-left: 1.5rem;">
            ${exercise.steps.map(step => `<li>${step}</li>`).join('')}
        </ol>
        
        ${exercise.youtubeUrl ? `
            <h3 style="margin-top: 2rem; margin-bottom: 1rem;">📺 Video Tutorial:</h3>
            <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 12px; margin-bottom: 1.5rem;">
                <iframe 
                    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none; border-radius: 12px;"
                    src="${exercise.youtubeUrl.replace('watch?v=', 'embed/')}" 
                    title="${exercise.name} Tutorial" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <a href="${exercise.youtubeUrl}" target="_blank" rel="noopener noreferrer" 
                   style="color: var(--primary-light); text-decoration: none; display: inline-flex; align-items: center; gap: 0.5rem;">
                    <span>▶️</span> Watch on YouTube
                </a>
            </div>
        ` : ''}
        
        <div style="margin-top: 2rem; padding: 1rem; background: rgba(139, 92, 246, 0.1); border-radius: 12px; border: 1px solid rgba(139, 92, 246, 0.3);">
            <strong>💡 Tip:</strong> Consistency is key! Practice these exercises daily for best results. You should start seeing improvements within 4-6 weeks.
        </div>
    `;

    modal.classList.add('active');
}

// ===== HISTORY MANAGEMENT =====
function saveAnalysisToHistory(results) {
    let history = JSON.parse(localStorage.getItem('analysisHistory') || '[]');
    history.unshift(results);

    // Keep only last 30 results
    history = history.slice(0, 30);

    localStorage.setItem('analysisHistory', JSON.stringify(history));
}

function loadHistory() {
    return JSON.parse(localStorage.getItem('analysisHistory') || '[]');
}

function displayHistory() {
    const historyContent = document.getElementById('historyContent');
    const historyList = document.getElementById('historyList');
    const history = loadHistory();

    if (history.length === 0) {
        historyList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No analysis history yet. Start by analyzing your face!</p>';
    } else {
        historyList.innerHTML = history.map((result, index) => `
        < div class="history-item" >
            <div class="history-info">
                <div class="history-date">${new Date(result.timestamp).toLocaleString()}</div>
                <div class="history-score">${result.overall}%</div>
            </div>
            </div >
        `).join('');

        // Draw chart
        drawProgressChart(history);
    }

    historyContent.style.display = 'block';
}

function drawProgressChart(history) {
    const canvas = document.getElementById('progressChart');
    const ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = 300;

    if (history.length < 2) {
        ctx.fillStyle = 'var(--text-secondary)';
        ctx.font = '16px Inter';
        ctx.textAlign = 'center';
        ctx.fillText('Not enough data to show progress chart', canvas.width / 2, canvas.height / 2);
        return;
    }

    // Reverse to show oldest to newest
    const data = [...history].reverse().slice(-10);

    const padding = 40;
    const graphWidth = canvas.width - padding * 2;
    const graphHeight = canvas.height - padding * 2;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;

    for (let i = 0; i <= 10; i++) {
        const y = padding + (graphHeight / 10) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();

        // Y-axis labels
        ctx.fillStyle = 'var(--text-secondary)';
        ctx.font = '12px Inter';
        ctx.textAlign = 'right';
        ctx.fillText((100 - i * 10) + '%', padding - 10, y + 4);
    }

    // Draw line
    ctx.strokeStyle = '#8b5cf6';
    ctx.lineWidth = 3;
    ctx.beginPath();

    data.forEach((result, index) => {
        const x = padding + (graphWidth / (data.length - 1)) * index;
        const y = padding + graphHeight - (result.overall / 100) * graphHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }

        // Draw points
        ctx.fillStyle = '#8b5cf6';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
    });

    ctx.stroke();
}

function exportData() {
    const history = loadHistory();
    const dataStr = JSON.stringify(history, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });

    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `face - symmetry - data - ${new Date().toISOString().split('T')[0]}.json`;
    link.click();

    URL.revokeObjectURL(url);
}

function clearHistory() {
    if (confirm('Are you sure you want to clear all analysis history? This cannot be undone.')) {
        localStorage.removeItem('analysisHistory');
        document.getElementById('historyContent').style.display = 'none';
        alert('History cleared successfully!');
    }
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Analyze button
    document.getElementById('analyzeBtn').addEventListener('click', analyzeSymmetry);

    // History buttons
    document.getElementById('viewHistoryBtn').addEventListener('click', displayHistory);
    document.getElementById('exportDataBtn').addEventListener('click', exportData);
    document.getElementById('clearHistoryBtn').addEventListener('click', clearHistory);

    // Settings button
    document.getElementById('settingsBtn').addEventListener('click', () => {
        document.getElementById('settingsModal').classList.add('active');
    });

    document.getElementById('closeSettingsModal').addEventListener('click', () => {
        document.getElementById('settingsModal').classList.remove('active');
    });

    // Exercise modal close
    document.getElementById('closeExerciseModal').addEventListener('click', () => {
        document.getElementById('exerciseModal').classList.remove('active');
    });

    // Settings changes
    document.getElementById('sensitivitySlider').addEventListener('input', (e) => {
        settings.sensitivity = parseInt(e.target.value);
        document.getElementById('sensitivityValue').textContent = settings.sensitivity;
        saveSettings();
    });

    document.getElementById('showLandmarks').addEventListener('change', (e) => {
        settings.showLandmarks = e.target.checked;
        saveSettings();
    });

    document.getElementById('soundEnabled').addEventListener('change', (e) => {
        settings.soundEnabled = e.target.checked;
        saveSettings();
    });

    // Close modals on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

// ===== UTILITY FUNCTIONS =====
function updateStatus(message) {
    const statusOverlay = document.getElementById('statusOverlay');
    const statusMessage = statusOverlay.querySelector('.status-message');
    statusMessage.textContent = message;
}

// Add SVG gradient definition
window.addEventListener('load', () => {
    const svg = document.querySelector('.score-circle svg');
    if (svg) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', 'scoreGradient');
        gradient.innerHTML = `
        < stop offset = "0%" style = "stop-color:#667eea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    `;
        defs.appendChild(gradient);
        svg.insertBefore(defs, svg.firstChild);
    }
});
