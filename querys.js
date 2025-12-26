$(document).ready(function () {

    let pos = { x: 0, y: 0 };
    let dir = 1;
    let bola = $(".bola");
    let vel = 10;
    let score = 0;
    let vidas = 3;

    let gameInterval;
    let speedInterval;

    let palaY = $("#pala").position().top;
    let record = localStorage.getItem("recordPong") || 0;

    // --- CONTROL DEL TECLADO ---
    $(document).keydown(function (e) {
        palaY = $("#pala").position().top;
        let limitePala = $(window).height() - 200;

        if (e.keyCode == 38 && palaY > 0) {
            palaY = palaY - 10;
        } else if (e.keyCode == 40 && palaY < $(window).height() - 200) {
            palaY = palaY + 10;
        }
        $("#pala").css("top", palaY + "px");
    });

    // --- FUNCIÓN PERDER VIDA ---
    let perderVida = () => {
        vidas--;
        $("#vidas").text(vidas);

        if (vidas <= 0) {
            finalizarPartida();
        } else {
            resetBola();
        }
    };

    let resetBola = () => {
        pos = { x: 0, y: 0 };
        dir = 1;
        vel = 10;
        bola.css({ "top": pos.y + "px", "left": pos.x + "px" });
    };

    // --- FINALIZAR PARTIDA ---
    let finalizarPartida = () => {
        clearInterval(gameInterval);
        clearInterval(speedInterval);

        if (score > record) {
            record = score;
            localStorage.setItem("recordPong", record);
            alert("¡NUEVO RÉCORD DE LA GALAXIA!");
        }

        $("#puntos-final").text(score);
        $("#record-actual").text(record);
        $("#game-over-screen").show();
    };

    // --- INICIAR JUEGO ---
    let iniciarJuego = () => {
        
        $("#game-over-screen").hide();

        vel = 10;
        pos.x = 0;
        pos.y = 0;
        dir = 1;
        score = 0;
        vidas = 3;

        palaY = $("#pala").position().top;
        
        $("#puntos").text(score);
        $("#vidas").text(vidas); 

        resetBola();

        // INTERVALO DE VELOCIDAD
        clearInterval(speedInterval);
        speedInterval = setInterval(() => {
            vel = vel * 1.1;
            console.log("Velocidad aumentada: " + vel);
        }, 5000);

        // INTERVALO DEL JUEGO
        clearInterval(gameInterval);
        gameInterval = setInterval(() => {
            let pantallaWidth = $(window).width() - 50;
            let pantallaHeight = $(window).height() - 50;

            switch (dir) {
                case 1: // Derecha - Abajo
                    pos.x = pos.x + vel > pantallaWidth ? pantallaWidth : pos.x + vel;
                    pos.y = pos.y + vel > pantallaHeight ? pantallaHeight : pos.y + vel;

                    if (pos.y >= pantallaHeight) dir = 2;

                    if (pos.x >= pantallaWidth) {
                        dir = 4;
                        score++;
                        $("#puntos").text(score);
                    }
                    break;

                case 2: // Derecha - Arriba
                    pos.x = pos.x + vel > pantallaWidth ? pantallaWidth : pos.x + vel;
                    pos.y = pos.y - vel < 0 ? 0 : pos.y - vel;

                    if (pos.y <= 0) dir = 1;

                    if (pos.x >= pantallaWidth) {
                        dir = 3;
                        score++;
                        $("#puntos").text(score);
                    }
                    break;

                case 3: // Izquierda - Arriba
                    pos.x = pos.x - vel < 0 ? 0 : pos.x - vel;
                    pos.y = pos.y - vel < 0 ? 0 : pos.y - vel;
                    if (pos.y <= 0) {
                        dir = 4;
                    }
                    if (pos.x <= 30 && pos.y + 50 >= palaY && pos.y <= palaY + 200) {
                        console.log("Rebote");
                        dir = 2;
                    } else if (pos.x <= 0) {
                        perderVida(); 
                    }
                    break;

                case 4: // Izquierda - Abajo
                    pos.x = pos.x - vel < 0 ? 0 : pos.x - vel;
                    pos.y = pos.y + vel > pantallaHeight ? pantallaHeight : pos.y + vel;
                    if (pos.y >= pantallaHeight) {
                        dir = 3;
                    }
                    if (pos.x <= 30 && pos.y + 50 >= palaY && pos.y <= palaY + 200) {
                        console.log("Rebote");
                        dir = 1;
                    } else if (pos.x <= 0) {
                        perderVida();
                    }
                    break;
            }
            
            bola.css({
                "top": pos.y + "px",
                "left": pos.x + "px"
            });

        }, 20);
    }

    $("#btn-reinicio").click(function () {
        iniciarJuego();
    });

    iniciarJuego();
});