import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** パチンコ店のホール（x=-3.5〜3.5, z=0〜12）。台の島 dai, 玉計数機 keisuu, 景品カウンター keihin, 呼出ランプ lamp5, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383040");
  const wall = b.mat("#585068");
  const ceil = b.mat("#443c50");
  b.room("pk", [0, 0, 6.0], 7, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1824"), { locked: true, interactive: false });
  b.register("dai", b.box("dai", [2.4, 1.6, 0.6], [-2.4, 0.8, 5], b.mat("#e8c030")));
  b.register("keisuu", b.box("keisuu", [0.7, 1.2, 0.5], [2.8, 0.6, 4], b.mat("#c8c8c8")));
  b.register("keihin", b.box("keihin", [2.0, 1.0, 0.6], [0, 0.5, 11.5], b.mat("#8a5a3a")));
  b.register("lamp5", b.box("lamp5", [0.3, 0.3, 0.3], [2.5, 2.4, 8], b.mat("#e82020")));
  b.sign("pk-s", ["本日　全台　出玉　無制限", "のめり込みに　ご注意を"], [0.9, 0.5], [0, 2.4, 11.9], Math.PI, { bg: "#a01868", fg: "#ffe8a0" });
  b.lamp("pk", [0, 2.7, 4], "#f0d8f8", 0.14, 7, true);
  b.lamp("pk", [0, 2.7, 9], "#e8d0f0", 0.12, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku6", [2.0, 0, 8.5], { ...fig, cloth: "#281c30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku7", [0, 0, 10.8], { ...fig, cloth: "#0c0810", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
