// ----- SÉLECTION -----
const voiceBtn = document.getElementById('voice-btn');
const searchInput = document.getElementById('search-input');
const popup = document.getElementById('popup');

// ----- POPUP -----
function showPopup(message) {
  popup.textContent = message;
  popup.classList.add('show');

  setTimeout(() => {
    popup.classList.remove('show');
  }, 2000);
}


// ----- RECONNAISSANCE VOCALE -----
if ('webkitSpeechRecognition' in window) {
  const recognition = new webkitSpeechRecognition();
  recognition.lang = 'fr-FR';
  recognition.continuous = false;
  recognition.interimResults = false;

  voiceBtn.addEventListener('click', () => {
    recognition.start();
    showPopup("Parlez… ");
  });

  recognition.onresult = event => {
    const transcript = event.results[0][0].transcript;
    searchInput.value = transcript;
    showPopup("Recherche détectée !");
  };

  recognition.onerror = () => {
    showPopup("Erreur micro");
  };
} else {
  console.warn("Reconnaissance vocale non supportée");
}
