
// =====================================
// OUR LITTLE UNIVERSE
// COMPLETE JAVASCRIPT
// =====================================

const SECRET_PIN = "1105";

const opening = document.getElementById("opening");
const dashboard = document.getElementById("dashboard");

const pinDigits = document.querySelectorAll(".pin-digit");
const unlockButton = document.getElementById("unlockButton");
const pinMessage = document.getElementById("pinMessage");

let websiteUnlocked = false;


// =====================================
// PIN INPUT
// =====================================

pinDigits.forEach((input, index) => {

  input.addEventListener("input", () => {

    input.value = input.value.replace(/\D/g, "").slice(0, 1);

    if (input.value && index < pinDigits.length - 1) {
      pinDigits[index + 1].focus();
    }

    if ([...pinDigits].every(digit => digit.value)) {
      checkPIN();
    }

  });

  input.addEventListener("keydown", event => {

    if (
      event.key === "Backspace" &&
      !input.value &&
      index > 0
    ) {
      pinDigits[index - 1].focus();
    }

    if (event.key === "Enter") {
      checkPIN();
    }

  });

});


// Support pasting all four PIN digits
pinDigits[0].addEventListener("paste", event => {

  event.preventDefault();

  const pasted = event.clipboardData
    .getData("text")
    .replace(/\D/g, "")
    .slice(0, 4);

  [...pasted].forEach((digit, index) => {
    pinDigits[index].value = digit;
  });

  if (pasted.length === 4) {
    checkPIN();
  }

});


// =====================================
// PIN CHECK
// =====================================

unlockButton.addEventListener("click", checkPIN);

function checkPIN() {

  if (websiteUnlocked) return;

  const enteredPIN = [...pinDigits]
    .map(input => input.value)
    .join("");

  if (enteredPIN.length !== 4) {
    pinMessage.textContent = "Please enter all four digits ♡";
    return;
  }

  if (enteredPIN === SECRET_PIN) {

    websiteUnlocked = true;

    pinMessage.textContent = "Welcome to our little world ♡";

    // Start the music from the PIN button interaction
    startPlaylist();

    // Show the dashboard
    setTimeout(() => {

      opening.style.opacity = "0";
      opening.style.transform = "scale(.96)";

    }, 100);

    setTimeout(() => {

      opening.style.display = "none";
      dashboard.hidden = false;

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    }, 850);

  } else {

    pinMessage.textContent = "Wrong code, my love. Try again ♡";

    pinDigits.forEach(input => {
      input.value = "";
    });

    pinDigits[0].focus();

  }

}


// =====================================
// TWO-SONG PLAYLIST
// =====================================

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

const musicTracks = [
  "music/song1.mp3",
  "music/song2.mp3"
];

let currentTrack = 0;


// Start playlist
async function startPlaylist() {

  currentTrack = 0;

  await playCurrentTrack();

}


// Play selected song
async function playCurrentTrack() {

  music.src = musicTracks[currentTrack];
  music.load();

  try {

    await music.play();

    musicButton.textContent = "♫ Pause Music";

  } catch (error) {

    console.error("Music could not start:", error);

    musicButton.textContent = "♫ Tap to Play Music";

  }

}


// Play next song when current song ends
music.addEventListener("ended", () => {

  currentTrack++;

  if (currentTrack >= musicTracks.length) {
    currentTrack = 0;
  }

  playCurrentTrack();

});


// Play/pause button
musicButton.addEventListener("click", async () => {

  if (music.paused) {

    if (!music.getAttribute("src")) {
      currentTrack = 0;
      await playCurrentTrack();
      return;
    }

    try {
      await music.play();
    } catch (error) {
      console.error("Music playback error:", error);
    }

  } else {

    music.pause();

  }

});

music.addEventListener("play", () => {
  musicButton.textContent = "♫ Pause Music";
});

music.addEventListener("pause", () => {
  musicButton.textContent = "♫ Play Music";
});

music.addEventListener("error", () => {
  musicButton.textContent = "♫ Music unavailable";
  console.error("Check that your MP3 files exist in the music folder.");
});


// =====================================
// LOVE LETTER AND POEM
// =====================================

const modalButtons = document.querySelectorAll("[data-modal]");
const modals = document.querySelectorAll(".modal");
const closeButtons = document.querySelectorAll(".close");


// Open modal
modalButtons.forEach(button => {

  button.addEventListener("click", () => {

    const modalID = button.dataset.modal;
    const modal = document.getElementById(modalID);

    if (modal) {
      modal.classList.add("show");
      modal.setAttribute("aria-hidden", "false");
    }

  });

});


// Close modal
function closeModal(modal) {

  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");

}


// Close using X
closeButtons.forEach(button => {

  button.addEventListener("click", () => {

    const modal = button.closest(".modal");

    if (modal) {
      closeModal(modal);
    }

  });

});


// Close by clicking outside
modals.forEach(modal => {

  modal.addEventListener("click", event => {

    if (event.target === modal) {
      closeModal(modal);
    }

  });

});


// Close with Escape
document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    modals.forEach(modal => {
      closeModal(modal);
    });

  }

});


// =====================================
// FLOATING PARTICLES
// =====================================

const particlesContainer = document.getElementById("particles");

function createParticle() {

  const particle = document.createElement("span");

  particle.classList.add("particle");

  const size = Math.random() * 6 + 3;
  const duration = Math.random() * 8 + 7;

  particle.style.left = Math.random() * 100 + "%";
  particle.style.width = size + "px";
  particle.style.height = size + "px";
  particle.style.animationDuration = duration + "s";

  particlesContainer.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, duration * 1000);

}

setInterval(createParticle, 600);


// =====================================
// INITIAL SETUP
// =====================================

pinDigits[0].focus();
