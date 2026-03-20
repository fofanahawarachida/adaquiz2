let currentQuestion = 0;
let score = 0;
let quizData;

export function initQuiz(quiz) {
  quizData = quiz;
  currentQuestion = 0;
  score = 0;

  afficherQuestion();
  activerBoutons();
}

function afficherQuestion() {
  const q = quizData.questions[currentQuestion];

  document.getElementById("questionText").textContent = q.question;
  document.getElementById("message").textContent = "";
  document.getElementById("questionSuivante").style.display = "none";

  const buttons = document.querySelectorAll(".answerBtn");
  buttons.forEach((btn, i) => {
    btn.textContent = q.options[i];
    btn.disabled = false;
  });
}

function activerBoutons() {
  const buttons = document.querySelectorAll(".answerBtn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const indexClique = parseInt(btn.dataset.index);
      const q = quizData.questions[currentQuestion];

      buttons.forEach(b => (b.disabled = true));

      const message = document.getElementById("message");

      if (indexClique === q.correctIndex) {
        message.textContent = "Bonne réponse !";
        message.style.color = "green";
        score++;
      } else {
        message.textContent =
          "Mauvaise réponse, la bonne réponse est : " +
          q.options[q.correctIndex];
        message.style.color = "red";
      }

      document.getElementById("questionSuivante").style.display = "block";
    });
  });

  document
    .getElementById("questionSuivante")
    .addEventListener("click", questionSuivante);
}

function questionSuivante() {
  currentQuestion++;

  if (currentQuestion >= quizData.questions.length) {
    afficherFin();
  } else {
    afficherQuestion();
  }
}

function afficherFin() {
  const total = quizData.questions.length;
  const app = document.querySelector("#app");

  app.innerHTML = `
    <h1>Quiz terminé !</h1>
    <h2>Ton score est de :</h2>
    <div style="font-size: 2rem; margin: 10px 0;">
      ${score} / ${total}
    </div>
    <button id="restart">Recommencer</button>
  `;

  document.getElementById("restart").addEventListener("click", () => {
    location.reload();
  });
}
