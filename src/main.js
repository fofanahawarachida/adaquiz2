import "./style.css";
import quiz from "./quiz-femmes.json";

const app = document.querySelector("#app");

app.innerHTML = `
  <div>
    <h1 id="titre"></h1>

    <div id="ecrandacceuil">
      <button id="start-btn">Démarrer</button>
    </div>

    <div id="question" style="display: none;">
      <div id="questionText"></div>

      <div class="options">
        <button class="answerBtn" data-index="0"></button>
        <button class="answerBtn" data-index="1"></button>
        <button class="answerBtn" data-index="2"></button>
        <button class="answerBtn" data-index="3"></button>
      </div>

      <div id="message"></div>

      <button id="questionSuivante">Question suivante</button>
    </div>
  </div>
`;

document.querySelector("#titre").innerText = quiz.title;

const question = document.querySelector("#question");
const ecranAccueil = document.querySelector("#ecrandacceuil");
const startBtn = document.querySelector("#start-btn");

startBtn.addEventListener("click", async () => {
  ecranAccueil.style.display = "none";
  question.style.display = "block";

  const module = await import("./question.js");
  module.initQuiz(quiz);
});
