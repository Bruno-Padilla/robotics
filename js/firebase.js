/* - - - - - IMPORTS - - - - - */
// Firebase (the web app)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";

// Firestore (the database)
import { getFirestore, addDoc, collection } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";



/* - - - - - FIREBASE CONFIG (the web app) - - - - - */
const firebaseConfig = {
    apiKey: "AIzaSyBr99FDGOuz8WfW7_dcQzG-qZP88nsGaSs",
    authDomain: "robotics-firebase-portfolio.firebaseapp.com",
    projectId: "robotics-firebase-portfolio",
    storageBucket: "robotics-firebase-portfolio.firebasestorage.app",
    messagingSenderId: "105432083964",
    appId: "1:105432083964:web:f65c3435de2977a3fad679"
};

const app = initializeApp(firebaseConfig);



/* - - - - - FIRESTORE CONFIG (the database) - - - - - */
export const db = getFirestore(app);



/* - - - - - FUNCTIONS - - - - - */
// Add a new project to Firestore
function addProjectToFireStore() {
    const collectionId = "projects";

    addDoc(collection(db, collectionId), {
        name: "",
        description: "",
        video: "https://www.youtube.com/embed/1234567890",
        notes: "",
        functionality: [
            "",
        ],
        technologies: "",
        components: [
            { qty: null, name: "", price: "$", link: "" },
        ],
        totalCost: "$"
    });
}

//addProjectToFireStore();
