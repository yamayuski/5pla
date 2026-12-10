import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 石材店の彫刻場（x=-3〜3, z=0〜12）。石碑 seki、彫刻台 horidai、注文表 chumon、石粉の箱 ishiko、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484840");
  const wall = b.mat("#888880");
  const ceil = b.mat("#686860");
  b.room("sz", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303028"), { locked: true, interactive: false });
  b.register("seki", b.box("seki", [0.7, 1.4, 0.3], [-2.4, 0.7, 4], b.mat("#6a6a68")));
  b.register("horidai", b.box("horidai", [1.4, 0.8, 1.0], [2.2, 0.4, 6], b.mat("#585850")));
  b.register("chumon", b.box("chumon", [0.6, 0.4, 0.05], [-2.95, 1.5, 8], b.mat("#e0d8c0")));
  b.register("ishiko", b.box("ishiko", [0.8, 0.5, 0.6], [2.4, 0.25, 9.5], b.mat("#c0c0b8")));
  b.sign("sz-s", ["納期", "明朝"], [0.8, 0.4], [0, 2.4, 11.9], Math.PI, { bg: "#181810", fg: "#e8e0b0" });
  b.lamp("sz", [0, 2.7, 4], "#e8e0d0", 0.18, 7, true);
  b.lamp("sz", [0, 2.7, 9], "#e0d8c8", 0.16, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ishiya", [2.0, 0, 8], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sekizo", [0, 0, 11.0], { ...fig, cloth: "#909088", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
