
/* ========================================
   THE PINK VHS
   Created exclusively for AbbyVG
======================================== */

// GAME STATE

const SAVE_KEY = "thePinkVHS_save_v1";

const gameState = {
    chapter: 1,
    dialogueIndex: 0,
    introComplete: false,
    inventory: [],
    soundEnabled: true
};

let typingInterval = null;
let isTyping = false;
let currentDialogue = "";

// ========================================
// HTML ELEMENTS
// ========================================

const screens = document.querySelectorAll(".screen");

const newGameBtn = document.getElementById("new-game-btn");
const continueBtn = document.getElementById("continue-btn");
const creditsBtn = document.getElementById("credits-btn");
const backBtn = document.getElementById("back-btn");

const beginChapterBtn = document.getElementById("begin-chapter-btn");
const nextDialogueBtn = document.getElementById("next-dialogue-btn");

const speakerName = document.getElementById("speaker-name");
const dialogueText = document.getElementById("dialogue-text");
const objectiveText = document.getElementById("objective-text");

const soundBtn = document.getElementById("sound-btn");
const inventoryBtn = document.getElementById("inventory-btn");
const journalBtn = document.getElementById("journal-btn");
const pauseBtn = document.getElementById("pause-btn");

// ========================================
// CHAPTER 1 DIALOGUE
// ========================================

const chapterOneDialogue = [

    {
        speaker: "AbbyVG",
        text: "..."
    },

    {
        speaker: "AbbyVG",
        text: "Why is the TV on?"
    },

    {
        speaker: "AbbyVG",
        text: "I'm pretty sure I turned it off earlier."
    },

    {
        speaker: "AbbyVG",
        text: "It's literally 3:33 AM."
    },

    {
        speaker: "AbbyVG",
        text: "Naman ehh, I just wanted to sleep."
    },

    {
        speaker: "AbbyVG",
        text: "Wait. What's that beside the television?"
    },

    {
        speaker: "AbbyVG",
        text: "I don't remember leaving anything there."
    }

];

// ========================================
// SCREEN NAVIGATION
// ========================================

function showScreen(screenId) {

    screens.forEach(screen => {
        screen.hidden = true;
        screen.classList.remove("active");
    });

    const targetScreen = document.getElementById(screenId);

    targetScreen.hidden = false;
    targetScreen.classList.add("active");

    window.scrollTo(0, 0);
}

// ========================================
// SAVE SYSTEM
// ========================================

function saveGame() {

    try {

        localStorage.setItem(
            SAVE_KEY,
            JSON.stringify(gameState)
        );

        continueBtn.disabled = false;

    } catch (error) {

        console.warn("Unable to save game:", error);

    }

}

function loadGame() {

    try {

        const savedGame = localStorage.getItem(SAVE_KEY);

        if (!savedGame) {
            return false;
        }

        Object.assign(gameState, JSON.parse(savedGame));

        return true;

    } catch (error) {

        console.warn("Unable to load game:", error);

        return false;

    }

}

function checkSavedGame() {

    try {

        continueBtn.disabled =
            !localStorage.getItem(SAVE_KEY);

    } catch (error) {

        continueBtn.disabled = true;

    }

}

// ========================================
// TYPEWRITER EFFECT
// ========================================

function typeDialogue(text) {

    clearInterval(typingInterval);

    currentDialogue = text;
    dialogueText.textContent = "";

    let characterIndex = 0;

    isTyping = true;

    typingInterval = setInterval(() => {

        dialogueText.textContent =
            text.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex >= text.length) {

            clearInterval(typingInterval);

            isTyping = false;

        }

    }, 30);

}

function finishTyping() {

    clearInterval(typingInterval);

    dialogueText.textContent = currentDialogue;

    isTyping = false;

}

// ========================================
// DISPLAY DIALOGUE
// ========================================

function showDialogue() {

    const dialogue =
        chapterOneDialogue[gameState.dialogueIndex];

    if (!dialogue) {

        finishIntroduction();

        return;

    }

    speakerName.textContent = dialogue.speaker;

    typeDialogue(dialogue.text);

    saveGame();

}

function nextDialogue() {

    if (isTyping) {

        finishTyping();

        return;

    }

    if (gameState.introComplete) {

        return;

    }

    gameState.dialogueIndex++;

    showDialogue();

}

