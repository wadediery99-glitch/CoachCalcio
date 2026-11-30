document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("button");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;

      if (action === "analyze") {
        analyzeTeam();
      }

      if (action === "generate") {
        generateTraining();
      }
    });
  });
});

function analyzeTeam() {
  const result = document.querySelector("#result");

  if (!result) return;

  result.innerHTML = `
    <h3>⚽ Analisi CoachCalcio</h3>
    <p>La tua squadra è pronta per l'analisi.</p>
    <p><strong>Possesso:</strong> 62%</p>
    <p><strong>Pressing:</strong> Alto</p>
    <p><strong>Area da migliorare:</strong> Transizioni difensive</p>
  `;
}

function generateTraining() {
  const result = document.querySelector("#result");

  if (!result) return;

  result.innerHTML = `
    <h3>🏋️ Allenamento consigliato</h3>
    <p><strong>Durata:</strong> 60 minuti</p>
    <p>1. Riscaldamento — 10 min</p>
    <p>2. Possesso palla — 15 min</p>
    <p>3. Pressing — 20 min</p>
    <p>4. Partita a tema — 15 min</p>
  `;
}
