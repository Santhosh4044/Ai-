function sendMessage() {
  let input = document.getElementById("userInput");
  let msg = input.value.toLowerCase();
  let chat = document.getElementById("chat");

  chat.innerHTML += `<div class='user'>${input.value}</div>`;

  let reply = "Sorry, I can help with water, exercise, sleep, or diet.";

  if (msg.includes("water")) reply = "Drink 2–3 liters of water daily.";
  else if (msg.includes("exercise")) reply = "Exercise 30 minutes daily.";
  else if (msg.includes("sleep")) reply = "Adults need 7–9 hours of sleep.";
  else if (msg.includes("diet") || msg.includes("food"))
    reply = "Eat fruits, vegetables, and balanced meals.";
  else if (msg.includes("hi") || msg.includes("hello"))
    reply = "Hello! I'm your Health Assistant 👋";

  chat.innerHTML += `<div class='bot'>${reply}</div>`;
  input.value = "";
}
