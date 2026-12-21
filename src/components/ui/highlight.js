// A small, dependency-free syntax highlighter for the short illustrative
// snippets on the case study pages. It is not a full parser: it only has to
// tell comments, strings, keywords, numbers, and a few other shapes apart.

const JS_KEYWORDS = new Set(
  (
    "import export from default const let var function return if else for while switch case break " +
    "continue new class extends async await try catch finally throw typeof instanceof in of type " +
    "interface enum as implements readonly void null undefined true false this"
  ).split(" ")
);

const TYPE_WORDS = new Set(
  "string number boolean unknown any never object Promise Record Array".split(" ")
);

const JS_RULES = [
  ["comment", /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
  ["string", /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/y],
  ["number", /\b\d+(?:\.\d+)?\b/y],
  ["word", /[A-Za-z_$][\w$]*/y],
  ["punct", /[{}()[\];,.<>:=+\-*/!?&|]+/y],
  ["space", /\s+/y],
];

const YAML_RULES = [
  ["comment", /#[^\n]*/y],
  ["string", /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/y],
  ["key", /[A-Za-z_][\w.-]*(?=\s*:)/y],
  ["variable", /\$\{\{[^}]*\}\}/y],
  ["number", /\b\d+(?:\.\d+)?\b/y],
  ["word", /[A-Za-z_][\w./@-]*/y],
  ["punct", /[:\-|>[\]{},]+/y],
  ["space", /\s+/y],
];

function tokenize(code, rules, classify) {
  const tokens = [];
  let index = 0;
  while (index < code.length) {
    let matched = false;
    for (const [type, pattern] of rules) {
      pattern.lastIndex = index;
      const match = pattern.exec(code);
      if (match && match.index === index && match[0].length > 0) {
        const value = match[0];
        tokens.push({ type: classify ? classify(type, value, code, index) : type, value });
        index += value.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      tokens.push({ type: "plain", value: code[index] });
      index += 1;
    }
  }
  return tokens;
}

function classifyJs(type, value, code, index) {
  if (type !== "word") return type;
  if (JS_KEYWORDS.has(value)) return "keyword";
  if (TYPE_WORDS.has(value) || /^[A-Z]/.test(value)) return "type";
  if (code[index + value.length] === "(") return "function";
  return "plain";
}

export function highlight(code, language) {
  if (language === "yaml" || language === "yml") {
    return tokenize(code, YAML_RULES, (type, value) =>
      type === "word" && /^(true|false|null)$/.test(value) ? "keyword" : type
    );
  }
  return tokenize(code, JS_RULES, classifyJs);
}
