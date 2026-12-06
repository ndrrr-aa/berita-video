import { config } from "@remotion/eslint-config-flat";

export default [
  ...config,
  {
    // Skrip Node biasa (bukan komponen Remotion): boleh memakai API Node dan
    // Math.random karena dijalankan sekali, bukan tiap frame.
    files: ["scripts/**/*.mjs"],
    languageOptions: {
      globals: {
        process: "readonly",
        Buffer: "readonly",
        console: "readonly",
      },
    },
    rules: {
      "@remotion/deterministic-randomness": "off",
    },
  },
];
