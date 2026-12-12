let voices = [];
function loadVoices() { voices = window.speechSynthesis.getVoices(); }
window.speechSynthesis.onvoiceschanged = loadVoices; loadVoices();

window.onload = function() {
  const welcome = new SpeechSynthesisUtterance("How can I help you");
  welcome.lang = 'en-US';
  welcome.voice = voices.find(v => v.name.includes('Female') || v.lang === 'en-US') || voices[0];
  welcome.rate = 0.9;
  welcome.pitch = 1.3;
  window.speechSynthesis.speak(welcome);
}

function speakWord() {
  const input = document.getElementById('wordInput');
  const word = input.value.trim();
  if(word === "") { alert("Please type a word first!"); return; }

  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(word);
  speech.lang = 'en-US';
  speech.voice = voices.find(v => v.name.includes('Female') || v.lang === 'en-US') || voices[0];
  speech.rate = 0.9; speech.pitch = 1.3; speech.volume = 1;
  window.speechSynthesis.speak(speech);
}

document.getElementById('speakBtn').addEventListener('click', function() {
    const word = document.getElementById('wordInput').value;
    if(word === "") {
        alert("Please type a word first!");
        return;
    }
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US'; 
    speechSynthesis.speak(utterance);
});

document.getElementById('wordInput').addEventListener('keypress', function(e) {
  if(e.key === 'Enter') { speakWord(); }
});