function finishIntroduction() {

    clearInterval(typingInterval);

    isTyping = false;

    gameState.introComplete = true;

    speakerName.textContent = "AbbyVG";

    dialogueText.textContent =
        "I should probably check what's beside the TV.";

    objectiveText.textContent =
        "Examine the mysterious object beside the television.";

    nextDialogueBtn.hidden = true;

    saveGame();

}

// ========================================
// NEW GAME
// ========================================

function startNewGame() {

    if (!continueBtn.disabled) {

        const confirmed = confirm(
            "Start a new game? Your existing progress will be erased."
        );

        if (!confirmed) {
            return;
        }

    }

    gameState.chapter = 1;
    gameState.dialogueIndex = 0;
    gameState.introComplete = false;
    gameState.inventory = [];

    nextDialogueBtn.hidden = false;

    document.getElementById("chapter-number").textContent =
        "CHAPTER 01";

    document.getElementById("chapter-title").textContent =
        "DO NOT REWIND";

    showScreen("chapter-intro");

}

// ========================================
// BEGIN CHAPTER
// ========================================

function beginChapter() {

    showScreen("game-screen");

    nextDialogueBtn.hidden = false;

    objectiveText.textContent =
        "Investigate the television.";

    showDialogue();

}

// ========================================
// CONTINUE GAME
// ========================================

function continueGame() {

    if (!loadGame()) {

        return;

    }

    showScreen("game-screen");

    updateSoundButton();

    if (gameState.introComplete) {

        finishIntroduction();

    } else {

        nextDialogueBtn.hidden = false;

        showDialogue();

    }

}

// ========================================
// SOUND CONTROL
// ========================================

function updateSoundButton() {

    soundBtn.textContent =
        gameState.soundEnabled ? "🔊" : "🔇";

    soundBtn.setAttribute(
        "aria-label",
        gameState.soundEnabled ? "Mute sound" : "Unmute sound"
    );

}

function toggleSound() {

    gameState.soundEnabled = !gameState.soundEnabled;

    updateSoundButton();

    saveGame();

}

// ========================================
// TEMPORARY INVENTORY AND JOURNAL
// ========================================

function openInventory() {

    if (gameState.inventory.length === 0) {

        alert("INVENTORY\n\nYou haven't collected anything yet.");

    } else {

        alert(
            "INVENTORY\n\n" +
            gameState.inventory.join("\n")
        );

    }

}

function openJournal() {

    alert(
        "ABBYVG'S JOURNAL\n\n" +
        "December 8, 2006\n" +
        "3:33 AM\n\n" +
        "The television turned itself on.\n" +
        "Something feels off."
    );

}

// ========================================
// RETURN TO MENU
// ========================================

function returnToMenu() {

    finishTyping();

    saveGame();

    showScreen("title-screen");

}

// ========================================
// EVENT LISTENERS
// ========================================

newGameBtn.addEventListener("click", startNewGame);

continueBtn.addEventListener("click", continueGame);

creditsBtn.addEventListener("click", () => {

    showScreen("credits-screen");

});

backBtn.addEventListener("click", () => {

    showScreen("title-screen");

});

beginChapterBtn.addEventListener("click", beginChapter);

nextDialogueBtn.addEventListener("click", nextDialogue);

soundBtn.addEventListener("click", toggleSound);

inventoryBtn.addEventListener("click", openInventory);

journalBtn.addEventListener("click", openJournal);

pauseBtn.addEventListener("click", returnToMenu);

// ========================================
// KEYBOARD SUPPORT
// ========================================

document.addEventListener("keydown", event => {

    const gameScreen =
        document.getElementById("game-screen");

    if (gameScreen.hidden) {
        return;
    }

    if (
        event.target instanceof HTMLElement &&
        event.target.closest("button, input, textarea, select")
    ) {
        return;
    }

    if (
        !event.repeat &&
        (event.key === "Enter" || event.code === "Space")
    ) {

        event.preventDefault();

        nextDialogue();

    }

    if (event.key === "Escape") {

        returnToMenu();

    }

});

// ========================================
// INITIALIZE GAME
// ========================================

checkSavedGame();

updateSoundButton();

showScreen("title-screen");



/* ========================================
   CHAPTER 01 - INTERACTIVE BEDROOM
======================================== */

