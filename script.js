function mensajeAlerta() {
  let alerta = document.getElementById("contenedor-alerta");

  return console.log(alerta);
}
function convertirGrados() {
  let grados = document.getElementById("input");
  let gradosF = (grados.value * 9) / 5 + 32;
  let gradosk = grados.value + 273.15;
  document.getElementById("resultado2").innerHTML =
    "Grados Kelvin: " + gradosk + "°K";

  document.getElementById("resultado").innerHTML =
    "Grados Fahrenheit: " + gradosF + "°F";
  console.log(gradosF);

  //formula °F=(°C×1.8)+32
}
