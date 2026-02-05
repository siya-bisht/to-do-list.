function openSUBJECT(subjectName) {
  document.getElementById("subjectsview").style.display = "none";
  document.getElementById("notesview").style.display = "block";
  document.getElementById("subjecttitle").innerText = subjectName;
}

function goBack() {
  document.getElementById("notesview").style.display = "none";
  document.getElementById("subjectsview").style.display = "block";
}
let currentSubject = "";

function openSUBJECT(subjectName) {
  currentSubject = subjectName;
  document.getElementById("subjectsview").style.display = "none";
  document.getElementById("notesview").style.display = "block";
  document.getElementById("subjecttitle").innerText = subjectName;
  document.getElementById("notesList").innerHTML = "";
}

function addNote() {
  const input = document.getElementById("noteInput");
  const noteText = input.value;

  if (noteText === "") return;

  const li = document.createElement("li");

  // checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  // note text
  const span = document.createElement("span");
  span.innerText = noteText;

  // when checkbox is clicked
  checkbox.onchange = function () {
    if (checkbox.checked) {
      span.style.textDecoration = "line-through";
    } else {
      span.style.textDecoration = "none";
    }
  };

  li.appendChild(checkbox);
  li.appendChild(span);

  document.getElementById("notesList").appendChild(li);
  input.value = "";
}

