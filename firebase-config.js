// Firebase-Zugang für das gemeinsame Spiel (zwei Handys, ein Spielstand).
//
// So füllst du die Datei aus:
// 1. In der Firebase-Konsole: Projekteinstellungen → „Meine Apps“ → Web-App (</>) → „SDK-Einrichtung und -Konfiguration“ → „Konfiguration“.
// 2. Dort steht ein Block "const firebaseConfig = { apiKey: ..., authDomain: ..., databaseURL: ..., ... };"
// 3. Den Teil in den geschweiften Klammern { ... } unten zwischen die Klammern von window.FIREBASE_CONFIG kopieren.
//    Wichtig: Die Zeile "databaseURL" muss dabei sein.
//
// Diese Werte sind kein Passwort: Bei Web-Apps stehen sie immer offen im Code.
// Geschützt wird die Datenbank über die Regeln aus firebase-regeln.json.
//
// Solange hier null steht, ist das gemeinsame Spiel aus und die App zeigt „noch nicht eingerichtet“.

window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAr7ebxQ9IN-rYTC-QU2R95sJmWVqarsDY",
  authDomain: "tischtennis-2846b.firebaseapp.com",
  databaseURL: "https://tischtennis-2846b-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "tischtennis-2846b",
  storageBucket: "tischtennis-2846b.firebasestorage.app",
  messagingSenderId: "493509566670",
  appId: "1:493509566670:web:b5334264122911e44df09f"
};

// Beispiel, wie es danach aussieht (Werte sind Platzhalter):
// window.FIREBASE_CONFIG = {
//   apiKey: "…",
//   authDomain: "dein-projekt.firebaseapp.com",
//   databaseURL: "https://dein-projekt-default-rtdb.europe-west1.firebasedatabase.app",
//   projectId: "dein-projekt",
//   storageBucket: "dein-projekt.appspot.com",
//   messagingSenderId: "…",
//   appId: "…"
// };
