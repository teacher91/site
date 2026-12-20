export const STORAGE_KEY = "prompt-lab-project-v1";
export const MAX_TEST_CASES = 8;
export const MAX_PROMPT_LENGTH = 10000;

const SIGNALS = [
  {
    key: "objective",
    label: "Objectif explicite",
    hint: "Nommez le livrable ou l’action attendue.",
    pattern: /\b(?:objectif|tâche|livrable|rédige|écris|explique|résume|compare|classe|produis|génère|analyse|construis)\b/i
  },
  {
    key: "context",
    label: "Contexte ou audience",
    hint: "Précisez la situation, le public, le niveau ou le destinataire.",
    pattern: /\b(?:contexte|public|destinataire|lecteur|débutant|expert|niveau|pour qui|situation|audience)\b/i
  },
  {
    key: "format",
    label: "Format de sortie",
    hint: "Fixez une structure, une longueur ou un format exploitable.",
    pattern: /\b(?:format|liste|tableau|json|markdown|étapes|paragraphes|longueur|mots|puces|sortie|structure)\b/i
  },
  {
    key: "constraints",
    label: "Contraintes et limites",
    hint: "Indiquez les exclusions, limites ou règles à respecter.",
    pattern: /\b(?:ne pas|n['’]invent|évite|limite|maximum|au plus|doit|doivent|contrainte|interdit|source)\b/i
  },
  {
    key: "examples",
    label: "Exemples ou cas",
    hint: "Ajoutez un exemple représentatif ou un cas limite si utile.",
    pattern: /\b(?:exemple|cas de test|entrée|sortie attendue|exemples)\b/i
  },
  {
    key: "validation",
    label: "Critères de réussite",
    hint: "Définissez ce qui rend la réponse correcte ou utile.",
    pattern: /\b(?:critère|réussite|vérifie|vérification|valide|assertion|attendu)\b/i
  }
];

export const PROMPT_FRAMEWORK = [
  "",
  "## Contexte",
  "[Audience, situation et informations indispensables]",
  "",
  "## Résultat attendu",
  "[Livrable, format et niveau de détail]",
  "",
  "## Contraintes",
  "[Limites, exclusions, sources ou incertitudes à signaler]",
  "",
  "## Vérification",
  "[Critères concrets permettant de relire le résultat]"
].join("\n");

export function analyzePrompt(text) {
  const prompt = String(text || "");
  return SIGNALS.map(({ key, label, hint, pattern }) => ({
    key,
    label,
    hint,
    detected: pattern.test(prompt)
  }));
}

export function buildTestPrompt(prompt, input) {
  const instructions = String(prompt || "").trim();
  const testInput = String(input || "").trim();
  if (instructions.includes("{{input}}")) {
    return instructions.replaceAll("{{input}}", testInput);
  }
  const prefix = instructions || "[Ajoutez les instructions de cette version.]";
  return `${prefix}\n\n--- ENTRÉE DE TEST ---\n${testInput}`;
}

function splitRules(value) {
  return String(value || "").split(/\r?\n/).map((rule) => rule.trim()).filter(Boolean);
}

export function evaluateOutput(output, requiredText, forbiddenText) {
  const response = String(output || "").trim();
  const normalized = response.toLocaleLowerCase("fr");
  const required = splitRules(requiredText);
  const forbidden = splitRules(forbiddenText);
  const missing = required.filter((rule) => !normalized.includes(rule.toLocaleLowerCase("fr")));
  const foundForbidden = forbidden.filter((rule) => normalized.includes(rule.toLocaleLowerCase("fr")));
  const hasAssertions = required.length + forbidden.length > 0;
  const passed = response.length > 0 && hasAssertions && missing.length === 0 && foundForbidden.length === 0;
  return {
    hasOutput: response.length > 0,
    hasAssertions,
    passed,
    assertionCount: required.length + forbidden.length,
    missing,
    foundForbidden
  };
}

function boundedString(value, name, maximum) {
  if (typeof value !== "string") {
    throw new TypeError(`${name} doit être du texte.`);
  }
  if (value.length > maximum) {
    throw new RangeError(`${name} dépasse la limite de ${maximum} caractères.`);
  }
  return value;
}

export function normalizeProject(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError("Le fichier ne contient pas un projet Prompt Lab valide.");
  }
  if (!Array.isArray(value.tests) || value.tests.length > MAX_TEST_CASES) {
    throw new RangeError(`Un projet doit contenir au maximum ${MAX_TEST_CASES} cas de test.`);
  }

  const testIds = new Set();
  const tests = value.tests.map((test, index) => {
    if (!test || typeof test !== "object" || Array.isArray(test)) {
      throw new TypeError(`Le cas de test ${index + 1} est invalide.`);
    }
    const id = boundedString(test.id, `ID du cas ${index + 1}`, 80);
    if (!/^[\w-]+$/.test(id) || testIds.has(id)) {
      throw new TypeError(`L’ID du cas de test ${index + 1} est invalide ou dupliqué.`);
    }
    testIds.add(id);
    return {
      id,
      name: boundedString(test.name, `Nom du cas ${index + 1}`, 80),
      input: boundedString(test.input, `Entrée du cas ${index + 1}`, 4000),
      mustInclude: boundedString(test.mustInclude, `Assertions positives du cas ${index + 1}`, 1000),
      mustAvoid: boundedString(test.mustAvoid, `Assertions négatives du cas ${index + 1}`, 1000),
      outputA: boundedString(test.outputA, `Sortie A du cas ${index + 1}`, 10000),
      outputB: boundedString(test.outputB, `Sortie B du cas ${index + 1}`, 10000)
    };
  });

  return {
    promptA: boundedString(value.promptA, "Prompt A", MAX_PROMPT_LENGTH),
    promptB: boundedString(value.promptB, "Prompt B", MAX_PROMPT_LENGTH),
    runConfig: boundedString(value.runConfig, "Modèle et réglages", 160),
    tests
  };
}
