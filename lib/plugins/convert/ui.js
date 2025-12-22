import { createStepUI } from "../../utils/stepui.js";
import { getSteps } from "./config.js";

const ui = createStepUI({
  title: "格式转换工具",
  getSteps
});

export const { runInteractive, showSummary } = ui;
