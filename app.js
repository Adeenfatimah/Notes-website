let addNote = document.getElementById("addNote");
let notes = document.getElementById("notes");
let list = document.getElementById("list");
addNote.addEventListener("click", () => {
  if(addNote.innerHTML == "Add Note"){
  console.log(notes);
  list.innerHTML += `<div class="main"><div> ${notes.value} </div> <div class="btndiv"><button onClick="edit(this)">Edit</button> <button onClick="remove(this)">Delete</button></div> </div>`;
  notes.value = " ";}
  else{
    let updatedNotes = notes.value
    let element = document.querySelector(".main").firstElementChild 
    let abc = element;
    abc.innerHTML = updatedNotes
    addNote.innerText = "Add notes"
    notes.value = " "
  }
});


function edit(element) {
  addNote.innerText = "Save"
      let toDo = element.parentNode.parentNode.firstChild;
      notes.value = toDo.innerHTML
}

function remove(event) {
  event.parentNode.parentNode.remove()
}