const bedroomObjects = [

    {
        id: "television",
        label: "Television",
        x: 5,
        y: 31,
        width: 17.5,
        height: 32,
        dialogue: "That's weird. There's nothing but static. Maybe there's something wrong with the signal."
    },

    {
        id: "vhs",
        label: "Pink VHS Tape",
        x: 23,
        y: 55,
        width: 8,
        height: 7,
        dialogue: "Oh, it's pink! Wait... why does it have my name on it?"
    },

    {
        id: "computer",
        label: "Desktop Computer",
        x: 56,
        y: 35,
        width: 14,
        height: 19,
        dialogue: "My computer is on too? Okay, something is definitely off."
    },

    {
        id: "phone",
        label: "Flip Phone",
        x: 70.5,
        y: 46,
        width: 4.5,
        height: 9,
        dialogue: "No signal. Great. This is becoming a little too much like a horror movie."
    },

    {
        id: "window",
        label: "Window",
        x: 34,
        y: 7,
        width: 17,
        height: 44,
        dialogue: "It's unusually quiet outside. Not even the trees are moving."
    },

    {
        id: "door",
        label: "Bedroom Door",
        x: 84,
        y: 6,
        width: 16,
        height: 59,
        dialogue: "It's locked from the outside? Okay, that's slightly concerning."
    },

    {
        id: "poster",
        label: "Alien Poster",
        x: 68,
        y: 7,
        width: 11,
        height: 28,
        dialogue: "I still think it's ridiculous that people believe we're alone in the universe."
    },

    {
        id: "bed",
        label: "Bed",
        x: 45,
        y: 79,
        width: 35,
        height: 19,
        dialogue: "I could just go back to sleep and pretend none of this happened. Tempting."
    }

];

// ========================================
// CREATE HOTSPOTS
// ========================================

function renderBedroomHotspots() {

    const container =
        document.getElementById("interactive-objects");

    container.innerHTML = "";

    bedroomObjects.forEach(object => {

        const hotspot = document.createElement("button");

        hotspot.type = "button";
        hotspot.className = "hotspot";
        hotspot.id = "hotspot-" + object.id;

        hotspot.dataset.label = object.label;

        hotspot.setAttribute(
            "aria-label",
            object.label
        );

        hotspot.style.left = object.x + "%";
        hotspot.style.top = object.y + "%";
        hotspot.style.width = object.width + "%";
        hotspot.style.height = object.height + "%";

        hotspot.addEventListener("click", () => {

            inspectBedroomObject(object);

        });

        container.appendChild(hotspot);

    });

}

// ========================================
// INSPECT BEDROOM OBJECT
// ========================================

function inspectBedroomObject(object) {

    if (!gameState.introComplete) {
        return;
    }

    speakerName.textContent = "AbbyVG";
    if (object.id === "phone") {

    openPhone();

    return;

}
    if (object.id === "computer") {

    openComputer();

    return;

}

    if (object.id === "vhs") {

        collectVHSTape();
        return;

    }

    if (
    object.id === "television" &&
    gameState.messageRead
) {

    openFinalTransmission();

    return;

}

if (
    object.id === "television" &&
    gameState.inventory.includes("Pink VHS Tape")
) {

    openVHSPlayer();

    return;

}

    typeDialogue(object.dialogue);

}

// ========================================
// COLLECT PINK VHS TAPE
// ========================================

function collectVHSTape() {

    if (gameState.inventory.includes("Pink VHS Tape")) {

        typeDialogue(
            "PROPERTY OF ABBYVG. Recording date: December 8, 2026. Do not rewind."
        );

        return;

    }

    gameState.inventory.push("Pink VHS Tape");

    typeDialogue(
        "Oh, it's pink! Wait... why does it have my name on it?"
    );

    objectiveText.textContent =
        "Examine the VHS tape again or inspect the television.";

    saveGame();

}

// INITIALIZE BEDROOM

renderBedroomHotspots();



/* ========================================
   CHAPTER 01 - VHS PLAYBACK
======================================== */

const vhsPlayer = document.getElementById("vhs-player");
const vhsControls = document.getElementById("vhs-controls");
const vhsFootage = document.getElementById("vhs-footage");
const vhsCaption = document.getElementById("vhs-caption");
const tapeCounter = document.getElementById("tape-counter");

let vhsTimers = [];
let vhsCounterInterval = null;
let vhsSeconds = 0;

