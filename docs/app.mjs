import {
  analyzePrompt,
  buildTestPrompt,
  evaluateOutput,
  MAX_TEST_CASES,
  MAX_PROMPT_LENGTH,
  normalizeProject,
  PROMPT_FRAMEWORK,
  STORAGE_KEY
} from "./optimizer-core.mjs";

const $ = (selector, root = document) => root.querySelector(selector);
const emptyProject = () => ({ promptA: "", promptB: "", runConfig: "", tests: [] });
const promptAField = $("#prompt-a");
const promptBField = $("#prompt-b");
const testList = $("#test-list");
const appStatus = $("#app-status");
const storageStatus = $("#storage-status");
const evaluationSummary = $("#evaluation-summary");
let nextTestId = 0;
let evaluationIsCurrent = false;

function readProject() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return emptyProject();
    return normalizeProject(JSON.parse(saved));
  } catch (error) {
    console.error("Could not read the saved Prompt Lab project.", error);
    storageStatus.textContent = "Le projet local n’a pas pu être lu. Une nouvelle session démarre; exportez régulièrement vos données.";
    return emptyProject();
  }
}

let project = readProject();

function saveProject() {
  try {
    project = normalizeProject(project);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    storageStatus.textContent = "Projet sauvegardé dans le stockage local de ce navigateur.";
  } catch (error) {
    console.error("Could not save the Prompt Lab project.", error);
    storageStatus.textContent = "Sauvegarde locale impossible. Exportez le projet JSON pour conserver vos modifications.";
  }
}

function setStatus(message) {
  appStatus.textContent = message;
}

