/* - - - - - IMPORTS - - - - - */
// Firestore (the database)
import { collection, getDocs, updateDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
import { db } from "./firebase.js";

// Text utilities
import { toTitleCase } from "./textUtils.js";



/* - - - - - HTML COMPONENTES - - - - - */
const header = document.querySelector("header");
const buttons = document.querySelector(".main-box");
const leftSideTitle = document.querySelector(".main-box .left-side .title");
const leftSideContent = document.querySelector(".main-box .left-side .content");



/* - - - - - INIT WEB PAGE - - - - - */
const selectedProject = getSelectedProjectByURL();
let project = await getFirestoreProject(selectedProject);
header.innerHTML = `<h1>${project.data().name}</h1><h2>${project.data().description}</h2>`;
leftSideContent.innerHTML = `<iframe src="${project.data().video}" allowfullscreen></iframe>`;



/* - - - - - LISTENERS - - - - - */
// Determine wich menu button was clicked
buttons.addEventListener("click", (eventObject) => {
    // Return if the user didn't click a button
    if (!eventObject.target.id.includes("btn")) {
        return;
    }

    // Get the clicked button
    const clickedButton = eventObject.target.id.split("-").at(0);
    
    // Save the new notes if the save button is clicked
    if (clickedButton == 'save') {
        const newNotes = document.querySelector("#notes").value;
        updateProjectNotes(newNotes);
    }

    // Show the corresponding content to the clicked button
    else {
        showNewContent(clickedButton);
    }
});



/* - - - - - FUNCTIONS - - - - - */
// Show the new content based on the button clicked
function showNewContent(clickedButton) {
    // Set new title
    leftSideTitle.textContent = toTitleCase(clickedButton);

    // Set new content
    switch (clickedButton) {
        case 'video':
            leftSideContent.innerHTML = `<iframe src="${project.data().video}" allowfullscreen></iframe>`;
            break;
        
        case 'notes':
            leftSideContent.innerHTML = `<textarea id="notes" placeholder="Professor notes . . .">${project.data().notes}</textarea>
                                        <button id="save-btn">SAVE</button>`;
            break;
            
        case 'functionality':
            let functionalities = "<ul>";
            for (let functionality of project.data().functionality) { functionalities += `<li>${functionality}</li>`; }
            functionalities += "</ul>";
            
            leftSideContent.innerHTML = functionalities;
            break;
        
        case 'components':
            // Create table structure
            let componentsTable = `
                <div class="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>QTY</th>
                                <th>COMPONENT</th>
                                <th>PRICE</th>
                            </tr>
                        </thead>
                        
                        <tbody>
            `;

            // Fill the table with the project data
            for (let component of project.data().components) {
                componentsTable += `
                    <tr>
                        <td>${component.qty}</td>
                        <td><a href="${component.link}" target="_blank">${component.name}</a></td>
                        <td>${component.price}</td>
                    </tr>
                `;
            }
            
            componentsTable += `
                        </tbody>
                    </table>
                    <br>
                </div>
            `;
            
            // Add the total cost and display the table on the screen
            componentsTable += `<h2>Total: ${project.data().totalCost}</h2>`;
            leftSideContent.innerHTML = componentsTable;
            break;

        case 'technologies':
            leftSideContent.innerHTML = `${project.data().technologies}`;
            break;
        
        /*case 'description':
            break;

        case 'diagrams':
            leftSideContent.innerHTML = '${diagrams}';
            break;*/
    }
}

// Get the selected project by the URL
function getSelectedProjectByURL() {
    const urlSearchParameters = new URLSearchParams(window.location.search)
    return toTitleCase(urlSearchParameters.get("project"));
}

// Get the project document from Firestore
async function getFirestoreProject(selectedProject) {
    // Get the collection's documents (projects)
    const collectionId = "projects";
    const docsFromCollection = await getDocs(collection(db, collectionId));
    
    // Search and get the document (project) we want
    for (const doc of docsFromCollection.docs) {
        if (doc.data().name === selectedProject) {
            return doc; 
        }
    }
}

// Update the project document on Firestore (the profesor notes)
async function updateProjectNotes(newNotes) {
    try {
        // Update the new notes to Firestore (the database)
        await updateDoc(project.ref, {
            notes: newNotes,
        });

        // Send update notification to gmail
        const serviceID = 'default_service';
        const templateID = 'template_e14mdgi';

        await emailjs.send(
            serviceID,
            templateID,
            {
                project: toTitleCase(selectedProject), 
                message: newNotes
            }
        );
        
    
        // Notify the user for the successfull upload
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Notes successfully uploaded',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true
        });
    }

    catch (error) {
        // Notify the user for the failed upload
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'error',
            title: "ERROR: " + error,
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true
        });
    }

    // Update the local object reference
    project = await getFirestoreProject(selectedProject);
}