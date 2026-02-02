const lessons = [
  {
    title: "Project setup & editor tour",
    focus: "Understand the layout and core panels.",
    tags: ["Viewport", "Content Drawer", "World Outliner"],
    tips: [
      "Create a Games > Blank project for your first sandbox.",
      "Use Ctrl+Space to toggle the Content Drawer.",
      "Save your layout once you find a comfortable view.",
    ],
  },
  {
    title: "Navigation & camera control",
    focus: "Move fast in the viewport.",
    tags: ["WASD", "F key", "Bookmarks"],
    tips: [
      "Hold right-click for freelook with WASD.",
      "Press F to frame the selected actor.",
      "Store camera bookmarks with Ctrl+1..0.",
    ],
  },
  {
    title: "Blueprint basics",
    focus: "Create simple gameplay interactions.",
    tags: ["Event Graph", "Variables", "Components"],
    tips: [
      "Start with a Blueprint Actor and add a Static Mesh component.",
      "Use BeginPlay and Tick for basic events.",
      "Expose variables so designers can tweak them.",
    ],
  },
  {
    title: "Lighting & atmosphere",
    focus: "Shape mood with light and sky.",
    tags: ["Directional Light", "Sky Atmosphere", "Lumen"],
    tips: [
      "Toggle Lumen in Project Settings for real-time GI.",
      "Add a Sky Atmosphere and Sky Light for base lighting.",
      "Use Lightmass Importance Volume for baked lighting tests.",
    ],
  },
  {
    title: "Materials & Nanite",
    focus: "Build believable surfaces.",
    tags: ["Material Editor", "Textures", "Nanite"],
    tips: [
      "Plug textures into Base Color, Normal, and Roughness.",
      "Preview materials with the sphere or plane.",
      "Enable Nanite on high-poly meshes for better performance.",
    ],
  },
  {
    title: "Packaging & next steps",
    focus: "Share your project and keep learning.",
    tags: ["Maps", "Build", "Marketplace"],
    tips: [
      "Set the default map in Project Settings > Maps & Modes.",
      "Use File > Package Project for a distributable build.",
      "Browse Marketplace samples for production-ready content.",
    ],
  },
];

const practiceItems = [
  "Create a new project and explore the viewport controls.",
  "Import one mesh and place it in the level.",
  "Add a Blueprint Actor with a simple rotation script.",
  "Adjust lighting and toggle Lumen on/off.",
  "Create a material with a texture and roughness.",
  "Package the project to a local build.",
];

const quizQuestions = [
  {
    question: "Which panel lets you place and organize actors?",
    answer: "Use the World Outliner to select and organize actors in the level.",
  },
  {
    question: "What is the fastest way to frame a selected actor?",
    answer: "Press F to focus the camera on the selected actor.",
  },
  {
    question: "Where do you edit materials in UE5?",
    answer: "Open the Material Editor by double-clicking a material asset.",
  },
];

const state = {
  completedLessons: new Set(),
  quizIndex: 0,
};

const lessonGrid = document.getElementById("lesson-grid");
const practiceList = document.getElementById("practice-list");
const startButton = document.getElementById("start-path");
const shuffleButton = document.getElementById("shuffle-lesson");
const todayFocus = document.getElementById("today-focus");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const quizQuestion = document.getElementById("quiz-question");
const quizInput = document.getElementById("quiz-input");
const quizAnswer = document.getElementById("quiz-answer");
const answerText = document.getElementById("answer-text");
const revealAnswer = document.getElementById("reveal-answer");
const nextQuestion = document.getElementById("next-question");

const renderLessons = () => {
  lessonGrid.innerHTML = "";
  lessons.forEach((lesson, index) => {
    const card = document.createElement("article");
    card.className = "lesson-card";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = `Lesson ${index + 1}`;

    const title = document.createElement("h3");
    title.textContent = lesson.title;

    const focus = document.createElement("p");
    focus.textContent = lesson.focus;
    focus.className = "subtitle";

    const list = document.createElement("ul");
    lesson.tips.forEach((tip) => {
      const item = document.createElement("li");
      item.textContent = `• ${tip}`;
      list.appendChild(item);
    });

    const button = document.createElement("button");
    button.className = "ghost";
    button.textContent = state.completedLessons.has(index)
      ? "Completed"
      : "Mark complete";
    button.addEventListener("click", () => toggleLesson(index));

    card.append(badge, title, focus, list, button);
    lessonGrid.appendChild(card);
  });
};

const renderPractice = () => {
  practiceList.innerHTML = "";
  practiceItems.forEach((task, index) => {
    const item = document.createElement("label");
    item.className = "practice-item";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.dataset.index = String(index);
    const text = document.createElement("span");
    text.textContent = task;
    item.append(checkbox, text);
    practiceList.appendChild(item);
  });
};

const updateProgress = () => {
  const completed = state.completedLessons.size;
  const total = lessons.length;
  const percent = Math.round((completed / total) * 100);
  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${completed} of ${total} lessons completed`;
};

const toggleLesson = (index) => {
  if (state.completedLessons.has(index)) {
    state.completedLessons.delete(index);
  } else {
    state.completedLessons.add(index);
  }
  updateProgress();
  renderLessons();
};

const shuffleLesson = () => {
  const randomLesson = lessons[Math.floor(Math.random() * lessons.length)];
  todayFocus.textContent = randomLesson.tips[Math.floor(Math.random() * randomLesson.tips.length)];
};

const setQuiz = () => {
  const current = quizQuestions[state.quizIndex];
  quizQuestion.textContent = current.question;
  answerText.textContent = current.answer;
  quizInput.value = "";
  quizAnswer.hidden = true;
};

startButton.addEventListener("click", () => {
  state.completedLessons.clear();
  updateProgress();
  renderLessons();
  shuffleLesson();
});

shuffleButton.addEventListener("click", shuffleLesson);

revealAnswer.addEventListener("click", () => {
  quizAnswer.hidden = false;
});

nextQuestion.addEventListener("click", () => {
  state.quizIndex = (state.quizIndex + 1) % quizQuestions.length;
  setQuiz();
});

renderLessons();
renderPractice();
updateProgress();
setQuiz();
