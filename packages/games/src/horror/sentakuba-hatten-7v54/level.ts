import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 洋館のランドリー室（x=-3〜3, z=0〜10）。洗濯機 sentaku、物干し洗濯紐 himo、アイロン台 iron、石炭ストーブ stove2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c58");
  const wall = b.mat("#787c76");
  const ceil = b.mat("#404440");
  b.room("sh4", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#141614"), { locked: true, interactive: false });
  b.register("sentaku", b.box("sentaku", [0.9, 1.0, 0.8], [-2.3, 0.5, 4], b.mat("#d0d0c8")));
  b.register("himo", b.box("himo", [3.0, 0.5, 0.04], [0, 2.0, 6], b.mat("#e8e0d0")));
  b.register("iron", b.box("iron", [1.4, 0.9, 0.5], [2.2, 0.45, 5], b.mat("#c8c0a8")));
  b.register("stove2", b.box("stove2", [0.7, 1.0, 0.7], [2.4, 0.5, 8.5], b.mat("#303030")));
  b.sign("sh4-s", ["洗濯室", "シーツは　日曜に"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#d8d4c8", fg: "#404038" });
  b.lamp("sh4", [0, 2.4, 3], "#e0d8b8", 0.08, 5, true);
  b.lamp("sh4", [0, 2.4, 7], "#d8d0b0", 0.06, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("meido", [1.7, 0, 8.6], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("meido2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
