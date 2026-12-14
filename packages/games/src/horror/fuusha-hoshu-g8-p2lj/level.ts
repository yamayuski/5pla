import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 風力発電機のタワー内部と地上（x=-2〜2, z=0〜14）。制御盤 seigyo, 梯子 hashigo, 工具箱 kogu, 警告灯 keikoku, 地上扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9098");
  const wall = b.mat("#9aa0a8");
  const ceil = b.mat("#505860");
  b.room("fs", [0, 0, 7.0], 4, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040608"), { locked: true, interactive: false });
  b.register("seigyo", b.box("seigyo", [0.9, 1.6, 0.3], [-1.5, 0.8, 2], b.mat("#788088")));
  b.register("hashigo", b.box("hashigo", [0.5, 3.0, 0.1], [1.5, 1.5, 6], b.mat("#a0a0a0")));
  b.register("kogu", b.box("kogu", [0.6, 0.4, 0.4], [-1.4, 0.2, 9], b.mat("#c04020")));
  b.register("keikoku", b.box("keikoku", [0.2, 0.2, 0.2], [1.6, 3.0, 11], b.mat("#d03020")));
  b.sign("fs-s", ["風車タワー", "保守作業中　（単独作業禁止）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#505860", fg: "#f0f8ff" });
  b.lamp("fs", [0, 3.8, 4.2], "#d8e8f8", 0.09, 6, true);
  b.lamp("fs", [0, 3.8, 9.799999999999999], "#d8e8f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fs-hito", [0.0, 0, 12.8], { ...fig, cloth: "#06080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fs-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
