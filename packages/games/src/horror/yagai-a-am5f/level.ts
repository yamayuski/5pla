import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山あいの野外音楽堂（x=-3〜3, z=0〜12）。ステージ stage, 譜面台 fumen, 客席の椅子 isu, 音響卓 onkyo, 出口の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7068");
  const wall = b.mat("#4a5048");
  const ceil = b.mat("#0c1210");
  b.room("ya", [0, 0, 6.0], 6, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000402"), { locked: true, interactive: false });
  b.register("stage", b.box("stage", [3.0, 0.4, 2.0], [0.0, 0.2, 9.4], b.mat("#5a5a58")));
  b.register("fumen", b.box("fumen", [0.5, 1.2, 0.4], [-1.4, 0.6, 7.4], b.mat("#303030")));
  b.register("isu", b.box("isu", [2.0, 0.5, 0.6], [1.2, 0.25, 3.0], b.mat("#4a6a4a")));
  b.register("onkyo", b.box("onkyo", [1.0, 0.8, 0.7], [-2.2, 0.4, 4.6], b.mat("#2a2a2e")));
  b.sign("ya-s", ["客席", "公演中　以外の　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0c1210", fg: "#c0e0d0" });
  b.lamp("ya", [0, 4.8, 3.5999999999999996], "#c0e0d0", 0.09, 6, true);
  b.lamp("ya", [0, 4.8, 8.399999999999999], "#c0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ya-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ya-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