function markEvaluationStale() {
  if (!evaluationIsCurrent) return;
  evaluationIsCurrent = false;
  evaluationSummary.classList.add("is-stale");
  evaluationSummary.textContent = "Le projet a changé depuis cette comparaison. Relancez l’évaluation pour actualiser les résultats.";
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderSignals(container, prompt) {
  container.replaceChildren();
  for (const signal of analyzePrompt(prompt)) {
    const item = createElement("li", `signal-item${signal.detected ? " signal-found" : ""}`);
    const state = createElement("span", "signal-state", signal.detected ? "Indice repéré" : "Non repéré");
    const label = createElement("strong", "", signal.label);
    const hint = createElement("p", "", signal.hint);
    item.append(state, label, hint);
    container.append(item);
  }
}

function renderDiagnostics() {
  renderSignals($("#signals-a"), project.promptA);
  renderSignals($("#signals-b"), project.promptB);
}

function renderRuleList(container, text, className, emptyText) {
  const rules = String(text || "").split(/\r?\n/).map((rule) => rule.trim()).filter(Boolean);
  if (!rules.length) {
    container.append(createElement("p", `${className} none`, emptyText));
    return;
  }
  for (const rule of rules) container.append(createElement("p", className, rule));
}

function makeOutputColumn(test, variant) {
  const fieldName = variant === "A" ? "outputA" : "outputB";
  const column = createElement("div", "output-column");
  const label = createElement("label");
  const chip = createElement("span", `version-chip${variant === "B" ? " version-chip-b" : ""}`, variant);
  const fieldId = `output-${variant.toLowerCase()}-${test.id}`;
  label.htmlFor = fieldId;
  label.append(chip, document.createTextNode(`Sortie ${variant} — collez la réponse`));

  const textarea = createElement("textarea");
  textarea.id = fieldId;
  textarea.rows = 5;
  textarea.maxLength = 10000;
  textarea.placeholder = "Lancez le prompt préparé dans votre outil, puis collez la sortie ici.";
  textarea.value = test[fieldName];
  textarea.dataset.testId = test.id;
  textarea.dataset.field = fieldName;

  const badge = createElement("span", "eval-badge", "À évaluer");
  badge.dataset.evalBadge = variant;
  column.append(label, textarea, badge);
  return column;
}

function makePreparedPrompt(test, variant) {
  const isB = variant === "B";
  const prompt = isB ? project.promptB : project.promptA;
  const group = createElement("div", "prepared-prompt");
  group.append(createElement("h5", "", `PROMPT ${variant} + ENTRÉE`));
  const preview = createElement("pre");
  preview.dataset.preview = variant;
  preview.textContent = buildTestPrompt(prompt, test.input);
  const button = createElement("button", "button button-outline");
  button.type = "button";
  button.textContent = `Copier le test ${variant}`;
  button.dataset.action = "copy-test";
  button.dataset.testId = test.id;
  button.dataset.variant = variant;
  group.append(preview, button);
  return group;
}

function makeTestCard(test, index) {
  const card = createElement("article", "case-card");
  card.dataset.caseId = test.id;
  const header = createElement("div", "case-card-header");
  header.append(createElement("span", "case-index", `CAS ${String(index + 1).padStart(2, "0")}`));
  header.append(createElement("h4", "", test.name || `Cas de test ${index + 1}`));
  const remove = createElement("button", "delete-case", "Retirer");
  remove.type = "button";
  remove.dataset.action = "delete-test";
  remove.dataset.testId = test.id;
  remove.setAttribute("aria-label", `Retirer le cas ${test.name || index + 1}`);
  header.append(remove);

  const detail = createElement("div", "case-detail");
  const inputBlock = createElement("div");
  inputBlock.append(createElement("h5", "", "ENTRÉE UTILISATEUR"), createElement("p", "", test.input));
  const rules = createElement("div", "assertion-list");
  rules.append(createElement("h5", "", "ASSERTIONS FIXES"));
  renderRuleList(rules, test.mustInclude, "required-rule", "Aucune phrase obligatoire.");
  renderRuleList(rules, test.mustAvoid, "avoid", "Aucune exclusion définie.");
  detail.append(inputBlock, rules);

  const details = createElement("details", "prepared-details");
  details.append(createElement("summary", "", "Afficher et copier les essais complets"));
  const prepared = createElement("div", "prepared-grid");
  prepared.append(makePreparedPrompt(test, "A"), makePreparedPrompt(test, "B"));
  details.append(prepared);

  const outputs = createElement("div", "outputs-grid");
  outputs.append(makeOutputColumn(test, "A"), makeOutputColumn(test, "B"));
  card.append(header, detail, details, outputs);
  return card;
}

function renderTests() {
  testList.replaceChildren();
  $("#case-count").textContent = `${project.tests.length} / ${MAX_TEST_CASES}`;
  if (project.tests.length === 0) {
    testList.append(createElement("p", "empty-state", "Aucun cas pour l’instant. Ajoutez une demande représentative, puis définissez au moins une assertion pour pouvoir comparer."));
    return;
  }
  project.tests.forEach((test, index) => testList.append(makeTestCard(test, index)));
}

function updatePromptPreviews() {
  for (const card of testList.querySelectorAll(".case-card")) {
    const test = project.tests.find((item) => item.id === card.dataset.caseId);
    if (!test) continue;
    for (const variant of ["A", "B"]) {
      const prompt = variant === "A" ? project.promptA : project.promptB;
      const preview = card.querySelector(`[data-preview="${variant}"]`);
      if (preview) preview.textContent = buildTestPrompt(prompt, test.input);
    }
  }
}

function renderProject() {
  promptAField.value = project.promptA;
  promptBField.value = project.promptB;
  $("#run-config").value = project.runConfig;
  $("#count-a").textContent = `${project.promptA.length} / ${MAX_PROMPT_LENGTH.toLocaleString("fr-FR")}`;
  $("#count-b").textContent = `${project.promptB.length} / ${MAX_PROMPT_LENGTH.toLocaleString("fr-FR")}`;
  renderDiagnostics();
  renderTests();
}

function getTest(testId) {
  return project.tests.find((test) => test.id === testId);
}

async function copyText(text, successMessage) {
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
    await navigator.clipboard.writeText(text);
    setStatus(successMessage);
  } catch (error) {
    console.error("Could not copy text to clipboard.", error);
    setStatus("Copie impossible dans ce navigateur. Le texte complet reste visible dans l’aperçu du test.");
  }
}

function getEvaluation(test, variant) {
  const output = variant === "A" ? test.outputA : test.outputB;
  return evaluateOutput(output, test.mustInclude, test.mustAvoid);
}

function evaluationLabel(result) {
  if (!result.hasOutput) return { label: "Sortie manquante", className: "is-neutral" };
  if (!result.hasAssertions) return { label: "Sortie saisie · sans assertion", className: "is-neutral" };
  if (result.passed) return { label: `Assertions satisfaites (${result.assertionCount}/${result.assertionCount})`, className: "is-pass" };
  const problems = [];
  if (result.missing.length) problems.push(`${result.missing.length} attendu(s) absent(s)`);
  if (result.foundForbidden.length) problems.push(`${result.foundForbidden.length} élément(s) interdit(s)`);
  return { label: `À revoir · ${problems.join(", ")}`, className: "is-fail" };
}

