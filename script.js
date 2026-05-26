// Funcion recursiva solicitada en el ejercicio.
function findGift(gifts, giftName, index = 0) {
  // Caso base: llegamos al final de la lista.
  if (index === gifts.length) {
    return `${giftName} no esta en la lista.`;
  }

  // Caso base: encontramos el regalo en la posicion actual.
  if (gifts[index].toLowerCase() === giftName.toLowerCase()) {
    return `${giftName} esta en la posicion ${index}.`;
  }

  // Llamada recursiva: avanzamos una posicion.
  return findGift(gifts, giftName, index + 1);
}

const form = document.getElementById("giftForm");
const giftListField = document.getElementById("giftList");
const giftNameField = document.getElementById("giftName");
const result = document.getElementById("result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const gifts = giftListField.value
    .split(",")
    .map((gift) => gift.trim())
    .filter(Boolean);

  const giftName = giftNameField.value.trim();

  if (!giftName) {
    result.textContent = "Escribe el nombre del regalo a buscar.";
    result.className = "result warning";
    return;
  }

  const message = findGift(gifts, giftName);
  result.textContent = message;

  const found = message.includes("esta en la posicion");
  result.className = found ? "result success" : "result warning";
});
