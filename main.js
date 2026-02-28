
function confirmarAcceso() {

    const USUARIO = "Juan Osorio";
    const CONTRASEÑA = "Jk123456";
    let numeroIntentos = 0;

    while (numeroIntentos < 3) {

        let usuarioIngresado = prompt("pon tu usuario");
        let contraseñaIngresada = prompt("pon tu contraseña");

        if (usuarioIngresado === USUARIO && contraseñaIngresada === CONTRASEÑA) {
            console.log("Bienvenido al mundo hahah");
            break;
        } else {
            numeroIntentos++;
            console.log(`Datos incorrectos. Intento ${numeroIntentos} de 3`);
        }
    }

    if (numeroIntentos === 3) {
        console.log("Lo sentimos, ya no puedes seguir intentando.");
    }
}

confirmarAcceso();
