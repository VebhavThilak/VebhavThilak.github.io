const projects = [
  {
    title: "Martial arts assistant",
    desc: "A real-time awareness system for training. Cameras around the room use computer vision to track movement and anticipate incoming strikes. The system then sends directional audio cues through my AirPods, so I know where an attack is coming from, even from behind. My Apple Watch's motion sensors analyze punch form. Testing starts with swinging targets while blindfolded before moving to live punches.",
    tags: ["Computer vision", "Spatial audio", "Apple Watch", "In progress"],
    type: "ai",
  },
  {
    title: "FRC bot",
    desc: "Designed the elevator, carriage and drivetrain for our competition robot in CAD. CNC-machined 50+ plates and tuned the PID loops with the software team.",
    tags: ["CAD", "CNC", "PID"],
    type: "hardware",
  },
  {
    title: "Trash catcher",
    desc: "A trash can that tracks a thrown piece of trash and drives over to catch it. Built to learn sensing and PID control hands-on.",
    tags: ["PID", "Sensors", "Planned"],
    type: "hardware",
  },
  {
    title: "Drawing tracker",
    desc: "Draw on plain paper while wearing an Apple Watch, and the drawing appears on my Mac. The watch's motion data is converted into strokes.",
    tags: ["Apple Watch", "ML", "In progress"],
    type: "ai",
  },
  {
    title: "Lupus flare wearable",
    desc: "A necklace meant to catch lupus flare-ups early. It reads ECG, motion, pulse and skin temperature, and an ML model looks for warning signs in the data.",
    tags: ["Sensors", "ML", "In progress"],
    type: "hardware",
  },
  {
    title: "MediShare",
    desc: "A crowdfunding platform that verifies fundraisers so donors know the cause is real. As CTO, I built the verification and donation flow and tested it with 50+ users.",
    tags: ["React", "Node.js", "MongoDB"],
    type: "software",
  },
  {
    title: "Stock screener",
    desc: "Built the screener our Wharton team used to pick holdings, plus a capped risk-parity portfolio. We beat the market by 7.7% and placed in the top 50 of 6,300+ teams.",
    tags: ["Python", "Finance"],
    type: "software",
  },
  {
    title: "Hiller Aviation Museum",
    desc: "My Eagle Scout project. Raised $2,000+ and led 14 volunteers to repaint the runway play area at the Hiller Aviation Museum, now an exhibit for 400+ visitors.",
    tags: ["Leadership", "Eagle Scout"],
    type: "hardware",
  },
  {
    title: "Infinity Cooker",
    desc: "My Conrad Challenge entry in the energy category. A heat battery that captures leftover pressure cooker heat for reuse. I took it from idea to prototype.",
    tags: ["CAD", "Prototype", "Conrad"],
    type: "hardware",
  },
  {
    title: "DeskBot",
    desc: "A small desk robot that uses my old Apple Watch as its face. I designed the case in Onshape and am writing the watch app in Xcode.",
    tags: ["Onshape", "Xcode", "In progress"],
    type: "hardware",
  },
  {
    title: "AI chatbot: school website",
    desc: "Co-built a chatbot that answers students' everyday school questions, so staff no longer have to reply to each one by email.",
    tags: ["AI", "Web"],
    type: "software",
  },
  {
    title: "F1 race predictor",
    desc: "Predicts race winners and podium finishes. An XGBoost model trained on 15+ seasons of results feeds 10,000+ Monte Carlo race simulations.",
    tags: ["XGBoost", "Monte Carlo"],
    type: "ai",
  },
  {
    title: "Fake news detector",
    desc: "Inspirit AI team project. Trained an ML model in Colab that flags likely fake news from the words an article uses.",
    tags: ["Colab", "ML"],
    type: "ai",
  },
  {
    title: "Game with friends",
    desc: "A 3D RPG I'm building with friends. I draw the scene art in Illustrator, and we plan to publish it once it's done. It's still in progress, so no spoilers yet.",
    tags: ["3D", "RPG", "Illustrator", "In progress"],
    type: "software",
  },
];

const research = [
  {
    title: "Teaching a humanoid to walk",
    where: "UCSC AIEA Lab",
    desc: "Trained a MuJoCo humanoid from human motion data, then reduced the data step by step. Walking became unstable below 60%, and turns failed below 50%. Presented at BayLearn.",
    tags: ["MuJoCo", "RL", "BayLearn"],
  },
  {
    title: "Robustifying autonomous vehicles",
    where: "UCSC AIEA Lab",
    desc: "Tested how driving models hold up against adversarial sensor attacks in CARLA, with models trained on the Nautilus GPU cluster.",
    tags: ["CARLA", "Nautilus"],
  },
  {
    title: "Self-driving on rural roads",
    where: "SJSU, with Dr. Pendyala",
    desc: "Studied where perception software fails on rural roads with faded lane lines and animal crossings.",
    tags: ["Perception", "Thesis"],
  },
];

