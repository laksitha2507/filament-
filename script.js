const playButton = document.querySelector("#play-button");
const buttonLabel = document.querySelector("#button-label");
const message = document.querySelector("#experiment-message");
const lab = document.querySelector(".lab");

playButton.addEventListener("click", () => {
  const isRunning = lab.classList.toggle("is-running");

  buttonLabel.textContent = isRunning ? "Restart experiment" : "Begin experiment";
  message.textContent = isRunning
    ? "Experiment running — watch the interference signal."
    : "A quiet room. A beam of light. Your first experiment awaits.";
});
