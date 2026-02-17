function validar() {
    const usuario = document.querySelector(".usuario").value;
    const contra = document.querySelector(".contra").value;
    const contenedor = document.querySelector(".contenedor");
    const boton = document.querySelector(".boton");
    const mensaje = document.querySelector(".mensaje");

    usuario.tabIndex = 1;
    contra.tabIndex = 2;
    boton.tabIndex = 3;

    if (usuario == "fabri" && contra == "123") {
        mensaje.innerHTML = "Inicio de sesion realizado con exito";
        mensaje.style.color = "greenyellow";
    } else {
        mensaje.innerHTML = "Usuario o contraseña incorrectos";
        mensaje.style.color = "red";
    }
}