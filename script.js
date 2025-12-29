const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");

const imagesContainer = document.getElementById("imagesContainer");
const audio = document.getElementById("audio");
const fareedRight = document.getElementById("fareedRight");
const clapSound = document.getElementById("clapSound");

const stages = [
  {
    images: ["https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/angas%20green.png"],
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/gree.mp3",
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4",
    auto: true
  },
  {
    images: ["https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/appel%20green.png"],
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/gree.mp3",
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4",
    auto: true
  },
  {
    images: ["https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/enab%20green.png"],
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/gree.mp3",
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4",
    auto: true
  },
  {
    images: ["https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/green.png"],
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/gree.mp3",
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4",
    auto: true
  },
  {
    images: [
      "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/lemon%20yallo.png",
      "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/green.png"
    ],
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/gree.mp3",
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4",
    correct: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/green.png",
    auto: false
  }
];

let index = 0;

document.getElementById("startBtn").onclick = () => {
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  loadStage();
};

function loadStage() {
  imagesContainer.innerHTML = "";
  const stage = stages[index];

  fareedRight.src = stage.video;
  fareedRight.play();

  stage.images.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.className = "game-img";

    if (!stage.auto) {
      img.onclick = () => checkAnswer(src);
    }

    imagesContainer.appendChild(img);
  });

  audio.src = stage.audio;
  audio.play();

  if (stage.auto) {
    audio.onended = () => {
      setTimeout(nextStage, 3000);
    };
  }
}

/* الانتقال التلقائي فقط للمراحل الأولى */
function nextStage() {
  index++;
  if (index < stages.length) {
    loadStage();
  }
}

/* المرحلة الأخيرة */
function checkAnswer(choice) {
  const stage = stages[index];

  if (choice === stage.correct) {
    showEnd();
  } else {
    document.body.classList.add("flash", "shake");
    setTimeout(() => {
      document.body.classList.remove("flash", "shake");
    }, 900);
  }
}

function showEnd() {
  gameScreen.classList.remove("active");
  endScreen.classList.add("active");
  clapSound.play();
}