function summarizeVariant(variant, results) {
  const scored = results.map((result) => result[variant]).filter((item) => item.hasAssertions);
  const passed = scored.filter((item) => item.passed).length;
  const unscored = results.length - scored.length;
  if (!scored.length) return `${variant} : aucun cas mesurable — ajoutez des assertions et collez des sorties.`;
  const suffix = unscored ? `; ${unscored} cas sans assertion` : "";
  return `${variant} : ${passed}/${scored.length} cas conformes aux assertions${suffix}.`;
}

function evaluateAll() {
  if (!project.tests.length) {
    setStatus("Ajoutez au moins un cas de test avant de lancer la comparaison.");
    return;
  }
  const results = project.tests.map((test) => ({
    id: test.id,
    A: getEvaluation(test, "A"),
    B: getEvaluation(test, "B")
  }));

  for (const result of results) {
    const card = Array.from(testList.querySelectorAll(".case-card")).find((item) => item.dataset.caseId === result.id);
    if (!card) continue;
    for (const variant of ["A", "B"]) {
      const badge = card.querySelector(`[data-eval-badge="${variant}"]`);
      const outcome = evaluationLabel(result[variant]);
      badge.textContent = outcome.label;
      badge.className = `eval-badge ${outcome.className}`;
    }
  }

  evaluationIsCurrent = true;
  evaluationSummary.classList.remove("is-stale");
  evaluationSummary.textContent = `${summarizeVariant("A", results)} ${summarizeVariant("B", results)} Ces assertions ne remplacent pas une relecture qualitative.`;
  setStatus("Comparaison calculée localement à partir des réponses collées et des assertions enregistrées.");
}

function newTestId() {
  nextTestId += 1;
  return `case-${Date.now()}-${nextTestId}`;
}

function addTest(test) {
  project.tests.push(test);
  renderTests();
  saveProject();
  markEvaluationStale();
}