// ========================================
// RECORDING SCENES
// ========================================

const vhsScenes = [

    {
        duration: 3000,
        text: "SIGNAL DETECTED...",
        static: true
    },

    {
    duration: 7000,
    text: "CAM 04 — CONTAINMENT ROOM\nCLASSIFIED FOOTAGE",
    static: false,
    surveillance: true
},

    {
        duration: 5000,
        text: "DEPARTMENT OF\nEXTRATERRESTRIAL RESEARCH\n\nCLASSIFIED FOOTAGE",
        static: false
    },

    {
        duration: 5000,
        text: "SUBJECT IDENTIFIED:\nABBYVG\n\nTIMELINE STATUS: UNSTABLE",
        static: false
    },

    {
        duration: 5000,
        text: "AUTHORIZED ACCESS CODE:\n\n2006",
        static: false
    },

    {
        duration: 4000,
        text: "ABBYVG.\n\nWE FOUND YOU.",
        static: true
    }

];

// ========================================
// OPEN TELEVISION
// ========================================

function openVHSPlayer() {
    playStaticSound();

    vhsPlayer.hidden = false;
    vhsControls.hidden = false;

    speakerName.textContent = "AbbyVG";

    typeDialogue(
        "Okay, let's see what's actually on this tape."
    );

    objectiveText.textContent =
        "Watch the mysterious recording.";

    playVHS();

}

// ========================================
// CLEAR PLAYBACK TIMERS
// ========================================

function stopVHS() {

    vhsTimers.forEach(timer => clearTimeout(timer));

    vhsTimers = [];

    clearInterval(vhsCounterInterval);

}

// ========================================
// PLAY RECORDING
// ========================================

function playVHS() {

    stopVHS();

    vhsSeconds = 0;
    tapeCounter.textContent = "00:00:00";

    let delay = 0;

    vhsCounterInterval = setInterval(() => {

        vhsSeconds++;

        const minutes =
            String(Math.floor(vhsSeconds / 60))
                .padStart(2, "0");

        const seconds =
            String(vhsSeconds % 60)
                .padStart(2, "0");

        tapeCounter.textContent =
            "00:" + minutes + ":" + seconds;

    }, 1000);

    vhsScenes.forEach(scene => {

        const timer = setTimeout(() => {

            vhsFootage.classList.toggle(
                "static",
                scene.static
            );
            vhsFootage.classList.toggle(
    "surveillance",
    scene.surveillance === true
);

document.getElementById("crt-display")
    .classList.toggle(
        "surveillance-active",
        scene.surveillance === true
    );
            vhsCaption.textContent = scene.text;

        }, delay);

        vhsTimers.push(timer);

        delay += scene.duration;

    });

    vhsTimers.push(
        setTimeout(finishVHS, delay)
    );

}

// ========================================
// RECORDING COMPLETE
// ========================================

function finishVHS() {

    stopVHS();

    vhsFootage.classList.remove("static", "surveillance");

document.getElementById("crt-display")
    .classList.remove("surveillance-active");

    vhsCaption.textContent =
        "END OF RECORDING\n\nACCESS CODE: 2006";

    gameState.vhsWatched = true;

    if (!gameState.inventory.includes("Access Code: 2006")) {

        gameState.inventory.push(
            "Access Code: 2006"
        );

    }

    speakerName.textContent = "AbbyVG";

    typeDialogue(
        "Wait... how do they know my name? And what's with that access code?"
    );

    objectiveText.textContent =
        "Use the access code on the desktop computer.";

    saveGame();

}

// ========================================
// RETURN TO BEDROOM
// ========================================

function closeVHSPlayer() {

    stopVHS();

    vhsPlayer.hidden = true;
    vhsControls.hidden = true;

    if (gameState.vhsWatched) {

        objectiveText.textContent =
            "Use the access code on the desktop computer.";

        typeDialogue(
            "Maybe that code is for my computer."
        );

    } else {

        objectiveText.textContent =
            "Finish watching the pink VHS tape.";

        typeDialogue(
            "I should probably finish watching that recording."
        );

    }

}

document.getElementById("vhs-replay-btn")
    .addEventListener("click", playVHS);

document.getElementById("vhs-return-btn")
    .addEventListener("click", closeVHSPlayer);

// Reset VHS progress when starting a new game.

