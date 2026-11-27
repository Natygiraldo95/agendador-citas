const formulario = document.getElementById("formCita");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre =
        document.getElementById("nombre").value;

    const telefono =
        document.getElementById("telefono").value;

    const servicio =
        document.getElementById("servicio").value;

    const fecha =
        document.getElementById("fecha").value;

    const hora =
        document.getElementById("hora").value;

    const observaciones =
        document.getElementById("observaciones").value;

    if(
        nombre === "" ||
        telefono === "" ||
        servicio === "" ||
        fecha === "" ||
        hora === ""
    ){
        alert("Complete todos los campos obligatorios");
        return;
    }

    const cita = {
        nombre,
        telefono,
        servicio,
        fecha,
        hora,
        observaciones
    };

    let citas =
        JSON.parse(localStorage.getItem("citas")) || [];

    citas.push(cita);

    localStorage.setItem(
        "citas",
        JSON.stringify(citas)
    );

    const mensaje =
`Hola, deseo agendar una cita.

Nombre: ${nombre}
Teléfono: ${telefono}
Servicio: ${servicio}
Fecha: ${fecha}
Hora: ${hora}
Observaciones: ${observaciones}`;

    const numeroNegocio =
        "573001234567";

    const url =
`https://wa.me/${numeroNegocio}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");

    alert("Cita registrada correctamente");

    formulario.reset();

});