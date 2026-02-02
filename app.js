const tg = window.Telegram.WebApp;
tg.expand();

document.getElementById("workoutProgress").style.width = "60%";
document.getElementById("weightProgress").style.width = "40%";

function generateWorkout() {
  alert("Тренировка будет сгенерирована 🚀");
}