function downloadProject() {
  try {
    const content = JSON.stringify({ format: "prompt-lab-v1", ...project }, null, 2);
    const file = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `prompt-lab-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Export JSON téléchargé.");
  } catch (error) {
    console.error("Could not export the Prompt Lab project.", error);
    setStatus("Export impossible. Vos données sont toujours disponibles dans le navigateur.");
  }
}

promptAField.addEventListener("input", () => {
  project.promptA = promptAField.value;
  $("#count-a").textContent = `${project.promptA.length} / ${MAX_PROMPT_LENGTH.toLocaleString("fr-FR")}`;
  renderSignals($("#signals-a"), project.promptA);
  updatePromptPreviews();
  saveProject();
  markEvaluationStale();
});

promptBField.addEventListener("input", () => {
  project.promptB = promptBField.value;
  $("#count-b").textContent = `${project.promptB.length} / ${MAX_PROMPT_LENGTH.toLocaleString("fr-FR")}`;
  renderSignals($("#signals-b"), project.promptB);
  updatePromptPreviews();
  saveProject();
  markEvaluationStale();
});

$("#run-config").addEventListener("input", (event) => {
  project.runConfig = event.currentTarget.value;
  saveProject();
  markEvaluationStale();
});

$("#copy-a-to-b").addEventListener("click", () => {
  project.promptB = project.promptA;
  promptBField.value = project.promptB;
  renderProject();
  saveProject();
  markEvaluationStale();
  setStatus("A a été copiée dans B. Modifiez une seule hypothèse avant de comparer.");
});

$("#append-framework").addEventListener("click", () => {
  const startingPrompt = project.promptB || project.promptA;
  if (!startingPrompt.trim()) {
    setStatus("Collez d’abord un prompt dans A, puis ajoutez un canevas à B.");
    promptAField.focus();
    return;
  }
  project.promptB = `${startingPrompt.trim()}\n${PROMPT_FRAMEWORK}`;
  renderProject();
  saveProject();
  markEvaluationStale();
  setStatus("Canevas ajouté à B. Remplacez les indications entre crochets par vos exigences.");
});

$("#load-example").addEventListener("click", () => {
  const hasWork = project.promptA || project.promptB || project.tests.length;
  if (hasWork && !window.confirm("Remplacer le projet actuel par l’exemple ? Exportez-le d’abord si vous souhaitez le garder.")) return;
  project = {
    promptA: "Explique le sujet demandé.",
    promptB: "Explique le sujet demandé à un public débutant.",
    runConfig: "Même modèle et mêmes réglages pour A et B",
    tests: [{
      id: newTestId(),
      name: "Explication accessible",
      input: "Pourquoi le ciel paraît-il bleu ?",
      mustInclude: "lumière",
      mustAvoid: "",
      outputA: "",
      outputB: ""
    }]
  };
  evaluationIsCurrent = false;
  evaluationSummary.classList.remove("is-stale");
  evaluationSummary.textContent = "Exemple chargé. Lancez les deux versions, collez les réponses et appliquez la même assertion.";
  renderProject();
  saveProject();
  setStatus("Exemple prêt. Il ne contient pas de résultats préfabriqués.");
});

$("#test-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (project.tests.length >= MAX_TEST_CASES) {
    setStatus(`Limite atteinte : ${MAX_TEST_CASES} cas. Retirez-en un avant d’en ajouter un autre.`);
    return;
  }
  const input = $("#case-input").value.trim();
  if (!input) {
    $("#case-input").focus();
    setStatus("Ajoutez une entrée représentative pour ce cas de test.");
    return;
  }
  const name = $("#case-name").value.trim() || `Cas de test ${project.tests.length + 1}`;
  addTest({
    id: newTestId(),
    name,
    input,
    mustInclude: $("#case-include").value.trim(),
    mustAvoid: $("#case-exclude").value.trim(),
    outputA: "",
    outputB: ""
  });
  event.currentTarget.reset();
  evaluationSummary.textContent = "Cas ajouté. Exécutez les deux versions sur la même entrée.";
  setStatus("Cas de test ajouté et sauvegardé localement.");
});

testList.addEventListener("input", (event) => {
  const field = event.target;
  const test = getTest(field.dataset.testId);
  if (!test || !field.dataset.field) return;
  test[field.dataset.field] = field.value;
  saveProject();
  markEvaluationStale();
});

testList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const test = getTest(button.dataset.testId);
  if (!test) return;

  if (button.dataset.action === "delete-test") {
    const removedIndex = project.tests.findIndex((item) => item.id === test.id);
    project.tests = project.tests.filter((item) => item.id !== test.id);
    renderTests();
    saveProject();
    markEvaluationStale();
    const remainingButtons = testList.querySelectorAll(".delete-case");
    if (remainingButtons.length) remainingButtons[Math.min(removedIndex, remainingButtons.length - 1)].focus();
    else $("#case-input").focus();
    setStatus("Cas de test retiré.");
    return;
  }

  if (button.dataset.action === "copy-test") {
    const variant = button.dataset.variant;
    const prompt = variant === "A" ? project.promptA : project.promptB;
    const details = button.closest("details");
    if (details) details.open = true;
    await copyText(buildTestPrompt(prompt, test.input), `Prompt ${variant} et entrée de test copiés.`);
  }
});

testList.addEventListener("change", (event) => {
  const field = event.target;
  const test = getTest(field.dataset.testId);
  if (!test || !field.dataset.field) return;
  test[field.dataset.field] = field.value;
  saveProject();
  markEvaluationStale();
});

document.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-copy-version]");
  if (!button) return;
  const variant = button.dataset.copyVersion;
  const prompt = variant === "A" ? project.promptA : project.promptB;
  if (!prompt.trim()) {
    setStatus(`Le prompt ${variant} est vide.`);
    return;
  }
  await copyText(prompt, `Prompt ${variant} copié.`);
});

$("#evaluate-all").addEventListener("click", evaluateAll);
$("#export-project").addEventListener("click", downloadProject);

$("#import-project").addEventListener("change", async (event) => {
  const importInput = event.currentTarget;
  const file = importInput.files?.[0];
  if (!file) return;
  if (file.size > 250000) {
    setStatus("Le fichier dépasse 250 Ko. Choisissez un export Prompt Lab plus petit.");
    importInput.value = "";
    return;
  }
  try {
    const imported = JSON.parse(await file.text());
    project = normalizeProject(imported);
    evaluationIsCurrent = false;
    evaluationSummary.classList.remove("is-stale");
    evaluationSummary.textContent = "Projet importé. Les anciennes évaluations doivent être relancées.";
    renderProject();
    saveProject();
    setStatus("Projet JSON importé et enregistré dans ce navigateur.");
  } catch (error) {
    console.error("Could not import the Prompt Lab project.", error);
    setStatus(`Import refusé : ${error.message}`);
  } finally {
    importInput.value = "";
  }
});

renderProject();
