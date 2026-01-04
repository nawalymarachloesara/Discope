

// ===============================
// SÉLECTION DES ÉLÉMENTS DU DOM
// ===============================

const voiceBtn = document.getElementById('voice-btn');        // Bouton pour lancer la reconnaissance vocale
const searchInput = document.getElementById('search-input'); // Champ de recherche texte
const popup = document.getElementById('popup');              // Élément popup pour afficher les messages


// ===============================
// GESTION DU POPUP
// ===============================

function showPopup(message) {        // Fonction pour afficher un message temporaire
  popup.textContent = message;       // Texte du popup
  popup.classList.add('show');        // Ajout de la classe pour afficher le popup

  setTimeout(() => {                 // Masquage automatique après 2 secondes
    popup.classList.remove('show');  // Retire la classe d'affichage
  }, 2000);
}


// ===============================
// RECONNAISSANCE VOCALE
// ===============================

let recognition; // Variable qui contiendra l'objet de reconnaissance vocale

if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition; // Compatibilité navigateurs
  recognition = new SpeechRecognition(); // Création de l'instance

  recognition.lang = 'fr-FR';        // Langue française
  recognition.continuous = false;    // Une seule phrase écoutée
  recognition.interimResults = false;// Pas de résultats intermédiaires

  voiceBtn.addEventListener('click', () => { // Clic sur le bouton micro
    recognition.start();             // Démarrage de l'écoute
    showPopup('Parlez…');             // Message utilisateur
  });

  recognition.onresult = event => {  // Quand une phrase est reconnue
    const transcript = event.results[0][0].transcript; // Texte reconnu
    searchInput.value = transcript;  // Insertion dans le champ de recherche
    showPopup('Recherche détectée !');// Confirmation visuelle
  };

  recognition.onerror = () => {      // En cas d'erreur micro
    showPopup('Erreur micro');        // Message d'erreur
  };

} else {
  console.warn('Reconnaissance vocale non supportée'); // Navigateur incompatible
}


// ===============================
// BOUTONS FAVORIS & ALERTE
// ===============================

const favBtn = document.querySelector('.fav-btn');   // Bouton favoris
const alertBtn = document.querySelector('.alert-btn');// Bouton alerte

// Fonction pour activer/désactiver un bouton
function toggle(btn, active, textActive, textInactive) {
  btn.classList.toggle(active); // Ajoute ou enlève la classe active

  btn.textContent = btn.classList.contains(active)
    ? textActive                // Texte si actif
    : textInactive;             // Texte si inactif

  return btn.classList.contains(active); // Retourne l'état (true / false)
}


// ===============================
// FAVORIS
// ===============================

favBtn.addEventListener('click', () => { // Clic sur favoris
  const isActive = toggle(
    favBtn,
    'active',
    'Ajouter aux Favoris ♥',
    'Ajouter aux Favoris'
  );

  if (isActive) {
    showPopup('Ajouté aux favoris !');   // Message ajout
  } else {
    showPopup('Retiré des favoris !');  // Message retrait
  }
});


// ===============================
// ALERTE
// ===============================

alertBtn.addEventListener('click', () => { // Clic sur alerte
  const isActive = toggle(
    alertBtn,
    'active',
    'Créer une alerte 🔔',
    'Créer une alerte'
  );

  if (isActive) {
    showPopup('Alerte créée !');         // Message création
  } else {
    showPopup('Alerte retirée !');       // Message suppression
  }
});


// ===============================
// CARROUSEL D'IMAGES
// ===============================

document.querySelectorAll('.arrow').forEach(btn => { // Sélection des flèches
  btn.addEventListener('click', () => {               // Clic sur une flèche
    const c = document.getElementById(btn.dataset.target); // Carrousel ciblé

    c.scrollBy({
      left: btn.classList.contains('left') ? -250 : 250, // Direction du scroll
      behavior: 'smooth'                                // Animation fluide
    });
  });
});
