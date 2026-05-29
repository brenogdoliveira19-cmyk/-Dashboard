
// Controle de emergência
let sistemaBloqueado = false;
let tempoPerigo = 0;

// Validação de acesso
function validarAcesso() {

    const nome = document.getElementById("nomeOperador").value;
    const mensagem = document.getElementById("mensagem");
    const areaPainel = document.getElementById("areaPainel");

    if(nome === "") {
        mensagem.innerText = "ERRO: Informe o nome do operador.";
        mensagem.style.color = "red";
    }
    else {
        mensagem.innerText = "Acesso liberado para " + nome;
        mensagem.style.color = "lightgreen";
        areaPainel.style.display = "block";
    }
}

// Geração automática das máquinas
function gerarListaMaquinas() {

    const maquinas = [
        "Prensa 1",
        "Torno 2",
        "CNC 3",
        "Esteira 4",
        "Solda 5"
    ];

    const select = document.getElementById("listaMaquinas");

    for(let i = 0; i < maquinas.length; i++) {

        const option = document.createElement("option");

        option.value = maquinas[i];
        option.text = maquinas[i];

        select.appendChild(option);
    }
}

// Switch de status
function verificarStatus() {

    if(sistemaBloqueado) {
        return;
    }

    const maquina = document.getElementById("listaMaquinas").value;
    const status = document.getElementById("statusMaquina");

    switch(maquina) {

        case "Prensa 1":
            status.innerText = "Status: Em operação";
            break;

        case "Torno 2":
            status.innerText = "Status: Manutenção necessária";
            break;

        case "CNC 3":
            status.innerText = "Status: Desligada";
            break;

        case "Esteira 4":
            status.innerText = "Status: Operando normalmente";
            break;

        case "Solda 5":
            status.innerText = "Status: Aquecimento controlado";
            break;

        default:
            status.innerText = "Selecione uma máquina.";
    }
}

// Sensor térmico
function monitorarSensor() {

    if(sistemaBloqueado) {
        return;
    }

    const sensor = document.getElementById("sensor");

    const temperatura = Math.floor(Math.random() * 120);

    sensor.innerText = `Temperatura: ${temperatura}°C`;

    sensor.classList.remove("normal", "alerta", "perigo");

    // Cascata lógica
    if(temperatura < 50) {

        sensor.classList.add("normal");
        sensor.innerText += " - Normal";

        tempoPerigo = 0;
    }
    else if(temperatura >= 50 && temperatura <= 80) {

        sensor.classList.add("alerta");
        sensor.innerText += " - Alerta";

        tempoPerigo = 0;
    }
    else {

        sensor.classList.add("perigo");
        sensor.innerText += " - PERIGO - SUPERAQUECIMENTO";

        tempoPerigo++;
    }

    // Desafio extra
    if(temperatura > 95) {
        tempoPerigo++;
    }
    else {
        tempoPerigo = 0;
    }

    if(tempoPerigo >= 5) {

        sistemaBloqueado = true;

        alert("PARADA DE EMERGÊNCIA ATIVADA!");

        document.getElementById("statusMaquina").innerText =
            "SISTEMA BLOQUEADO";
    }
}

// Atualização automática
setInterval(monitorarSensor, 1000);
