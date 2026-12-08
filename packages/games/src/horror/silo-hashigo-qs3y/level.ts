import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * サイロの内部（円筒を四角で近似、x=-2.5〜2.5, z=0〜10）。梯子 ladder（register、奥壁）、段数表示 steps、
 * 干し草 hay、出口 exit-door。人影 farmer は梯子の上方、below は足元の暗がり。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a50");
  const wall = b.mat("#8a8a84");
  const ceil = b.mat("#5a5a56");
  b.room("silo", [0, 0, 5], 5, 10, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.6, [0, 0.9, 2.0], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#6a5a40"), { locked: true, interactive: false });
  b.register("ladder", b.box("ladder", [0.6, 3.4, 0.1], [0, 1.7, 9.9], b.mat("#6a6a70"), { collide: false }));
  b.box("hay", [2, 0.8, 2], [-1.4, 0.4, 7], b.mat("#c8b050"));
  b.register("pitchfork", b.box("pitchfork", [0.05, 1.4, 0.05], [1.6, 0.7, 8.5], b.mat("#6a4a2a"), { collide: false }));
  b.sign("steps", ["梯子　四十二段", "いま　十八段"], [0.9, 0.4], [-1.6, 2.2, 9.9], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.sign("rule", ["サイロ内　立入禁止", "ガス発生の恐れあり"], [1.2, 0.5], [-2.45, 1.6, 4], Math.PI / 2, { bg: "#d03030", fg: "#fff" });
  b.lamp("silo", [0, 3.2, 3], "#ffe8b0", 0.35, 8, true);
  b.lamp("silo", [0, 3.2, 8], "#ffd890", 0.3, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("farmer", [0, 0, 9.3], { ...fig, cloth: "#5a6a3a", height: 1.2 }, false).rotation.y = Math.PI;
  b.figure("below", [1.0, 0, 3.0], { ...fig, cloth: "#202018", longHair: true }, false).rotation.y = 0;
  return {};
};