newGameBtn.addEventListener("click", () => {

    if (
        !document.getElementById("chapter-intro").hidden
    ) {
        gameState.vhsWatched = false;
        saveGame();
    }

});

// Stop playback when returning to the menu.

pauseBtn.addEventListener("click", () => {

    if (!vhsPlayer.hidden) {
        closeVHSPlayer();
        finishTyping();
    }

});


/* ========================================
   COMPUTER PASSWORD PUZZLE
======================================== */

const computerOverlay =
    document.getElementById("computer-overlay");

const computerLogin =
    document.getElementById("computer-login");

const classifiedDocument =
    document.getElementById("classified-document");

const computerPassword =
    document.getElementById("computer-password");

const loginError =
    document.getElementById("login-error");

function openComputer() {

    if (!gameState.vhsWatched) {

        typeDialogue(
            "It's asking for an access code. Weird. I don't remember setting one."
        );

        return;

    }

    computerOverlay.hidden = false;

    computerPassword.value = "";
    loginError.textContent = "";

    if (gameState.computerUnlocked) {

        computerLogin.hidden = true;
        classifiedDocument.hidden = false;

    } else {

        computerLogin.hidden = false;
        classifiedDocument.hidden = true;

    }

}

function unlockComputer() {

    const password =
        computerPassword.value.trim();

    if (password !== "2006") {

        loginError.textContent =
            "Incorrect access code. Try again.";

        computerPassword.value = "";

        computerPassword.focus();

        return;

    }

    gameState.computerUnlocked = true;
    playSuccessSound();

    computerLogin.hidden = true;
    classifiedDocument.hidden = false;

    saveGame();

}

function closeComputer() {

    computerOverlay.hidden = true;

    if (gameState.documentRead) {

        objectiveText.textContent =
            "Check your flip phone.";

    }

}

function finishReadingDocument() {
    if (!gameState.documentRead) {
    playSMSSound();
}

    gameState.documentRead = true;
    updatePhoneNotification();

    closeComputer();

    speakerName.textContent = "AbbyVG";

    typeDialogue(
        "Exceptionally high intelligence? Well, at least they got that right. But seriously, who's trying to contact me?"
    );

    objectiveText.textContent =
        "Your phone just received a message. Check it.";

    saveGame();

}

document.getElementById("computer-unlock-btn")
    .addEventListener("click", unlockComputer);

document.getElementById("computer-close-btn")
    .addEventListener("click", closeComputer);

document.getElementById("document-done-btn")
    .addEventListener("click", finishReadingDocument);

computerPassword.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        event.preventDefault();

        unlockComputer();

    }

});

// Reset computer progress for a new game.

newGameBtn.addEventListener("click", () => {

    if (
        !document.getElementById("chapter-intro").hidden
    ) {

        gameState.computerUnlocked = false;
        gameState.documentRead = false;

        computerOverlay.hidden = true;

        saveGame();

    }

});


/* ========================================
   MYSTERIOUS SMS
======================================== */

const phoneOverlay =
    document.getElementById("phone-overlay");

function openPhone() {

    if (!gameState.documentRead) {

        typeDialogue(
            "Still no signal. Weird."
        );

        return;

    }

    phoneOverlay.hidden = false;

}

function closePhone() {

    phoneOverlay.hidden = true;

}

function readMessage() {

    gameState.messageRead = true;

    closePhone();

    updatePhoneNotification();

    speakerName.textContent = "AbbyVG";

    typeDialogue(
        "Okay, that's oddly specific. Who is this? I guess I'm watching the TV again."
    );

    objectiveText.textContent =
        "Check the television one last time.";

    saveGame();

}

function updatePhoneNotification() {

    const phoneHotspot =
        document.getElementById("hotspot-phone");

    if (!phoneHotspot) {
        return;
    }

    phoneHotspot.classList.toggle(
        "incoming-message",
        Boolean(
            gameState.documentRead &&
            !gameState.messageRead
        )
    );

}

document.getElementById("phone-close-btn")
    .addEventListener("click", closePhone);

document.getElementById("phone-read-btn")
    .addEventListener("click", readMessage);

newGameBtn.addEventListener("click", () => {

    if (
        !document.getElementById("chapter-intro").hidden
    ) {

        gameState.messageRead = false;

        phoneOverlay.hidden = true;

        updatePhoneNotification();

        saveGame();

    }

});