const experience = [
  {
    dates: "Jun 2026 – now",
    org: "AIEA Lab, UC Santa Cruz",
    role: "Research Intern",
    desc: "Ran CARLA simulations testing autonomous driving models against adversarial sensor attacks and trained models on the Nautilus GPU cluster.",
  },
  {
    dates: "Dec 2025 – now",
    org: "MediShare",
    role: "CTO",
    desc: "Lead a 2-person team building a crowdfunding platform that verifies fundraisers. Built the verification and donation systems in React, Node.js and MongoDB, and tested them with 50+ users.",
  },
  {
    dates: "Aug 2025 – now",
    org: "RoboLabs",
    role: "Robotics Coach & Instructor",
    desc: "Teach 100+ students ages 5 to 17. Coached a VEX V5 team that qualified for the VEX World Championship.",
  },
  {
    dates: "Jun 2024 – now",
    org: "FRC Team 9114",
    role: "Lead Technician & Strategy Analyst",
    desc: "Designed the elevator, carriage and drivetrain. CNC-machined 50+ plates and tuned PID loops with the software team.",
  },
  {
    dates: "Aug 2023 – now",
    org: "FutureHQ",
    role: "President",
    desc: "Lead 100+ members across 8 chapters in California, Africa and India.",
  },
  {
    dates: "Jun – Aug 2026",
    org: "NeoBiotechnologies",
    role: "Lab Intern",
    desc: "Built a Python pipeline that routes 80+ emails a day at 98.6% accuracy, now used company-wide.",
  },
  {
    dates: "Jun – Jul 2026",
    org: "San José State University",
    role: "Research Collaborator",
    desc: "Formalized a research thesis on where autonomous vehicle perception fails on rural roads, under Dr. Pendyala.",
  },
  {
    dates: "May – Aug 2025",
    org: "Stacia Corp",
    role: "Software Development Intern",
    desc: "Built a Node.js and Express API, a staff dashboard and a profile page used by 100+ client users.",
  },
];

const moves = [
  { place: "Chennai, India", lat: 13.08, lon: 80.27 },
  { place: "Dallas, TX", lat: 32.78, lon: -96.8 },
  { place: "Fremont, CA", lat: 37.55, lon: -121.99 },
];

const visited = [
  { place: "Seattle, WA", lat: 47.61, lon: -122.33 },
  { place: "Lake Tahoe", lat: 39.1, lon: -120.03 },
  { place: "Reno, NV", lat: 39.53, lon: -119.81 },
  { place: "Hawaii", lat: 20.8, lon: -156.3 },
  { place: "Tennessee", lat: 35.86, lon: -86.66 },
  { place: "Florida", lat: 28.0, lon: -81.7 },
  { place: "Washington, DC", lat: 38.91, lon: -77.04 },
  { place: "New Jersey", lat: 40.06, lon: -74.41 },
  { place: "New York", lat: 40.71, lon: -74.01 },
  { place: "Costa Rica", lat: 9.75, lon: -83.75 },
];

const nextUp = [{ place: "Japan", lat: 36.2, lon: 138.25 }];

const books = {
  "The Psychology of Money": {
    year: 2020,
    genre: "Personal finance",
    summary:
      "Short stories about how people really behave with money. Housel argues that habits, patience and avoiding big mistakes matter more than being smart about markets.",
    learned: "Saving is the part of building wealth I fully control. The returns are not.",
  },
  "The Lean Startup": {
    year: 2011,
    genre: "Startups",
    summary:
      "A method for building products under uncertainty: launch a minimum viable product, measure how people use it, learn, and decide whether to keep going or pivot.",
    learned:
      "Ship the smallest thing that tests the idea, then let real users tell me what to build next.",
  },
  "Life 3.0": {
    year: 2017,
    genre: "Artificial intelligence",
    summary:
      "A physicist looks at how AI could change jobs, laws, warfare and the long-term future, and lays out possible outcomes depending on the choices we make now.",
    learned: "The best time to decide where AI should go is before it gets there.",
  },
  "To Engineer Is Human": {
    year: 1985,
    genre: "Engineering",
    summary:
      "Through bridge collapses and other structural failures, Petroski shows that engineering moves forward by studying what broke and why.",
    learned: "Every failure is data. Designs get better because something broke first.",
  },
  "The Master Algorithm": {
    year: 2015,
    genre: "Machine learning",
    summary:
      "A tour of the five main schools of machine learning and the search for a single algorithm that could learn anything from data.",
    learned:
      "Machine learning is not one idea. It is several schools that each see learning differently.",
  },
  "Rise of the Robots": {
    year: 2015,
    genre: "Technology and the economy",
    summary:
      "Ford argues that automation and AI will reach well beyond factory work into skilled jobs, and looks at how the economy might need to adapt.",
    learned: "Automation does not stop at repetitive work. It keeps moving up the skill ladder.",
  },
  "The Little Book of Common Sense Investing": {
    year: 2007,
    genre: "Investing",
    summary:
      "The founder of Vanguard makes the case for low-cost index funds over trying to pick winning stocks or funds.",
    learned: "Fees compound just like returns, so keeping costs low is an edge anyone can have.",
  },
  "The Most Important Thing": {
    year: 2011,
    genre: "Investing",
    summary:
      "Lessons from Howard Marks's investor memos on risk, market cycles and thinking differently from the crowd.",
    learned: "Think one step past what everyone else already expects.",
  },
  "Project Hail Mary": {
    year: 2021,
    genre: "Science fiction",
    summary:
      "A science teacher wakes up alone on a spaceship with no memory and has to use physics, chemistry and a lot of experiments to save Earth.",
    learned: "When you are stuck, break the problem down and test one thing at a time.",
  },
  Dune: {
    year: 1965,
    genre: "Science fiction",
    summary:
      "On a desert planet that holds the most valuable resource in the universe, a young heir is pulled into a fight over power, ecology and survival.",
    learned: "Whoever understands the environment best has the real advantage.",
  },
};
