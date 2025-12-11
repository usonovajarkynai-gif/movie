import boundaries from "eslint-plugin-boundaries";

export const eslintBoundariesConfig = {
  files: ["**/*.{ts,tsx}"], // ⬅️ обязательно
  plugins: {
    boundaries,
  },
  settings: {
    "import/resolver": {
      typescript: {
        alwaysTryTypes: true,
        project: "./tsconfig.app.json",
      },
    },
    "boundaries/elements": [
      { type: "app", pattern: "./src/app" },
      { type: "pages", pattern: "./src/pages/*" },
      { type: "widgets", pattern: "./src/widgets/*" },
      { type: "features", pattern: "./src/features/*" },
      { type: "entities", pattern: "./src/entities/*" },
      { type: "shared", pattern: "./src/shared" },
    ],
  },
  rules: {
    "boundaries/element-types": [
      "error",
      {
        default: "allow",
        rules: [
          {
            from: "shared",
            disallow: ["app", "features", "widgets", "pages", "entities"],
            message:
              "Низкий слой (${file.type}) не может импортировать высокий (${dependency.type})",
          },
          {
            from: "entities",
            disallow: ["app", "features", "widgets", "pages"],
            message:
              "Низкий слой (${file.type}) не может импортировать высокий (${dependency.type})",
          },
          {
            from: "features",
            disallow: ["app", "widgets", "pages"],
            message:
              "Низкий слой (${file.type}) не может импортировать высокий (${dependency.type})",
          },
          {
            from: "widgets",
            disallow: ["app", "pages"],
            message:
              "Низкий слой (${file.type}) не может импортировать высокий (${dependency.type})",
          },
          {
            from: "pages",
            disallow: ["app"],
            message:
              "Низкий слой (${file.type}) не может импортировать высокий (${dependency.type})",
          },
        ],
      },
    ],
    "boundaries/entry-point": [
      "error",
      {
        default: "disallow",
        message:
          "Импортируй модуль (${file.type}) только через public API. Прямой импорт из ${dependency.source} запрещён",
        rules: [
          { target: ["app", "shared"], allow: "**" },
          { target: ["pages", "widgets", "features", "entities"], allow: ["index.ts", "index.tsx", "*.page.tsx"] },
        ],
      },
    ],
  },
};