continueBtn.addEventListener(
    "click",
    updatePhoneNotification
);

updatePhoneNotification();



/* ========================================
   FINAL TRANSMISSION
======================================== */

let finalTransmissionActive = false;

const finalScenes = [

    {
        duration: 2500,
        text: "INCOMING TRANSMISSION..."
    },

    {
        duration: 3500,
        text: "ESTABLISHING CONTACT\nACROSS TIMELINES..."
    },

    {
        duration: 3500,
        text: "SUBJECT: ABBYVG\n\nCONNECTION SUCCESSFUL."
    },

    {
        duration: 3500,
        text: "DECRYPTING ENTITY IDENTITY..."
    },

    {
        duration: 5000,
        text: "ENTITY IDENTIFIED:\n\nCHADLEY MARIÉ"
    }

];

function openFinalTransmission() {
    playStaticSound();

    stopVHS();

    finalTransmissionActive = true;

    vhsPlayer.hidden = false;
    vhsControls.hidden = true;

    vhsFootage.classList.remove(
        "surveillance",
        "static"
    );

    document.getElementById("crt-display")
        .classList.remove("surveillance-active");

    vhsCaption.textContent = "";
    tapeCounter.textContent = "00:00:00";

    objectiveText.textContent =
        "Establish first contact.";

    speakerName.textContent = "AbbyVG";

    typeDialogue(
        "Okay, whoever you are. Let's see what you've got."
    );

    let delay = 0;

    finalScenes.forEach((scene, index) => {

        vhsTimers.push(

            setTimeout(() => {

                vhsCaption.textContent = scene.text;

                vhsFootage.classList.toggle(
                    "static",
                    index === 0 || index === 3
                );

                if (index === 4) {

                    typeDialogue(
                        "Wait... CHAD?! Naman ehh. Of course it's you."
                    );

                }

            }, delay)

        );

        delay += scene.duration;

    });

    vhsTimers.push(
        setTimeout(finishFinalTransmission, delay)
    );

}

function finishFinalTransmission() {
    startAmbience("romantic");

    stopVHS();

    finishTyping();

    vhsPlayer.hidden = true;
    vhsControls.hidden = true;

    finalTransmissionActive = false;

    gameState.completed = true;

    saveGame();

    showScreen("ending-screen");

}

document.getElementById("ending-menu-btn")
    .addEventListener("click", () => {

        showScreen("title-screen");

    });

/* RESTORE THE CORRECT SAVED OBJECTIVE */

function restoreObjective() {

    if (!gameState.introComplete) {

        objectiveText.textContent =
            "Investigate the television.";

    } else if (gameState.messageRead) {

        objectiveText.textContent =
            "Check the television one last time.";

    } else if (gameState.documentRead) {

        objectiveText.textContent =
            "Your phone just received a message. Check it.";

    } else if (gameState.vhsWatched) {

        objectiveText.textContent =
            "Use the access code on the desktop computer.";

    } else if (
        gameState.inventory.includes("Pink VHS Tape")
    ) {

        objectiveText.textContent =
            "Play the pink VHS tape.";

    } else {

        objectiveText.textContent =
            "Examine the mysterious object beside the television.";

    }

}

continueBtn.addEventListener("click", () => {

    if (gameState.completed) {

        showScreen("ending-screen");

    } else {

        restoreObjective();

    }

});

newGameBtn.addEventListener("click", () => {

    if (
        !document.getElementById("chapter-intro").hidden
    ) {

        stopVHS();

        gameState.completed = false;
        finalTransmissionActive = false;

        vhsPlayer.hidden = true;
        vhsControls.hidden = true;

        saveGame();

    }

});

pauseBtn.addEventListener("click", () => {

    stopVHS();

    finalTransmissionActive = false;

    restoreObjective();

});



/* ========================================
   THE PINK VHS - SOUND ENGINE
======================================== */

let audioContext = null;
let ambientNodes = [];
let ambientGain = null;
let activeAmbience = null;

// INITIALIZE AUDIO

function initializeAudio() {

    if (!audioContext) {

        const AudioContext =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContext) {
            return false;
        }

        audioContext = new AudioContext();

    }

    if (audioContext.state === "suspended") {
        audioContext.resume().catch(() => {});
    }

    return true;

}

// RETRO SOUND EFFECTS

