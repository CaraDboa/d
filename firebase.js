// Carrega Firebase (VERSÃO COMPATÍVEL COM GITHUB PAGES)
document.write('<script src="https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js"></script>');
document.write('<script src="https://www.gstatic.com/firebasejs/8.10.0/firebase-database.js"></script>');

// CONFIG DO FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyAn9vuITC55rf80USuh5o-es_xgP1WMXRk",
  authDomain: "horarios-eetepa.firebaseapp.com",
  databaseURL: "https://horarios-eetepa-default-rtdb.firebaseio.com",
  projectId: "horarios-eetepa",
  storageBucket: "horarios-eetepa.firebasestorage.app",
  messagingSenderId: "365220635460",
  appId: "1:365220635460:web:5e277a7551c08ea5eded11"
};

// INICIA O FIREBASE
firebase.initializeApp(firebaseConfig);

// TORNA GLOBAL
window.db = firebase.database();

// DEBUG
console.log("🔥 Firebase carregado:", window.db);