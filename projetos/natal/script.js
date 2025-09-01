const diasEl = document.getElementById('dias');
const horasEl = document.getElementById('horas');
const minutosEl = document.getElementById('minutos');
const segundosEl = document.getElementById('segundos');

const dataNatal = new Date('December 25 2025 00:00:00');

function countdown() {
    const dataAtual = new Date();
    const totalSegundos = (dataNatal - dataAtual) / 1000;

    if (totalSegundos < 0) {
        clearInterval(intervalo);
        document.querySelector('.container h1').innerText = "Feliz Natal!";
        document.querySelector('#countdown').style.display = 'none';
        return;
    }

    const dias = Math.floor(totalSegundos / 3600 / 24);
    const horas = Math.floor(totalSegundos / 3600) % 24;
    const minutos = Math.floor(totalSegundos / 60) % 60;
    const segundos = Math.floor(totalSegundos) % 60;

    diasEl.innerHTML = formatTime(dias);
    horasEl.innerHTML = formatTime(horas);
    minutosEl.innerHTML = formatTime(minutos);
    segundosEl.innerHTML = formatTime(segundos);
}

function formatTime(time) {
    return time < 10 ? `0${time}` : time;
}

// Chamar a função
countdown();

const intervalo = setInterval(countdown, 1000);