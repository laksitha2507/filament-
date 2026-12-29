const playButton = document.querySelector("#play-button");
const buttonLabel = document.querySelector("#button-label");
const instructionsButton = document.querySelector("#instructions-button");
const levelsDialog = document.querySelector("#levels-dialog");
const instructionsDialog = document.querySelector("#instructions-dialog");
const launchButton = document.querySelector("#launch-level");
const selectionNote = document.querySelector("#selection-note");
const instrumentStatus = document.querySelector("#instrument-status");
const message = document.querySelector("#experiment-message");
const lab = document.querySelector(".lab");
const levelCards = document.querySelectorAll(".level-card");

playButton.addEventListener("click", () => levelsDialog.showModal());
instructionsButton.addEventListener("click", () => instructionsDialog.showModal());

levelCards.forEach((card) => {
  card.addEventListener("click", () => {
    levelCards.forEach((levelCard) => {
      const selected = levelCard === card;
      levelCard.classList.toggle("is-selected", selected);
      levelCard.setAttribute("aria-pressed", String(selected));
    });

    selectionNote.textContent = `SELECTED / ${card.dataset.level} — ${card.dataset.name.toUpperCase()}`;
  });
});

launchButton.addEventListener("click", () => {
  const selectedLevel = document.querySelector(".level-card.is-selected");
  if (!selectedLevel) {
    return;
  }

  lab.classList.add("is-running");
  buttonLabel.textContent = "Change level";
  instrumentStatus.textContent = "RUNNING";
  message.textContent = `Level ${selectedLevel.dataset.level} — ${selectedLevel.dataset.name} is live. Watch the interference signal.`;
  levelsDialog.close();
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
