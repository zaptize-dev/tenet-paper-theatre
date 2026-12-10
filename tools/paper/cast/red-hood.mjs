// Auto-registered paper-cut character rig: Chapeuzinho Vermelho
import { createCharacter } from "../_cast_factory.mjs";
const BUILT = createCharacter({
  id: "red-hood",
  name: "Chapeuzinho Vermelho",
  hairStyle: "longWave",
  hat: "red-hood",
  dress: true,
  cape: true,
  palette: {
    skin: "#f6cdb4",
    hair: "#5a3825",
    hairDeep: "#3d2417",
    outfit: "#f3ead6",
    outfitDeep: "#d4c4a8",
    shoe: "#4a2c1d",
    accent: "#d63838",
  },
});
export const character = BUILT.character;
export const rig = BUILT.rig;
