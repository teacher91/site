"use strict";

const form = document.querySelector("#prompt-form");
const ideaField = document.querySelector("#idea");
const contextField = document.querySelector("#context");
const useCaseField = document.querySelector("#use-case");
const formatField = document.querySelector("#format");
const ideaCount = document.querySelector("#idea-count");
const resultPanel = document.querySelector("#result-panel");
const promptOutput = document.querySelector("#prompt-output");
const copyButton = document.querySelector("#copy-button");
const editButton = document.querySelector("#edit-button");
const statusMessage = document.querySelector("#status-message");

const roles = {
  general: "un assistant rigoureux et pédagogue",
  writing: "un rédacteur attentif au ton et au lectorat",
  learning: "un enseignant qui explique avec clarté et sans jargon inutile",
  coding: "un développeur expérimenté qui privilégie des solutions simples et vérifiables",
  research: "un analyste qui distingue les faits, les hypothèses et les incertitudes",
  visual: "un directeur artistique qui décrit précisément une intention visuelle"
};

const formats = {
  steps: "Présente la réponse en étapes numérotées, avec une action concrète par étape.",
  bullets: "Présente les éléments essentiels dans une liste courte à puces.",
  table: "Présente les options dans un tableau comparatif, puis formule une conclusion concise.",
  draft: "Rédige directement une première version exploitable, sans préambule inutile."
};

ideaField.addEventListener("input", () => {
  ideaCount.textContent = `${ideaField.value.length} / 1600`;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const idea = ideaField.value.trim();

  if (!idea) {
    ideaField.setCustomValidity("Décrivez votre idée pour composer une consigne.");
    ideaField.reportValidity();
    ideaField.focus();
    return;
  }

  ideaField.setCustomValidity("");
  const context = contextField.value.trim();
  const prompt = [
    `Agis comme ${roles[useCaseField.value]}.`,
    `\nOBJECTIF\n${idea}`,
    `\nCONTEXTE\n${context || "Aucun contexte complémentaire n’a été fourni. N’invente pas de détails sur la situation."}`,
    `\nFORMAT ATTENDU\n${formats[formatField.value]}`,
    "\nCONSIGNES DE QUALITÉ\n- Commence par répondre à l’objectif, sans digression.\n- Si une information essentielle manque, pose jusqu’à trois questions ciblées avant de conclure.\n- Signale clairement toute hypothèse et n’invente ni source ni donnée."
  ].join("\n");

  promptOutput.textContent = prompt;
  resultPanel.hidden = false;
  statusMessage.textContent = "Consigne prête. Relisez-la et adaptez les détails avant de l’utiliser.";
  resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptOutput.textContent);
    statusMessage.textContent = "Consigne copiée dans le presse-papiers.";
  } catch (error) {
    statusMessage.textContent = "Copie automatique indisponible. Sélectionnez le texte ci-dessus pour le copier.";
  }
});

editButton.addEventListener("click", () => {
  ideaField.focus();
  ideaField.scrollIntoView({ behavior: "smooth", block: "center" });
});
