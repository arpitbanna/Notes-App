let notes = [
// {text: 'Arpit Banna', id: 1771861264606},
// {text: 'Dorris', id: 1771861269090},
// {text: 'Lakshya', id: 1771861272894},
// {text: 'Dothraki', id: 1771861276715},
// {text: 'Mit', id: 1771861280552},
// {text: 'Aryan', id: 1771861284136},
// {text: 'Tyagi', id: 1771861287248},
// {text: 'Rohit', id: 1771861290965},
// {text: 'Raj Kumar', id: 1771861345114},
// {text: 'Zahir', id: 1771861361498},
// {text: 'Aditya', id: 1771861365273}
]

// Selector 
let noteInput = document.getElementById("noteInput");
let addBtn = document.getElementById("addBtn");
let searchInput = document.getElementById("searchInput");
let sortBtn = document.getElementById("sortBtn");
let notesContainer = document.getElementById("notesContainer");

//  Event Lisner 
addBtn.addEventListener('click' , addEventFunction)
searchInput.addEventListener('input' , searchEventFunction)
sortBtn.addEventListener('click' , sortEventFunction)


// Functions 
function addEventFunction () {
    const note = {'text' : noteInput.value , id : Date.now()}
    if (noteInput.value !== ""){
        notes.push(note)
        noteInput.value = ""
        render(notes,() => {return "Error"})
    }else{
        render(notes,() => {return "Enter a Valid Notez..."})
    }
}

function searchEventFunction() {
    let searchValue = searchInput.value;
    let searchFilter = notes.filter((note) => {
        if (note['text'].includes(searchValue)) {
            return note
        }
    })
    render(searchFilter,() => {return "Not Notez Found..."})
}

function sortEventFunction() {
    notesContainer.innerHTML = "" 
    notes.sort((a, b) => a['text'].localeCompare(b['text']))
    render(notes,() => {return "No Notez Found to Sort..."})
}
function deleteNote(id) {
    notes = notes.filter(note => note.id !== id);
    render(notes, () => "Add New Notez...");
}

// Render
function render(display, displayCallBack) {
    notesContainer.innerHTML = "";
    if (display.length === 0) {
        notesContainer.innerHTML = displayCallBack();
        return;
    }
    display.forEach((note) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${note.text}</td>
            <td><button class="delete-btn">Delete</button></td>`;
        const deleteBtn = tr.querySelector(".delete-btn");
        deleteBtn.addEventListener("click", () => {
            deleteNote(note.id);
            console.log("click",note.id)
        });
        notesContainer.appendChild(tr);
    });
}
render(notes,() => {return "Add New Notez..."})


// // Debounce search (avoid re-render every keystroke)
// // Toggle sort (A-Z / Z-A) or by time added
// // Add createdAt formatted date
// // Highlight search match
// // Add edit feature
