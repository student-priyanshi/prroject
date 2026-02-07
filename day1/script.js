let currentPage = 1;
let score = 0;

function nextPage() {
  document.getElementById(`page${currentPage}`).classList.remove("active");
  currentPage++;
  document.getElementById(`page${currentPage}`).classList.add("active");

  if (currentPage === 2) startGame();
}

function startGame() {
  const area = document.getElementById("gameArea");

  let interval = setInterval(() => {
    let rose = document.createElement("div");
    rose.innerHTML = "🌹";
    rose.className = "rose";
    rose.style.left = Math.random() * 90 + "%";
    rose.style.top = Math.random() * 80 + "%";

    rose.onclick = () => {
      score++;
      document.getElementById("score").innerText = "Score: " + score;
      rose.remove();

      if (score >= 5) {
        clearInterval(interval);
        setTimeout(nextPage, 800);
      }
    };

    area.appendChild(rose);
  }, 800);
}

function showReason(text) {
  document.getElementById("reasonText").innerText = text;
}

function wrong() {
  document.getElementById("answerText").innerText =
    "Nope 😜 Try again! Love";
}

function correct() {
  document.getElementById("answerText").innerText =
    " Happy Rose Day Jaan ❤️";
  setTimeout(nextPage, 1000);
}

function celebrate() {
  document.getElementById("celebration").innerHTML =
    "🎉🌹💖 I LOVE YOU 💖🌹🎉";
}
