import { createStepUI } from "../../utils/stepui.js";
import { getSteps } from "./config.js";

const ui = createStepUI({
  title: "模型压缩工具",
  getSteps
});

export const { runInteractive, showSummary } = ui;
