import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 観覧車のゴンドラ内（x=-1.2〜1.2, z=0〜4）。座席 zaseki, ぬいぐるみ nui, 窓 mado, 非常ボタン boton, 扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c04060");
  const wall = b.mat("#d05070");
  const ceil = b.mat("#602030");
  b.room("tn", [0, 0, 2.0], 2.4, 4, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 2.4, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030102"), { locked: true, interactive: false });
  b.register("zaseki", b.box("zaseki", [1.8, 0.4, 0.6], [0.0, 0.2, 0.6], b.mat("#a02040")));
  b.register("nui", b.box("nui", [0.4, 0.5, 0.3], [0.5, 0.65, 3.3], b.mat("#e0c080")));
  b.register("mado", b.box("mado", [0.1, 0.8, 1.2], [1.15, 1.2, 2], b.mat("#80a0c0")));
  b.register("boton", b.box("boton", [0.2, 0.2, 0.1], [-1.1, 1.2, 2.5], b.mat("#ff2020")));
  b.sign("tn-s", ["ゴンドラ", "ご乗車ありがとうございます　（頂上で　お待ちください）"], [0.9, 0.45], [0, 2.3, 3.9], Math.PI, { bg: "#802040", fg: "#ffe0e8" });
  b.lamp("tn", [0, 2.0, 1.2], "#ffd0e0", 0.09, 6, true);
  b.lamp("tn", [0, 2.0, 2.8], "#ffd0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tn-hito", [0.0, 0, 3.4], { ...fig, cloth: "#0a0204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tn-hito2", [0, 0, 3.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
