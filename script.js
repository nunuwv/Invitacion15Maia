console.log("✅ script.js está funcionando correctamente");

document.addEventListener("DOMContentLoaded", () => {

// =====================================
// CUENTA REGRESIVA
// =====================================

const diasElemento =
    document.getElementById("dias");

const horasElemento =
    document.getElementById("horas");

const minutosElemento =
    document.getElementById("minutos");

const segundosElemento =
    document.getElementById("segundos");


// 26 de septiembre de 2026
// 21:00 horas
//
// Septiembre = 8 porque JavaScript
// cuenta los meses desde 0.

const fechaEvento =
    new Date(
        2026,
        8,
        26,
        21,
        0,
        0
    );


function actualizarContador() {

    const ahora = new Date();

    const diferencia =
        fechaEvento.getTime() -
        ahora.getTime();


    if (diferencia <= 0) {

        diasElemento.textContent = "00";

        horasElemento.textContent = "00";

        minutosElemento.textContent = "00";

        segundosElemento.textContent = "00";

        return;
    }


    const dias =
        Math.floor(
            diferencia /
            (1000 * 60 * 60 * 24)
        );


    const horas =
        Math.floor(
            (
                diferencia /
                (1000 * 60 * 60)
            ) % 24
        );


    const minutos =
        Math.floor(
            (
                diferencia /
                (1000 * 60)
            ) % 60
        );


    const segundos =
        Math.floor(
            (
                diferencia /
                1000
            ) % 60
        );


    diasElemento.textContent =
        String(dias).padStart(2, "0");


    horasElemento.textContent =
        String(horas).padStart(2, "0");


    minutosElemento.textContent =
        String(minutos).padStart(2, "0");


    segundosElemento.textContent =
        String(segundos).padStart(2, "0");
}


actualizarContador();


setInterval(
    actualizarContador,
    1000
);



// =====================================
// DRESS CODE
// =====================================

const botonDresscode =
    document.getElementById(
        "botonDresscode"
    );


const dresscodeInfo =
    document.getElementById(
        "dresscodeInfo"
    );


if (
    botonDresscode &&
    dresscodeInfo
) {

    botonDresscode.addEventListener(
        "click",
        () => {

            const abierto =
                dresscodeInfo.classList.toggle(
                    "mostrar"
                );


            if (abierto) {

                botonDresscode.textContent =
                    "Ocultar recomendaciones";

            } else {

                botonDresscode.textContent =
                    "Ver recomendaciones";

            }

        }
    );

}



// =====================================
// ANIMACIONES AL HACER SCROLL
// =====================================

const elementos =
    document.querySelectorAll(
        ".reveal"
    );


const observador =
    new IntersectionObserver(
        (entradas) => {

            entradas.forEach(
                (entrada) => {

                    if (
                        entrada.isIntersecting
                    ) {

                        entrada.target.classList.add(
                            "visible"
                        );

                    }

                }
            );

        },
        {
            threshold: 0.15
        }
    );


elementos.forEach(
    (elemento) => {

        observador.observe(
            elemento
        );

    }
);



// =====================================
// BOTÓN DE MÚSICA
// =====================================

const botonMusica =
    document.getElementById(
        "botonMusica"
    );

let reproduciendo = false;

if (botonMusica && musicaFondo) {

    musicaFondo.volume = 0.35;

    botonMusica.addEventListener("click", async () => {

        if (!reproduciendo) {
            try {
                await musicaFondo.play();

                reproduciendo = true;
                botonMusica.textContent = "♫";
                botonMusica.setAttribute(
                    "aria-label",
                    "Pausar música"
                );
                botonMusica.classList.add("reproduciendo");

            } catch (error) {
                console.error("No se pudo reproducir la música:", error);
            }

        } else {
            musicaFondo.pause();

            reproduciendo = false;
            botonMusica.textContent = "♪";
            botonMusica.setAttribute(
                "aria-label",
                "Activar música"
            );
            botonMusica.classList.remove("reproduciendo");
        }
    });
}


});