import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の縁日跡の、射的の屋台（x=-3〜3, z=0〜11）。景品棚 keihin, コルク銃 cork, 弾箱 tama, 的 mato, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a40");
  const wall = b.mat("#7a5a50");
  const ceil = b.mat("#281c18");
  b.room("eg", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("keihin", b.box("keihin", [1.6, 1.4, 0.4], [-1.6, 0.7, 3], b.mat("#a08060")));
  b.register("cork", b.box("cork", [0.1, 0.1, 0.8], [2.4, 0.9, 4.8], b.mat("#704830")));
  b.register("tama", b.box("tama", [0.4, 0.15, 0.3], [-2.5, 0.8, 7.5], b.mat("#c0a070")));
  b.register("mato", b.box("mato", [0.5, 0.5, 0.05], [2.9, 1.6, 9.2], b.mat("#d03030")));
  b.sign("eg-s", ["射的", "一回　三百円　五発"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503028", fg: "#ffe8d8" });
  b.lamp("eg", [0, 2.4, 3.3], "#ffb090", 0.09, 6, true);
  b.lamp("eg", [0, 2.4, 7.699999999999999], "#ffb090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shateki-hito", [1.6, 0, 8.8], { ...fig, cloth: "#1c1008", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shateki-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
