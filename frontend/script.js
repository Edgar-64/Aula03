const API = "http://localhost:3000";

async function atualizar() {
  try {
    const resposta = await fetch(API + "/sensores");
    const sensores = await resposta.json();
    sensores.forEach((sensor) => {
      if (sensor.nome === "Temperatura") {
        document.getElementById("temp").textContent = sensor.valor + "°C";
      }
    });
  } catch (error) {
    console.error(erro);
  }
}

window.onload = atualizar;
