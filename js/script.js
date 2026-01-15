$(document).ready(function() {
    let saldo = 100000;

    $("#loginForm").submit(function(event) {
        event.preventDefault();
        window.location.href = "menu.html";
    });

    $("#btnConfirmarDeposito").click(function() {
        let monto = parseInt($("#montoDeposito").val());
        
        if (monto > 0) {
            saldo = saldo + monto;
            actualizarInterfaz("Depósito", monto, "text-success");
            $("#montoDeposito").val("");
            $("#modalDeposito").modal("hide");
        } else {
            alert("Ingrese un monto válido");
        }
    });

    $("#btnConfirmarEnvio").click(function() {
        let monto = parseInt($("#montoEnvio").val());
        let contacto = $("#destinatario").val();

        if (monto > 0 && monto <= saldo && contacto !== "") {
            saldo = saldo - monto;
            actualizarInterfaz("Envío a " + contacto, monto, "text-danger");
            $("#montoEnvio").val("");
            $("#destinatario").val("");
            $("#modalEnvio").modal("hide");
        } else {
            alert("Error en el envío. Verifique el monto y el contacto.");
        }
    });

    function actualizarInterfaz(tipo, monto, clase) {
        $("#saldoActual").text("$" + saldo.toLocaleString());
        
        let fecha = new Date().toLocaleDateString();
        let nuevaFila = "<tr>" +
                        "<td>" + fecha + "</td>" +
                        "<td>" + tipo + "</td>" +
                        "<td class='" + clase + "'>" + (clase === "text-success" ? "+" : "-") + "$" + monto.toLocaleString() + "</td>" +
                        "</tr>";
        
        $("#listaMovimientos").prepend(nuevaFila);
    }
});
