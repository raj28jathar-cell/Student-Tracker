let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

function renderTable() {
    table.innerHTML = "";

    students.forEach((student, index) => {
        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.course}</td>
            <td>${student.company || "-"}</td>
            <td class="${student.status === "Placed" ? "status-placed" : "status-not"}">
                ${student.status}
            </td>
            <td>
                <button class="action-btn edit" onclick="editStudent(${index})">Edit</button>
                <button class="action-btn delete" onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;

        table.appendChild(row);
    });

    localStorage.setItem("students", JSON.stringify(students));
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        course: document.getElementById("course").value,
        company: document.getElementById("company").value,
        status: document.getElementById("status").value
    };

    if (editIndex === null) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = null;
        form.querySelector("button").innerText = "Add Student";
    }

    form.reset();
    renderTable();
});

function editStudent(index) {
    const student = students[index];
    document.getElementById("name").value = student.name;
    document.getElementById("course").value = student.course;
    document.getElementById("company").value = student.company;
    document.getElementById("status").value = student.status;

    editIndex = index;
    form.querySelector("button").innerText = "Update Student";
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        renderTable();
    }
}

renderTable();
