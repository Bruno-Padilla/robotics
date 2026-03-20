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
        name: "Hand Car",
        description: "Hand Gesture Controlled Car",
        video: "https://www.youtube.com/embed/52dirQFlUns",
        notes: "",
        functionality: [
            "Tilt your open, upside-down hand, pointing upwards and forwards, to move the car forwards.",
            "Tilt your open, upside-down hand, pointing downwards and backwards, to move the car backwards.",
            "Tilt your open hand to the left, with your palm facing leftwards, to move the car sideways to the left.",
            "Tilt your open hand to the right, with your palm facing lefttwards, to move the car sideways to the right.",
            "Draw clockwise circles with your hand to spin the car to the right on its own axis.",
            "Draw coundualterclockwise circles with your hand to spin the car to the left on its own axis.",
            "Keep your open, upside-down hand perfectly still to stop the car.",
        ],
        technologies: "ESP-NOW protocol intercommunicates the two ESP-32 modules.",
        components: [
            { qty: 2, name: "ESP-32 modules", price: "$398", link: "https://www.steren.com.mx/placa-de-programacion-tipo-esp32.html" },
            { qty: 1, name: "MPU-6050 module (3 axis acelerometer)", price: "$189", link: "https://www.amazon.com.mx/M%C3%B3dulo-MPU-6050-MPU6050-Aceler%C3%B3metro-Convertidor/dp/B0BS113VZM" },
            { qty: 1, name: "4 Omnidirectional wheels + 4 DC motors", price: "$349", link: "https://www.amazon.com.mx/DWWTKL-bricolaje-omnidireccionales-autom%C3%B3vil-accesorio/dp/B0CBJJM1KQ" },
            { qty: 2, name: "L298N modules (motor controllers)", price: "$196", link: "https://www.amazon.com.mx/THJOPOKEEL-Driver-m%C3%B3dulo-Puente-Arduino/dp/B0D59RGW5K/ref=sr_1_1_sspa" },
            { qty: 1, name: "4 18650 batteries (3.7v) + Charger", price: "$399", link: "https://www.amazon.com.mx/REDLIZARD-Cargador-Baterias-Pilas-18650/dp/B0D43SD1DW/ref=sr_1_7" },
            { qty: 1, name: "18650 batteries dual socket", price: "$50", link: "https://www.amazon.com.mx/UNIT-ELECTRONICS-Porta-18650-Pilas/dp/B09MRFWX1J/ref=sr_1_28" },
            { qty: 1, name: "18650 batteries single socket", price: "$50", link: "https://www.amazon.com.mx/UNIT-ELECTRONICS-Porta-18650-Pilas/dp/B09MRF4QF1/ref=sr_1_28" },
            { qty: 2, name: "On/Off switches", price: "$38", link: "https://www.steren.com.mx/switch-de-balancin-de-1-polo-1-tiro-2-posiciones.html" },
            { qty: "Many", name: "Jumpers", price: "$139", link: "https://www.amazon.com.mx/MV-Cables-Jumpers-Multicolor-Protoboard/dp/B094YR75SS" },
            { qty: 2, name: "MDF wood sheets (12cm x 18cm)", price: null, link: "" },
        ],
        totalCost: "$1,808",
    });
}

//addProjectToFireStore();