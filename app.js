const CLAVE = "Marcos2026";

function actualizarReloj(){

    const ahora = new Date();

    document.getElementById("reloj").innerHTML =
        ahora.toLocaleDateString() +
        " " +
        ahora.toLocaleTimeString();

}

setInterval(actualizarReloj,1000);

actualizarReloj();

function registrar(){

    let nombre =
    document.getElementById("nombre").value.trim();

    let curso =
    document.getElementById("curso").value.trim();

    if(nombre === "" || curso === ""){

        alert("Complete todos los campos");

        return;
    }

    let ahora = new Date();

    let fecha =
    ahora.toLocaleDateString();

    let estado =
    ahora.getHours() < 9
    ? "PRESENTE"
    : "TARDANZA";

    let asistencias =
    JSON.parse(
    localStorage.getItem("asistencias")
    ) || [];

    let existe =
    asistencias.some(a =>
        a.nombre.toLowerCase() === nombre.toLowerCase()
        &&
        a.fecha === fecha
    );

    if(existe){

        document.getElementById("mensaje").innerHTML =
        "⚠ Ya registraste tu asistencia hoy";

        return;
    }

    asistencias.push({
        nombre:nombre,
        curso:curso,
        fecha:fecha,
        hora:ahora.toLocaleTimeString(),
        estado:estado
    });

    localStorage.setItem(
        "asistencias",
        JSON.stringify(asistencias)
    );

    document.getElementById("mensaje").innerHTML =
    "✅ Asistencia registrada correctamente";

}

function verHistorial(){

    let clave =
    prompt("Ingrese contraseña");

    if(clave !== CLAVE){

        alert("Contraseña incorrecta");

        return;
    }

    let datos =
    JSON.parse(
    localStorage.getItem("asistencias")
    ) || [];

    let html = `
    <h3>Historial de Asistencia</h3>

    <table>

    <tr>
    <th>Nombre</th>
    <th>Curso</th>
    <th>Fecha</th>
    <th>Hora</th>
    <th>Estado</th>
    </tr>
    `;

    datos.forEach(d => {

        html += `
        <tr>
        <td>${d.nombre}</td>
        <td>${d.curso}</td>
        <td>${d.fecha}</td>
        <td>${d.hora}</td>
        <td>${d.estado}</td>
        </tr>
        `;

    });

    html += "</table>";

    document.getElementById("historial").innerHTML =
    html;

}

function panelMaestro(){

    let clave =
    prompt("Ingrese contraseña");

    if(clave !== CLAVE){

        alert("Contraseña incorrecta");

        return;
    }

    let datos =
    JSON.parse(
    localStorage.getItem("asistencias")
    ) || [];

    let presentes =
    datos.filter(
    d => d.estado === "PRESENTE"
    ).length;

    let tardanzas =
    datos.filter(
    d => d.estado === "TARDANZA"
    ).length;

    document.getElementById("panel").innerHTML = `
    <h3>Total Registros: ${datos.length}</h3>
    <h3>Presentes: ${presentes}</h3>
    <h3>Tardanzas: ${tardanzas}</h3>
    `;

}

function descargarExcel(){

    let clave =
    prompt("Ingrese contraseña");

    if(clave !== CLAVE){

        alert("Contraseña incorrecta");

        return;
    }

    let datos =
    JSON.parse(
    localStorage.getItem("asistencias")
    ) || [];

    if(datos.length === 0){

        alert("No hay registros");

        return;
    }

    let csv =
    "Nombre,Curso,Fecha,Hora,Estado\n";

    datos.forEach(d => {

        csv +=
        `${d.nombre},${d.curso},${d.fecha},${d.hora},${d.estado}\n`;

    });

    let blob =
    new Blob(
    [csv],
    {type:"text/csv"}
    );

    let enlace =
    document.createElement("a");

    enlace.href =
    URL.createObjectURL(blob);

    enlace.download =
    "Asistencia_5toB.csv";

    enlace.click();

    alert("Archivo descargado correctamente");

}

function limpiarRegistros(){

    let clave =
    prompt("Ingrese contraseña");

    if(clave !== CLAVE){

        alert("Contraseña incorrecta");

        return;
    }

    if(confirm("¿Eliminar registros?")){

        localStorage.removeItem(
        "asistencias"
        );

        document.getElementById("mensaje").innerHTML="";
        document.getElementById("panel").innerHTML="";
        document.getElementById("historial").innerHTML="";

        alert("Registros eliminados");

    }

}