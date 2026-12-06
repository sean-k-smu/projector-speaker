// Author: Ben Anderson (A00473343)
// Purpose: This file condenses the text to speech functionality so it can be
//          imported to each page with minimal code.

let currentUtterance = null;

/**
 * Speak text from the beginning. 
 * If speech is already happening, it restarts the speech.
 */
function speak(text) {
  stop(); // ensure no overlapping speech

  currentUtterance = new SpeechSynthesisUtterance(text);

  // Tuning
  currentUtterance.pitch = 1.15;
  currentUtterance.rate = 0.95;
  currentUtterance.volume = 1;

  // Voice preference
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v =>
    (v.name.toLowerCase().includes("female") || v.name.toLowerCase().includes("samantha")) &&
    v.lang.startsWith("en")
  );

  if (preferred) {
    currentUtterance.voice = preferred;
  }

  //window.speechSynthesis.speak(currentUtterance);

  //currentUtterance.onend = () => {
    //currentUtterance = null;
  //};
  currentUtterance.onstart = () => {
    window.dispatchEvent(
        new CustomEvent("speechstatechange", {
            detail: { speaking: true }
        })
    );
};

currentUtterance.onend = () => {
    currentUtterance = null;

    window.dispatchEvent(
        new CustomEvent("speechstatechange", {
            detail: { speaking: false }
        })
    );
};

currentUtterance.onerror = () => {
    currentUtterance = null;

    window.dispatchEvent(
        new CustomEvent("speechstatechange", {
            detail: { speaking: false }
        })
    );
};

window.speechSynthesis.speak(currentUtterance);
}

/**
 * Stop any currently playing speech immediately.
 */
/**function stop() {
  window.speechSynthesis.cancel();
  currentUtterance = null;
}*/
// Added by Ornella Ingrid Uwayo A00466302 to make the sound stop when closing the modal
function stop() {
    window.speechSynthesis.cancel();
    currentUtterance = null;

    window.dispatchEvent(
        new CustomEvent("speechstatechange", {
            detail: { speaking: false }
        })
    );
}

/**
 * Returns true while the browser is currently speaking.
 */
function isSpeaking() {
  return window.speechSynthesis.speaking;
}

/**
 * Toggle speech:
 * - If not speaking → start speaking from beginning
 * - If speaking → stop immediately
 */
// Added by Ornella Ingrid Uwayo A00466302 to make the sound stop when closing the modal
function toggleSpeak(text) {
  if (isSpeaking()) {
    stop();
  } else {
    speak(text);
  }
}

export default {
  speak,
  stop,
  toggleSpeak,
  isSpeaking
}; 