function playTone(
    frequency,
    duration = 0.15,
    volume = 0.04,
    wave = "sine",
    delay = 0
) {

    if (!gameState.soundEnabled) return;
    if (!initializeAudio()) return;

    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();

    const start =
        audioContext.currentTime + delay;

    oscillator.type = wave;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.001, start);

    gain.gain.exponentialRampToValueAtTime(
        volume,
        start + 0.02
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        start + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);

    oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
    };

}

// BUTTON CLICK

function playClickSound() {

    playTone(650, 0.08, 0.025, "sine");

}

// COMPUTER SUCCESS SOUND

function playSuccessSound() {

    playTone(523.25, 0.25, 0.04);
    playTone(659.25, 0.25, 0.04, "sine", 0.15);
    playTone(783.99, 0.4, 0.04, "sine", 0.30);

}

// RETRO SMS NOTIFICATION

function playSMSSound() {

    playTone(880, 0.15, 0.05, "square");
    playTone(1046.5, 0.15, 0.05, "square", 0.20);
    playTone(880, 0.15, 0.05, "square", 0.40);

}

// VHS STATIC

function playStaticSound() {

    if (!gameState.soundEnabled) return;
    if (!initializeAudio()) return;

    const duration = 0.6;

    const buffer = audioContext.createBuffer(
        1,
        audioContext.sampleRate * duration,
        audioContext.sampleRate
    );

    const data = buffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {

        data[i] = Math.random() * 2 - 1;

    }

    const source =
        audioContext.createBufferSource();

    const gain =
        audioContext.createGain();

    source.buffer = buffer;

    gain.gain.value = 0.045;

    source.connect(gain);
    gain.connect(audioContext.destination);

    source.start();

    source.onended = () => {
        source.disconnect();
        gain.disconnect();
    };

}

// STOP BACKGROUND AMBIENCE

function stopAmbience() {

    if (audioContext && ambientGain) {

        const now = audioContext.currentTime;

        ambientGain.gain.cancelScheduledValues(now);

        ambientGain.gain.setTargetAtTime(
            0,
            now,
            0.1
        );

    }

    ambientNodes.forEach(node => {

        try {
            node.stop(
                audioContext.currentTime + 0.5
            );
        } catch (error) {}

    });

    ambientNodes = [];
    ambientGain = null;
    activeAmbience = null;

}

// START BACKGROUND AMBIENCE

function startAmbience(mode = "horror") {

    if (!gameState.soundEnabled) return;
    if (!initializeAudio()) return;

    if (activeAmbience === mode) return;

    stopAmbience();

    activeAmbience = mode;

    const frequencies = mode === "romantic"
        ? [130.81, 164.81, 196, 261.63]
        : [55, 82.4, 110.5];

    const masterGain =
        audioContext.createGain();

    ambientGain = masterGain;

    masterGain.gain.value = 0;

    masterGain.connect(
        audioContext.destination
    );

    frequencies.forEach(frequency => {

        const oscillator =
            audioContext.createOscillator();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        const voiceGain =
            audioContext.createGain();

        voiceGain.gain.value =
            1 / frequencies.length;

        oscillator.connect(voiceGain);
        voiceGain.connect(masterGain);

        oscillator.start();

        oscillator.onended = () => {
            oscillator.disconnect();
            voiceGain.disconnect();
        };

        ambientNodes.push(oscillator);

    });

    const volume =
        mode === "romantic" ? 0.035 : 0.055;

    masterGain.gain.setTargetAtTime(
        volume,
        audioContext.currentTime,
        0.8
    );

}

// SOUND BUTTON

soundBtn.addEventListener("click", () => {

    if (gameState.soundEnabled) {

        startAmbience("horror");

    } else {

        stopAmbience();

    }

});

// BUTTON SOUND EFFECTS

document.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (button && !button.disabled) {

        playClickSound();

    }

});

// GAME AUDIO

newGameBtn.addEventListener("click", () => {

    if (!document.getElementById("chapter-intro").hidden) {

        startAmbience("horror");

    }

});

beginChapterBtn.addEventListener("click", () => {

    startAmbience("horror");

});

continueBtn.addEventListener("click", () => {

    startAmbience(
        gameState.completed
            ? "romantic"
            : "horror"
    );

});

document.getElementById("ending-menu-btn")
    .addEventListener("click", () => {

        startAmbience("horror");

    });
