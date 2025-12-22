import { registerTool, getTools } from "./registry.js";
import convert from "./convert/index.js";
import ktx2 from "./ktx2/index.js";
import gltf from "./gltf/index.js";
import model from "./model/index.js";
import image from "./image/index.js";
import sprite from "./sprite/index.js";
import lod from "./lod/index.js";
import audio from "./audio/index.js";
import scaffold from "./scaffold/index.js";

[convert, ktx2, gltf, model, image, sprite, lod, audio, scaffold].forEach(registerTool);

export { getTools, registerTool };
