"use strict";

const form = document.querySelector("#optimizer-form");
const requestField = document.querySelector("#request");
const characterCount = document.querySelector("#char-count");
const resultPanel = document.querySelector("#result");
const optimizedPrompt = document.querySelector("#optimized-prompt");
const copyButton = document.querySelector("#copy-prompt");
const editButton = document.querySelector("#edit-request");
const statusMessage = document.querySelector("#status");

function buildOptimizedPrompt(request) {
  const cleanedRequest = request.trim().replace(/\n{3,}/g, "\n\n");
  return [
    "Agis comme un assistant compétent et rigoureux. Réponds à la demande ci-dessous.",
    "## Demande",
    cleanedRequest,
    "## Consignes",
    "- Réponds d’abord au besoin principal, sans digression.",
    "- Respecte le contexte et les contraintes indiqués dans la demande.",
    "- Si une ambiguïté change sensiblement la réponse, pose une question courte ; sinon, indique l’hypothèse retenue.",
    "- N’invente pas de faits, de chiffres ou de sources. Signale les incertitudes.",
    "- Garde un niveau de détail adapté à la demande.",
    "## Format",
    "Choisis la présentation la plus utile (texte, étapes, liste ou tableau) et rends le résultat directement exploitable."
  ].join("\n\n");
}

requestField.addEventListener("input", () => {
  characterCount.textContent = `${requestField.value.length} / 2500`;
  requestField.setCustomValidity("");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const request = requestField.value.trim();
  if (!request) {
    requestField.setCustomValidity("Écrivez votre demande avant de l’optimiser.");
    requestField.reportValidity();
    requestField.focus();
    return;
  }

  optimizedPrompt.value = buildOptimizedPrompt(request);
  resultPanel.hidden = false;
  statusMessage.textContent = "Prompt prêt. Relisez-le, puis copiez-le dans votre assistant IA.";
  resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  resultPanel.focus();
});

copyButton.addEventListener("click", async () => {
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
    await navigator.clipboard.writeText(optimizedPrompt.value);
    statusMessage.textContent = "Prompt copié dans le presse-papiers.";
  } catch (error) {
    console.error("Could not copy the optimized prompt.", error);
    optimizedPrompt.focus();
    optimizedPrompt.select();
    statusMessage.textContent = "Copie automatique indisponible. Le prompt est sélectionné : copiez-le manuellement.";
  }
});

editButton.addEventListener("click", () => {
  requestField.focus();
  requestField.scrollIntoView({ behavior: "smooth", block: "center" });
});
