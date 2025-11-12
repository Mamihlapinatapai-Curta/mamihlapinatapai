// Tô usando isso aqui pra dar um efeito de load no background assim não fica piscando um branco esquisito
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

document.addEventListener("DOMContentLoaded", () => {
    // Menu hmburger
    const toggleButton = document.getElementById("menu-toggle");
    const navBar = document.getElementById("nav-bar");
    const body = document.body;

    if (toggleButton && navBar) {
        toggleButton.addEventListener("click", () => {
            const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";
            toggleButton.setAttribute("aria-expanded", !isExpanded);
            navBar.classList.toggle("active"); // Adiciona/remove .active para mostrar/esconder menu
            body.classList.toggle("menu-open", navBar.classList.contains("active")); // Bloqueia/libera scroll
        });
    }

    // Jogo oráculo
    const oracleButton = document.getElementById("oracle-button");
    const oracleDisplay = document.getElementById("oracle-display");

    // Só roda se os elementos do jogo existirem na página
    if (oracleButton && oracleDisplay) {
        const oracleAnswers = [
            "Com certeza! O que você está esperando?",
            "Melhor não... hoje não é dia.",
            "Talvez. Tente de novo amanhã.",
            "Os astros dizem: 'Só vai!'",
            "Péssima ideia. Corra para as colinas.",
            "O 'não' você já tem, vá buscar a humilhação.",
            "O universo está muito ocupado para responder.",
            "Sim, mas finja que foi sem querer.",
            "Pergunte ao seu gato, ele sabe mais.",
            "Apenas tome cuidado para não assustar ninguém!",
            "Faça um plano de fuga caso seja um agente disfarçado!",
            "Tá esperando o que? Vai nessa!",
        ];

        const initialDisplayHTML = oracleDisplay.innerHTML;
        let isShowingAnswer = false; // Controla se está mostrando resposta ou estado inicial

        oracleButton.classList.add("pulse-me"); // Começa pulsando

        function getOracleAnswer() {
            // Se já mostra resposta o clique serve para RESETAR
            if (isShowingAnswer) {
                oracleDisplay.innerHTML = initialDisplayHTML;
                oracleButton.innerHTML = '<i class="fa-solid fa-dice"></i> Consultar o Oráculo';
                isShowingAnswer = false;
                oracleButton.classList.add("pulse-me");
                return;
            }

            // Se não, roda o JOGO
            isShowingAnswer = true;
            oracleButton.disabled = true;
            oracleButton.classList.remove("pulse-me");
            oracleButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Girando...';

            oracleDisplay.classList.add("dice-roll-animation"); // Animação CSS

            // Espera a animação terminar
            setTimeout(() => {
                oracleDisplay.classList.remove("dice-roll-animation");

                const randomIndex = Math.floor(Math.random() * oracleAnswers.length);
                const randomAnswer = oracleAnswers[randomIndex];

                oracleDisplay.innerHTML = randomAnswer; // Mostra resposta

                oracleButton.disabled = false;
                oracleButton.innerHTML = '<i class="fa-solid fa-arrows-rotate"></i> Clique para resetar'; // Indica como resetar
                oracleButton.classList.add("pulse-me"); // Pulsa para indicar que pode clicar de novo
            }, 1000); // Duração da animação (1s)
        }

        oracleButton.addEventListener("click", getOracleAnswer);
    }
});
