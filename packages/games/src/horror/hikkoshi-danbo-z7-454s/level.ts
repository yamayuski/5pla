import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 引っ越し前夜の1DK（x=-2.5〜2.5, z=0〜9）。段ボール箱 dan1, 食器箱 shokki, 布団袋 futon, 窓 mado, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0c8b8");
  const wall = b.mat("#e0d8c8");
  const ceil = b.mat("#8a8070");
  b.room("hk", [0, 0, 4.5], 5, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("dan1", b.box("dan1", [0.7, 0.7, 0.7], [-1.8, 0.35, 3.0], b.mat("#b89868")));
  b.register("shokki", b.box("shokki", [0.6, 0.5, 0.6], [1.8, 0.25, 4.5], b.mat("#b08858")));
  b.register("futon", b.box("futon", [1.0, 0.8, 1.6], [-1.6, 0.4, 6.0], b.mat("#d8d8e0")));
  b.register("mado", b.box("mado", [1.2, 1.2, 0.1], [2.4, 1.4, 7.5], b.mat("#101830")));
  b.sign("hk-s", ["退去", "退去日　明日　（敷金精算立会あり）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#404040", fg: "#f0f0f0" });
  b.lamp("hk", [0, 2.3, 2.6999999999999997], "#fff0d0", 0.09, 6, true);
  b.lamp("hk", [0, 2.3, 6.3], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 7.8], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
