document.addEventListener("DOMContentLoaded", function() {
    const btnLogin = document.getElementById("btnLogin");
    if (btnLogin) {
        btnLogin.addEventListener("click", function() {
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;
            let valid = true;

            if (username.trim() === "") {
                document.getElementById("userError").classList.remove("d-none");
                valid = false;
            } else {
                document.getElementById("userError").classList.add("d-none");
            }

            if (password.trim() === "") {
                document.getElementById("passError").classList.remove("d-none");
                valid = false;
            } else {
                document.getElementById("passError").classList.add("d-none");
            }

            if (valid) {
                window.location.href = "principal.html";
            }
        });
    }
    const btnProcesarForm = document.getElementById("btnProcesarForm");
    const regConcierto = document.getElementById("regConcierto");
    const regCantidad = document.getElementById("regCantidad");
    const lblTotal = document.getElementById("lblTotal");
    function actualizarPrecio() {
        if(regConcierto && regCantidad && lblTotal) {
            const precio = parseInt(regConcierto.options[regConcierto.selectedIndex].dataset.precio);
            const cantidad = parseInt(regCantidad.value) || 1;
            const total = precio * cantidad;
            lblTotal.textContent = total.toLocaleString('es-CO');
        }
    }

    if(regConcierto) regConcierto.addEventListener('change', actualizarPrecio);
    if(regCantidad) regCantidad.addEventListener('input', actualizarPrecio);
    if (btnProcesarForm) {
        btnProcesarForm.addEventListener("click", function() {
            const nombre = document.getElementById("regNombre").value;
            const correo = document.getElementById("regCorreo").value;
            const cantidad = document.getElementById("regCantidad").value;
            const estado = document.getElementById("regEstado").value;
            const concierto = regConcierto.value;
            const precio = parseInt(regConcierto.options[regConcierto.selectedIndex].dataset.precio);
            const totalStr = "$" + (precio * cantidad).toLocaleString('es-CO') + " COP";

            if (nombre.trim() === "" || correo.trim() === "" || cantidad === "") {
                document.getElementById("formError").classList.remove("d-none");
            } else {
                document.getElementById("formError").classList.add("d-none");
                let nuevos = JSON.parse(localStorage.getItem('nuevosCompradores')) || [];
                const nuevoId = 12 + nuevos.length + 1;
                nuevos.push({
                    id: nuevoId,
                    nombre: nombre,
                    correo: correo,
                    concierto: concierto,
                    cantidad: cantidad,
                    total: totalStr,
                    estado: estado
                });
                localStorage.setItem('nuevosCompradores', JSON.stringify(nuevos));

                alert("Formulario procesado con éxito.");
                const modalElement = document.getElementById('compraModal');
                const modal = bootstrap.Modal.getInstance(modalElement);
                modal.hide();
                document.getElementById("registroForm").reset();
            }
        });
    }
    if (document.getElementById("tablaUsuarios")) {
        let nuevos = JSON.parse(localStorage.getItem('nuevosCompradores')) || [];
        const tbody = document.querySelector("#tablaUsuarios tbody");
        if (tbody) {
            nuevos.forEach(user => {
                const tr = document.createElement("tr");
                tr.innerHTML = `<td>${user.id}</td><td>${user.nombre}</td><td>${user.correo}</td><td>${user.concierto}</td><td>${user.cantidad}</td><td>${user.total}</td><td>${user.estado}</td>`;
                tbody.appendChild(tr);
            });
        }
        if (typeof $ !== 'undefined' && $.fn.dataTable) {
            $('#tablaUsuarios').DataTable({
                language: {
                    url: "//cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json"
                },
                pageLength: 5,
                lengthMenu: [5, 10, 25, 50]
            });
        }
    }
    const btnNoAceptar = document.getElementById("btnNoAceptar");
    const btnAceptarTerminos = document.getElementById("btnAceptarTerminos");

    if (btnNoAceptar) {
        btnNoAceptar.addEventListener("click", function() {
            window.location.href = "index.html";
        });
    }

    if (btnAceptarTerminos) {
        btnAceptarTerminos.addEventListener("click", function() {
            window.location.href = "admin.html";
        });
    }
    const ctxVentas = document.getElementById('graficoVentas');
    if (ctxVentas) {
        new Chart(ctxVentas, {
            type: 'bar',
            data: {
                labels: ['Rock Fest', 'Gira Pop Star', 'Electronic Nights'],
                datasets: [{
                    label: 'Boletas Vendidas',
                    data: [1500, 2200, 1800],
                    backgroundColor: [
                        'rgba(255, 193, 7, 0.7)',
                        'rgba(54, 162, 235, 0.7)',
                        'rgba(255, 99, 132, 0.7)'
                    ],
                    borderColor: [
                        'rgba(255, 193, 7, 1)',
                        'rgba(54, 162, 235, 1)',
                        'rgba(255, 99, 132, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    const ctxEstado = document.getElementById('graficoEstado');
    if (ctxEstado) {
        new Chart(ctxEstado, {
            type: 'doughnut',
            data: {
                labels: ['Pagado', 'Pendiente', 'Cancelado'],
                datasets: [{
                    label: 'Estado de Ventas',
                    data: [70, 20, 10],
                    backgroundColor: [
                        '#198754', // success
                        '#ffc107', // warning
                        '#dc3545'  // danger
                    ]
                }]
            }
        });
    }
});
