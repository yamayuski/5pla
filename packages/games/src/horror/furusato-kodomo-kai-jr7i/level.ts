import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の倉庫（x=-2.5〜2.5, z=0〜10）。参加者名簿 meibo6、懐中電灯の籠 kagodentou、お面 omen、スタンプ台 stamp、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605850");
  const wall = b.mat("#807868");
  const ceil = b.mat("#483e34");
  b.room("fk", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1810"), { locked: true, interactive: false });
  b.register("meibo6", b.box("meibo6", [0.5, 0.04, 0.4], [0.5, 0.9, 3.5], b.mat("#e8e0c8")));
  b.register("kagodentou", b.box("kagodentou", [0.6, 0.4, 0.4], [-2.2, 0.2, 5], b.mat("#785830")));
  b.register("omen", b.box("omen", [0.4, 0.4, 0.1], [2.45, 1.6, 6], b.mat("#e8e0d0")));
  b.register("stamp", b.box("stamp", [0.3, 0.2, 0.3], [1.8, 0.9, 8], b.mat("#c02020")));
  b.sign("fk-s", ["肝試し大会", "ゴールは　ここ"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#201830", fg: "#f0d0ff" });
  b.lamp("fk", [0, 2.4, 3], "#d8c8a0", 0.1, 5, true);
  b.lamp("fk", [0, 2.4, 7], "#d0c098", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo", [1.8, 0, 8.6], { ...fig, cloth: "#a09080", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomo2", [0, 0, 9.2], { ...fig, cloth: "#0c0c10", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
