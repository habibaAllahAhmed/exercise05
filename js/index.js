let formEle = document.querySelector("form"),
  formInputs = formEle.querySelectorAll("input"),
  id = 0,
  students = [],
  tbody = document.querySelector("tbody"),
  formButton = formEle.querySelector("button"),
  dataAlert = document.querySelector("#Data .alert"),
  searchInput = document.querySelector("#Filtration input"),
  popUp1 = document.querySelector(".popup1"),
  popUp2 = document.querySelector(".popup2");

// save data in localstorage
(function () {
  if (localStorage.getItem("students") == null) {
    localStorage.setItem("students", JSON.stringify(students));
  } else {
    students = JSON.parse(localStorage.getItem("students"));
  }

  if (localStorage.getItem("id") == null) {
    localStorage.setItem("id", id);
  } else {
    id = +localStorage.getItem("id");
  }
})();

showAllStudents(students);
isStudentsEmpty();

// actions when submit form
formEle.addEventListener("submit", function (e) {
  e.preventDefault();

  if (formEle.dataset.type == "add") {
    addStudent();
  } else if (formEle.dataset.type == "edit") {
    editStudent();
  }
});

// loop to check inputs when blur
for (let formInput of formInputs) {
  formInput.addEventListener("blur", function () {
    checkInput(formInput);
  });
}

searchInput.addEventListener("keyup", function () {
  let valueOfSearch = searchInput.value.toLowerCase(),
    filteredStudents = students.filter(function (student) {
      return (
        student.id.toString().includes(valueOfSearch) ||
        student.firstName.toLowerCase().includes(valueOfSearch) ||
        student.lastName.toLowerCase().includes(valueOfSearch) ||
        student.email.toLowerCase().includes(valueOfSearch) ||
        student.age.toString().toLowerCase().includes(valueOfSearch) ||
        student.phone.toLowerCase().includes(valueOfSearch)
      );
    });

  showAllStudents(filteredStudents);
});
