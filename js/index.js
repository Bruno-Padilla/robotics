/* - - - - - IMPORTS - - - - - */
// Firestore (the database)
import {collection, getDocs } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
import { db } from "./firebase.js";

// Text utilities
import { toKebabCase } from "./textUtils.js";



/* - - - - - INIT WEB PAGE - - - - - */
loadProjects();



/* - - - - - FUNCTIONS - - - - - */
// Load the projects cards on the browser
async function loadProjects() {
    // Firestore connection (the database)
    const collectionId = "projects";
    const docsFromCollection = await getDocs(collection(db, collectionId));
    
    // Generate the HTML for the projects cards
    let generatedHTML = "";
    
    docsFromCollection.forEach((doc) => {
        const project = doc.data();
        
        generatedHTML += `
        <a href="./selected-project.html?project=${toKebabCase(project.name)}" class="project-link">
        <div class="project-card">
        <div class="image-space"><img src="./assets/images/${toKebabCase(project.name)}/cover.png"></div>
        <div class="text">
        <p class="project-name">${project.name}</p>
        <p class="project-description">${project.description}</p>
        </div>
        </div>
        </a>
        `;
    });
    
    // Add the new projects cards to the DOM
    const cardsContainer = document.querySelector(".projects-container");
    cardsContainer.innerHTML = generatedHTML;
}