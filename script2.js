// ----- SÉLECTION ----- // section sélection des éléments
const voiceBtn = document.getElementById('voice-btn'); // bouton micro
const searchInput = document.getElementById('search-input'); // champ recherche
const popup = document.getElementById('popup'); // popup message

// ----- POPUP ----- // section popup
function showPopup(message) { // fonction affichage popup
  popup.textContent = message; // texte du popup
  popup.classList.add('show'); // affiche popup

  setTimeout(() => { // délai
    popup.classList.remove('show'); // cache popup
  }, 2000); // durée 2 secondes
} // fin fonction popup


// ----- RECONNAISSANCE VOCALE ----- // section reconnaissance vocale
if ('webkitSpeechRecognition' in window) { // vérifie compatibilité
  const recognition = new webkitSpeechRecognition(); // instance reconnaissance
  recognition.lang = 'fr-FR'; // langue française
  recognition.continuous = false; // écoute unique
  recognition.interimResults = false; // pas de résultats intermédiaires

  voiceBtn.addEventListener('click', () => { // clic bouton micro
    recognition.start(); // démarrage écoute
    showPopup("Parlez… "); // message utilisateur
  }); // fin event click

  recognition.onresult = event => { // résultat vocal
    const transcript = event.results[0][0].transcript; // texte reconnu
    searchInput.value = transcript; // injecte texte dans input
    showPopup("Recherche détectée !"); // confirmation
  }; // fin onresult

  recognition.onerror = () => { // erreur micro
    showPopup("Erreur micro"); // message erreur
  }; // fin onerror
} else { // navigateur non compatible
  console.warn("Reconnaissance vocale non supportée"); // avertissement console
}) // FIN — ligne conservée telle quelle
