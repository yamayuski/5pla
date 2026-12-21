import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな神社の絵馬所（x=-3〜3, z=0〜12）。絵馬掛け ema, 賽銭箱 saisen, 鈴緒 suzuo, 手水舎 chozu, 鳥居 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a30");
  const wall = b.mat("#5a4a3a");
  const ceil = b.mat("#1a1410");
  b.room("em", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("ema", b.box("ema", [2.0, 1.6, 0.3], [-2.2, 0.9, 3], b.mat("#8a6a40")));
  b.register("saisen", b.box("saisen", [1.0, 0.6, 0.5], [2.2, 0.3, 5.5], b.mat("#503820")));
  b.register("suzuo", b.box("suzuo", [0.2, 2.0, 0.2], [-2.5, 1.5, 8], b.mat("#c0a060")));
  b.register("chozu", b.box("chozu", [1.0, 0.8, 0.7], [2.3, 0.4, 10], b.mat("#707068")));
  b.sign("em-s", ["絵馬所", "願い事は　ひとり　ひとつ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a2a1a", fg: "#f0d8a8" });
  b.lamp("em", [0, 3.0, 3.5999999999999996], "#ffe0b0", 0.09, 6, true);
  b.lamp("em", [0, 3.0, 8.399999999999999], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("em-hito", [0.0, 0, 10.8], { ...fig, cloth: "#080604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("em-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
