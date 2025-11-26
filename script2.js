let ul=document.querySelector('#notes-list');
let updateForm = document.querySelector('.note-update-section');
let createForm = document.querySelector('.note-input-section');
let searchForm = document.getElementById("search-form");
let searchInput = document.getElementById("search-input");
createForm.addEventListener('submit', createNote);
updateForm.addEventListener('submit', updateNote);
searchForm.addEventListener('submit', searchNote);
document.getElementById('search-input').addEventListener( 'keyup' , function(){
    let value=this.value
    if(value === ""){
        document.getElementById('search-form').submit()
    }
})
async function searchNote(e) {
    e.preventDefault();

    let search = searchInput.value;
    if(!search) return loadNotes();

    let response = await fetch('search.php', {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ search: search })
    });
    let data = await response.json();
    displayNotes(data);
}
async function createNote(e) {
    e.preventDefault();
    let title= document.getElementById('new-note-title').value;
    let content= document.getElementById('new-note-content').value;
    let response= await fetch('notepad2.php' , {
        method : "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({title,content})
    });
    let result= await response.json();
    console.log(result);
    loadNotes();
    document.getElementById('new-note-title').value = "";
    document.getElementById('new-note-content').value = "";
    
}
loadNotes();
async function loadNotes() {
    let response = await fetch('get_notes.php');
    let data = await response.json();
    displayNotes(data);
}
function editNoteForm(id, title, content) {
    document.getElementById("note-id").value = id;
    document.getElementById("update-note-title").value = title;
    document.getElementById("update-note-content").value = content;
}
async function updateNote(e) {
    e.preventDefault();
    let id = document.getElementById("note-id").value 
    let editedTitle = document.getElementById("update-note-title").value;
    let editedContent = document.getElementById("update-note-content").value;
    let response = await fetch("update_save.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, editedTitle, editedContent })
    });
    let data = await response.json();
        document.getElementById("update-note-title").value = "";
        document.getElementById("update-note-content").value = "";
        loadNotes();
    }

function displayNotes(data) {
    ul.innerHTML = "";
    data.forEach(note => {
        let li = document.createElement("li");
        li.className = "note-item";
        li.innerHTML = `
            <h3>${note.db_title}</h3>
            <div id='modal-${note.id}' class='modal'>
                <div class='modal-content'>
                    <span class='close' onclick='closeModal(${note.id})'>&times;</span>
                    <p>${note.db_content}</p>
                </div>
            </div>
            <div class='buttons'>
                <button class='show-btn' onclick='expandNote(${note.id})'>Show Content</button>
                <button onclick="editNoteForm(${note.id}, '${note.db_title.replace(/'/g,"\\'")}', '${note.db_content.replace(/'/g,"\\'")}')">Edit</button>
                <button class='delete-btn' onclick="confirmDelete(${note.id})">Delete</button>
            </div>
        `;
        ul.appendChild(li);
    });
}

function expandNote(id) {
    let modal = document.getElementById(`modal-${id}`);
    modal.style.display = "flex";
}
function closeModal(id) {
    let modal = document.getElementById(`modal-${id}`);
    modal.style.display = "none";
}
async function confirmDelete(id) {
    if (!confirm("Are you sure you want to delete this note?")) return; 
    let response = await fetch("delete.php", {
        method : "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({id : id})        
    })
    let result = await response.json();
    loadNotes();
}