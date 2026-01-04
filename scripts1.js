/*!
* Start Bootstrap - Freelancer v7.0.7 (https://startbootstrap.com/theme/freelancer)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-freelancer/blob/master/LICENSE)
*/
//
// Scripts
//

window.addEventListener('DOMContentLoaded', event => { // Exécute le script une fois le DOM entièrement chargé

  // ----- SÉLECTION -----
  const voiceBtn = document.getElementById('voice-btn'); // Bouton pour activer la reconnaissance vocale
  const searchInput = document.getElementById('search-input'); // Champ de recherche texte
  const popup = document.getElementById('popup'); // Élément popup pour afficher des messages

  // ----- POPUP -----
  function showPopup(message) { // Fonction pour afficher un message temporaire
    popup.textContent = message; // Change le texte du popup
    popup.classList.add('show'); // Affiche le popup via une classe CSS

    setTimeout(() => { // Temporisation
      popup.classList.remove('show'); // Cache le popup après 2 secondes
    }, 2000);
  }

  // ----- RECONNAISSANCE VOCALE -----
  if ('webkitSpeechRecognition' in window) { // Vérifie si le navigateur supporte la reconnaissance vocale
    const recognition = new webkitSpeechRecognition(); // Création de l’objet de reconnaissance vocale
    recognition.lang = 'fr-FR'; // Langue française
    recognition.continuous = false; // Arrêt automatique après une phrase
    recognition.interimResults = false; // Résultats finaux uniquement

    voiceBtn.addEventListener('click', () => { // Événement au clic sur le bouton micro
      recognition.start(); // Démarre l’écoute du micro
      showPopup("Parlez… "); // Affiche un message d’invite
    });

    recognition.onresult = event => { // Résultat de la reconnaissance vocale
      const transcript = event.results[0][0].transcript; // Texte reconnu
      searchInput.value = transcript; // Remplit la barre de recherche
      showPopup("Recherche détectée !"); // Confirmation utilisateur
    };

    recognition.onerror = () => { // Gestion des erreurs micro
      showPopup("Erreur micro"); // Message d’erreur
    };
  } else {
    console.warn("Reconnaissance vocale non supportée"); // Message console si non supporté
  }

  // Shrink the navbar
  navbarShrink(); // Réduit la navbar au chargement si nécessaire

  // Shrink the navbar when page is scrolled
  document.addEventListener('scroll', navbarShrink); // Réduit la navbar au scroll

  // Activate Bootstrap scrollspy on the main nav element
  const mainNav = document.body.querySelector('#mainNav'); // Sélection de la barre de navigation principale
  if (mainNav) {
    new bootstrap.ScrollSpy(document.body, { // Activation du scrollspy Bootstrap
      target: '#mainNav', // Élément à synchroniser
      rootMargin: '0px 0px -40%', // Marge de déclenchement
    });
  };

  // Collapse responsive navbar when toggler is visible
  const navbarToggler = document.body.querySelector('.navbar-toggler'); // Bouton menu mobile
  const responsiveNavItems = [].slice.call(
    document.querySelectorAll('#navbarResponsive .nav-link') // Liens du menu responsive
  );
  responsiveNavItems.map(function (responsiveNavItem) {
    responsiveNavItem.addEventListener('click', () => { // Clic sur un lien du menu
      if (window.getComputedStyle(navbarToggler).display !== 'none') { // Vérifie si le menu mobile est visible
        navbarToggler.click(); // Ferme le menu après le clic
      }
    });
  });

}); // Fin de l’événement DOMContentLoaded
