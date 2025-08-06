var form = document.forms[0];
var nameInput = document.querySelector("input[name='username']");
var ageInput = document.querySelector("input[name='age']");
var nameError = document.querySelector(".nameError");
var ageError = document.querySelector(".ageError");
var container = document.querySelector(".container");
var tableBody = container.querySelector("tbody");
var resetBtn = document.getElementById("resetBtn");
  console.log(nameInput);
  console.log(ageInput);

  
form.addEventListener("submit", function (e) {
  console.log(form);

  var name = nameInput.value.trim();
  var age = ageInput.value.trim();
  var valid = true;

  if (isFinite(name)) {
    nameError.innerText = "Name must be a entar";
    nameInput.style.borderColor = "red";
    console.log(nameInput);
    valid = false;
  } else if (name.length < 3 || name.length > 10) {
    nameError.innerText = "Name must be 3 to 10 characters";
    nameInput.style.borderColor = "red";
    console.log(nameError);
    valid = false;
  } else {
    nameError.innerText = "";
    nameInput.style.borderColor = "black";
    console.log(nameInput);
  }

  if (!isFinite(age) || age < 10 || age > 100) {
    ageError.innerText = "Age must be a number between 10 and 100";
    ageInput.style.borderColor = "red";
    console.log(ageInput);
    valid = false;
  } else {
    ageError.innerText = "";
    ageInput.style.borderColor = "black";
    console.log(ageInput);
  }

  if (!valid) {
    e.preventDefault();
    return;
  }

  var row = document.createElement("tr");

  var nameCell = document.createElement("td");
  nameCell.innerText = name;

  var ageCell = document.createElement("td");
  ageCell.innerText = age;

  row.appendChild(nameCell);
  row.appendChild(ageCell);
  tableBody.appendChild(row);
  console.log(tableBody);

  
  nameInput.value = "";
  ageInput.value = "";
  console.log(nameInput);

  e.preventDefault();
});


resetBtn.addEventListener("click", function () {
  console.log(nameInput);

  nameInput.value = "";
  ageInput.value = "";
  nameInput.style.borderColor = "black";
  ageInput.style.borderColor = "black";
  nameError.innerText = "";
  ageError.innerText = "";

  
  while (container.rows.length > 1) {
    container.deleteRow(1);
  }

  console.log(nameInput);
});
