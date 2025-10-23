const DATA_URL = "json/data.json";
const container = document.getElementById("container");

function showData(dataObject) {
  const students = dataObject.students;

  for (const student of students) {
    container.innerHTML += `<p>${student.name} ${student.lastname}</p>`;
  }
}

fetch(DATA_URL)
  .then(response => {
    if (!response.ok) {
      throw new Error("Error al cargar el archivo JSON");
    }
    return response.json();
  })
  .then(data => {
    showData(data);
  })
  .catch(error => {
    console.error("Hubo un problema con el fetch:", error);
  });
