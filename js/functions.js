// function to collect student data from inputs
function getStudent(currentId) {
  let student = { id: currentId };

  formInputs.forEach(function (formInput) {
    let inputName = formInput.name,
      inputValue = formInput.value;

    student[inputName] = inputValue;
  });

  return student;
}

// function to show students data to table
function showStudent(student) {
  tbody.innerHTML += `
                        <tr data-student-id="${student.id}">
                            <th scope="row">${student.id}</th>
                            <td>${student.firstName}</td>
                            <td>${student.lastName}</td>
                            <td>${student.email}</td>
                            <td>${student.age}</td>
                            <td>${student.phone}</td>
                            <td>
                                <button class="  text-light btn btn-info text-center me-2" onclick="setStudent(${student.id})">Edit</button>
                                <button class="  text-light btn btn-danger text-center" onclick="deleteStudent(${student.id})">Delete</button>
                            </td>
                        </tr>
    `;
}

// function that checks if inputs value is valid by regex/ show alert
function checkInput(input) {
  let inputName = input.name,
    inputValue = input.value,
    inputAlert = input.parentElement.nextElementSibling,
    regex;

  if (inputName == "firstName" || inputName == "lastName") {
    regex = /\s*^[A-Za-z]{3,}\s*$/;
  } else if (inputName == "email") {
    regex = /^[A-Za-z]+[0-9_\-\.]*@(gmail|yahoo).(com|org)$/;
  } else if (inputName == "age") {
    regex = /^[1-9]{1}[0-9]?$/;
  } else if (inputName == "phone") {
    regex = /^(02)?01(0|1|2|5)[0-9]{8}$/;
  }

  if (inputValue == "") {
    inputAlert.textContent = " this field is required";
    inputAlert.classList.remove("d-none");
    input.setAttribute("data-valid", false);
  } else if (!regex.test(inputValue)) {
    inputAlert.textContent = "invalid field";
    inputAlert.classList.remove("d-none");
    input.setAttribute("data-valid", false);
  } else {
    inputAlert.classList.add("d-none");
    input.setAttribute("data-valid", true);
  }
}

// function to show all student from localstorage
function showAllStudents(currentStudents) {
  tbody.innerHTML = "";
  currentStudents.forEach((student) => {
    showStudent(student);
  });

  isStudentsEmpty();
}

// function that update student value in local storage
function updateLocalStorage() {
  localStorage.setItem("students", JSON.stringify(students));
  localStorage.setItem("id", id);
}

// function to delete student data
function deleteStudent(studentId) {
  students = students.filter((student) => {
    return student.id != studentId;
  });

  updateLocalStorage();
    
  tbody.firstElementChild.remove();
  
  isStudentsEmpty();
  
  // popUp2.classList.add("show");
}

// function that return student data when editing
function setStudent(studentId) {
  resetForm();
  let student = students.filter((Student) => {
    return Student.id === studentId;
  })[0];

  formInputs.forEach((formInput) => {
    formInput.value = student[formInput.name];
    formInput.dataset.valid = "true";
  });

  formEle.dataset.type = "edit";
  formButton.classList.replace("btn-success", "btn-info");
  formButton.textContent = "Edit";

  formEle.setAttribute("data-student-id", student.id);
}

// function that reset form and alerts
function resetForm() {
  formEle.reset();
  formInputs.forEach(function (formInput) {
    formInput.dataset.valid = "false";
    formInput.parentElement.nextElementSibling.classList.add("d-none");
  });
}

// function that add students data
function addStudent() {
  formEle.querySelector("input:focus")?.blur();

  // to prevent submit if there is no data entered
  for (let formInput of formInputs) {
    if (formInput.dataset.valid === "false") {
      return 0;
    }
  }

  let newStudent = getStudent(++id);

  students.push(newStudent);

  updateLocalStorage();

  showStudent(newStudent);

  isStudentsEmpty();

  resetForm();
}

// function that edit students data
function editStudent() {
  formEle.querySelector("input:focus")?.blur();

  // to prevent submit if there is no data entered
  for (let formInput of formInputs) {
    if (formInput.dataset.valid === "false") {
      return 0;
    }
  }

  let idOfEditStudent = +formEle.getAttribute("data-student-id"),
    updatedStudent = getStudent(idOfEditStudent),
    indexOfEditStudent = students.findIndex((student) => {
      return student.id === idOfEditStudent;
    });

  students[indexOfEditStudent] = updatedStudent;
  updateLocalStorage();

  document.querySelector(
    `tbody tr[data-student-id="${idOfEditStudent}"]`
  ).innerHTML = `
  <th scope="row">${updatedStudent.id}</th>
                            <td>${updatedStudent.firstName}</td>
                            <td>${updatedStudent.lastName}</td>
                            <td>${updatedStudent.email}</td>
                            <td>${updatedStudent.age}</td>
                            <td>${updatedStudent.phone}</td>
                            <td>
                                <button class="  text-light btn btn-info text-center me-2" onclick = "setStudent(${updatedStudent.id})">Edit</button>
                                <button class="  text-light btn btn-danger text-center" onclick = "deleteStudent(${updatedStudent.id})">Delete</button>
                            </td>
  `;

  // popUp1.classList.add("show");

  resetForm();
}

// function to remove alert if there is no data at the table
function isStudentsEmpty() {
  if (students.length > 0) {
    dataAlert.classList.add("d-none");
  } else {
    dataAlert.classList.remove("d-none");
  }
}


function isStudentsEmpty() {
  if (students.length > 0) {
    dataAlert.classList.add("d-none");
  } else {
    dataAlert.classList.remove("d-none");
  }
}