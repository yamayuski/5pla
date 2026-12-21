import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街のゴミ集積所と、物置（x=-3〜3, z=0〜11）。ゴミ袋の山 fukuro2, カラス除けネット net, 当番表 touban, 懐中電灯 light2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505448");
  const wall = b.mat("#686c5c");
  const ceil = b.mat("#24281c");
  b.room("gt", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060804"), { locked: true, interactive: false });
  b.register("fukuro2", b.box("fukuro2", [1.6, 0.9, 1.0], [-1.8, 0.45, 3], b.mat("#404040")));
  b.register("net", b.box("net", [1.4, 0.05, 1.4], [2.4, 1.8, 5], b.mat("#304030")));
  b.register("touban", b.box("touban", [0.4, 0.05, 0.3], [-2.5, 0.95, 7.5], b.mat("#d8d0b0")));
  b.register("light2", b.box("light2", [0.2, 0.2, 0.2], [2.5, 0.95, 9], b.mat("#e0c040")));
  b.sign("gt-s", ["物置", "ゴミ当番　二十袋　確認"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#383c28", fg: "#f0f8d0" });
  b.lamp("gt", [0, 2.3, 3.3], "#d8e0b0", 0.09, 6, true);
  b.lamp("gt", [0, 2.3, 7.699999999999999], "#d8e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gomi-hito", [1.6, 0, 8.8], { ...fig, cloth: "#181810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gomi-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
