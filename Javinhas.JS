function Imagem() {
  const container = document.getElementById("temp");
  if (container.querySelector("img")) return;
  const img = document.createElement("img");
  img.src = "pup.jpg";
  img.alt = "Imagem do gato";
  img.style.width = "150px";
  img.style.borderRadius = "15px";
  img.style.marginTop = "20px";
  container.appendChild(img);
}

function iconeClima(codigo) {
  const mapa = {
    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌦️",
    53: "🌧️",
    55: "🌧️",
    61: "🌧️",
    63: "🌧️",
    65: "⛈️",
    71: "❄️",
    73: "❄️",
    75: "❄️",
    80: "🌧️",
    81: "🌧️",
    82: "🌧️",
    95: "⛈️",
    96: "⛈️",
    99: "⛈️",
  };
  return mapa[codigo] || "❓";
}

function textoClima(codigo) {
  const mapa = {
    0: "Céu Limpo",
    1: "Parcialmente Nublado",
    2: "Parcialmente Nublado",
    3: "Nublado",
    45: "Neblina",
    48: "Neblina com Gelo",
    51: "Garoa Leve",
    53: "Chuva Leve",
    55: "Chuva Moderada",
    61: "Chuva",
    63: "Chuva Forte",
    65: "Tempestade",
    71: "Neve Leve",
    73: "Neve Moderada",
    75: "Neve Forte",
    80: "Pancadas de Chuva",
    81: "Pancadas de Chuva",
    82: "Pancadas de Chuva",
    95: "Tempestade com Trovão",
    96: "Tempestade com Trovão",
    99: "Tempestade com Trovão",
  };
  return mapa[codigo] || "Desconhecido";
}

function obterBairro(address) {
  return address.suburb || address.neighbourhood || "Bairro desconhecido";
}

async function obterEndereco(latitude, longitude) {
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.address || {};
  } catch {
    return {};
  }
}

async function obterClimaPelaLocalizacao() {
  if (!navigator.geolocation) {
    document.getElementById("clima").textContent = "Geolocalização não suportada.";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      try {
        const resClima = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
        );
        const dataClima = await resClima.json();

        if (!dataClima.current_weather) throw new Error("Sem dados do clima");

        const clima = dataClima.current_weather;
        const endereco = await obterEndereco(lat, lon);
        const bairro = obterBairro(endereco);
        const estado = textoClima(clima.weathercode);
        const icone = iconeClima(clima.weathercode);

        const textoCompleto = `
          Estado: ${estado} ${icone}<br>
          Clima: ${clima.temperature}°C | Vento: ${clima.windspeed} km/h<br>
          Bairro: ${bairro}
        `;

        document.getElementById("clima").innerHTML = textoCompleto;
      } catch (e) {
        console.error(e);
        document.getElementById("clima").textContent = "Erro ao obter o clima.";
      }
    },
    (erro) => {
      console.error("Erro de geolocalização:", erro);
      document.getElementById("clima").textContent = `Erro de localização: ${erro.message}`;
    }
  );
}

let bom_dia = [
    "Bom dia! Dormiu bem?",
    "Passando pra desejar um dia tranquilo por aí.",
    "Café na mão e vamo que vamo!",
    "Acordou cedo hoje? Que milagre.",
    "Bora encarar o dia com calma. Sem pressa, mas sem parar."
]; 

let boa_tarde = [
    "Boa tarde! Como tá indo o dia?", 
    "Metade do caminho andado. Força aí!", 
    "Já comeu? Não esquece de cuidar de você.", 
    "Se der, tira uns minutinhos pra respirar fundo.", 
    "Tarde tranquila por aí? Espero que sim."
];

let boa_noite = [
    "Boa noite! Agora é hora de desligar um pouco.",
    "Dia puxado? Amanhã é outra chance.",
    "Se cuida e dorme bem.",
    "Vai descansar, você merece.",
    "Tudo certo por hoje. Até amanhã!"
];

let madrugada = [
    "Ainda acordado? Que fase, hein.",
    "Tá tarde já… tenta descansar um pouco.",
    "Silêncio lá fora, só você e seus pensamentos por aí.",
    "Madrugada boa pra pensar... mas também pra dormir, viu?",
    "Se for virar a noite, pelo menos toma uma água."
];

let frases = [];

function atualizarFrase() {
    const FA = frases[Math.floor(Math.random() * frases.length)];
    document.getElementById("princ").innerHTML = FA;
}

function trocar() {
    const agora = new Date();
    const hora = agora.getHours();
    const minutos = agora.getMinutes();
    const segundos = agora.getSeconds();

    const dia = agora.getDay(); 
    const diasDaSemana = {
        0: "Aproveite o descanso e recarregue suas energias!",
        1: "Segunda-feira, hora de começar a semana com força!",
        2: "Terça-feira! O começo da semana já passou.",
        3: "Quarta-feira! O meio da semana está aqui!",
        4: "Quinta-feira! Já está quase na reta final.",
        5: "Sexta-feira! O fim de semana está chegando!",
        6: "Sábado! Hora de relaxar e aproveitar o dia!"
    };
    const nomeDiaSemana = diasDaSemana[dia];

    const opcoes = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dataFormatada = agora.toLocaleDateString("pt-BR", opcoes);
    let cor;
    document.getElementById("mensagemDia"). innerHTML = nomeDiaSemana

    if (hora >= 6 && hora < 12) {
        cor = "#FFD700";
        document.getElementById("titulo").innerHTML = "Bom dia! ;3";
        frases = bom_dia;

    } else if (hora >= 12 && hora < 18) {
        cor = "#FF8C00";
        document.getElementById("titulo").innerHTML = "Boa tarde! >W<";
        frases = boa_tarde;

    } else if (hora >= 18 && hora < 23) {
        cor = "#1E90FF";
        document.getElementById("titulo").innerHTML = "Boa noite! ^-^";
        frases = boa_noite;

    } else {
        cor = "#2F4F4F";
        document.getElementById("titulo").innerHTML = "Vai dormir! ._.";
        frases = madrugada;
    }

    document.body.style.backgroundColor = cor;

    if (hora < 10) {
        document.getElementById("hora").innerHTML = `Hora Atual: 0${hora}:${minutos}:${segundos}`;
    } else if (minutos < 10) {
        document.getElementById("hora").innerHTML = `Hora Atual: ${hora}:0${minutos}:${segundos}`;
    } else if (segundos < 10) {
        document.getElementById("hora").innerHTML = `Hora Atual: ${hora}:${minutos}:0${segundos}`;
    } else {
        document.getElementById("hora").innerHTML = `Hora Atual: ${hora}:${minutos}:${segundos}`;
    }

    document.getElementById("data").innerHTML = `Data de Hoje: ${dataFormatada}`;
    Imagem();
}

trocar();
atualizarFrase();
obterClimaPelaLocalizacao();

setInterval(trocar, 1000);
setInterval(atualizarFrase, 5000);
setInterval(obterClimaPelaLocalizacao, 600000); // Atualiza a cada 10 minutos