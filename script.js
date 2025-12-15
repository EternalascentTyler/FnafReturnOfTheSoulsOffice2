// ===== FIXED — UNIVERSAL AUDIO UNLOCK (WORKS ON ALL DEVICES) =====
let audioUnlocked = false;

window.addEventListener("pointerdown", () => {
  if (audioUnlocked) return;

  const js = document.getElementById("jumpscareSound");

  js.volume = 1;

  // Unlock audio
  js.play()
    .then(() => {
      js.pause();
      js.currentTime = 0;
      audioUnlocked = true;
      console.log("Audio unlocked!");
    })
    .catch(() => {});
});

// ===== SUPER LOUD JUMPSCARE BOOSTER =====
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const jumpAudio = document.getElementById("jumpscareSound");

// Unlock audio on first click (required on new devices)
document.addEventListener(
  "pointerdown",
  () => {
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    // FIXED — unlock the jumpscare sound correctly
    jumpAudio
      .play()
      .then(() => {
        jumpAudio.pause();
        jumpAudio.currentTime = 0;
      })
      .catch(() => {});
  },
  { once: true }
);

// Create Web Audio nodes
const jumpTrack = audioCtx.createMediaElementSource(jumpAudio);
const jumpGain = audioCtx.createGain();

// BOOST HERE — 1 = normal, 3 = loud, 5 = very loud
jumpGain.gain.value = 5;

jumpTrack.connect(jumpGain).connect(audioCtx.destination);

// ===== SOUND EFFECTS =====
function playKeypadSound() {
  const sound = document.getElementById("keypadSound");
  sound.currentTime = 0;
  sound.play();
}

function playVentSound() {
  const sound = document.getElementById("ventSound");
  sound.currentTime = 0;
  sound.play();
}

function playCorrectSound() {
  const sound = document.getElementById("correctSound");
  sound.currentTime = 0;
  sound.play();
}

function playWrongSound() {
  const sound = document.getElementById("wrongSound");
  sound.currentTime = 0;
  sound.play();
}

// ===== BACKGROUND MUSIC =====
let isMuted = false;

function startBgMusic() {
  const bg = document.getElementById("bgMusic");
  bg.volume = 0.3;
  if (!isMuted) {
    bg.play().catch(() => {
      console.log("Background music will start after first user interaction.");
    });
  }
}

function stopBgMusic() {
  const bg = document.getElementById("bgMusic");
  bg.pause();
  bg.currentTime = 0;
}

window.addEventListener("DOMContentLoaded", startBgMusic);

// ===== MUTE BUTTON =====
const muteBtn = document.getElementById("muteBtn");
muteBtn.addEventListener("click", () => {
  const bg = document.getElementById("bgMusic");
  isMuted = !isMuted;

  if (isMuted) {
    bg.pause();
    muteBtn.textContent = "Muted";
  } else {
    bg.play();
    muteBtn.textContent = "Mute";
  }
});

// ===== MODAL CONTROLS =====
function openModal(id) {
  document.getElementById(id).style.display = "flex";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";

  const sounds = document.querySelectorAll("audio");
  sounds.forEach((sound) => {
    if (sound.id !== "bgMusic") {
      sound.pause();
      sound.currentTime = 0;
    }
  });

  startBgMusic();
}

window.addEventListener("click", function (event) {
  const modals = document.querySelectorAll(".modal");
  modals.forEach((modal) => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
});

// ===== KEYPAD LOGIC =====
let inputCode = "";

function pressKey(num) {
  if (inputCode.length < 8) {
    inputCode += num;
    document.getElementById("display").textContent = inputCode;
  }
}

function clearDisplay() {
  inputCode = "";
  document.getElementById("display").textContent = "";
}

function checkCode() {
  const display = document.getElementById("display");
  const correctCode = "14909531";
  const redirectURL = "https://ppgc6h.csb.app/";

  if (inputCode === correctCode) {
    playCorrectSound();
    display.textContent = "ACCESS GRANTED";
    display.style.color = "#00ff00";

    setTimeout(() => {
      window.location.href = redirectURL;
    }, 1500);
  } else {
    playWrongSound();
    display.textContent = "INCORRECT";
    display.style.color = "red";

    setTimeout(() => {
      clearDisplay();
      display.style.color = "#00ff00";
    }, 1000);
  }
}

// ===== DOOR LOGIC =====
const leftDoor = document.querySelector(".img");
const rightDoor = document.querySelector(".jpg");

leftDoor.addEventListener("click", () => {
  leftDoor.classList.toggle("open");
});

rightDoor.addEventListener("click", () => {
  rightDoor.classList.toggle("open");
});

const leftDoorRedirect =
  "https://theinterceptoryt.github.io/LeftHallwayFinal---1/";
const rightDoorRedirect =
  "https://theinterceptoryt.github.io/RightHallwayFinal---1/";

function ventgoogoo() {
  window.location.href = "https://nyp75l.csb.app/";
}

const backdrops = document.querySelectorAll(".door-backdrop");

backdrops[0].addEventListener("click", () => {
  if (leftDoor.classList.contains("open")) {
    setTimeout(() => {
      window.location.href = leftDoorRedirect;
    }, 1200);
  }
});

backdrops[1].addEventListener("click", () => {
  if (rightDoor.classList.contains("open")) {
    setTimeout(() => {
      window.location.href = rightDoorRedirect;
    }, 1200);
  }
});

// ===== FIXED JUMPSCARE LOGIC (AUDIO NOW ALWAYS PLAYS) =====
function tryRandomPopup() {
  const popup = document.getElementById("randomPopup");
  const lossModal = document.getElementById("lossModal");

  if (Math.random() < 0.00007) {
    popup.style.display = "block";

    // Force replay with no block
    jumpAudio.pause();
    jumpAudio.currentTime = 0;

    jumpAudio.play().catch((err) => {
      console.log("Jumpscare audio blocked:", err);
    });

    setTimeout(() => {
      popup.style.display = "none";
      lossModal.style.display = "flex";
    }, 500);
  }
}

setInterval(tryRandomPopup, 1000);
