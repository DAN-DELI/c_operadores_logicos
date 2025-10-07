// === SE MUESRA UN MSJ A BASE DE LA VELOCIDAD DE UN VEHÍCULO

let velocidad = parseFloat(prompt("Velocidad del vehículo"))

if (velocidad < 30) {
  console.log("Muy lento")
} else if (velocidad >= 30 && velocidad <= 60) {
  console.log("Velocidad moderada")
} else if (velocidad >= 61 && velocidad <= 100) {
  console.log("Rapido")
} else if (velocidad > 100) {
  console.log("Muy rapido")
}
  