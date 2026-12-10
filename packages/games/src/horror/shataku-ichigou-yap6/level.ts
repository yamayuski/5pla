import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 社宅の廊下（x=-1.5〜1.5, z=0〜14）。郵便受け mailbox、回覧板 circ、ドアスコープ peep、洗濯機置場 wash、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585048");
  const wall = b.mat("#b0a890");
  const ceil = b.mat("#908870");
  b.room("sh1", [0, 0, 7.0], 3, 14, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#403830"), { locked: true, interactive: false });
  b.register("mailbox", b.box("mailbox", [0.1, 0.8, 1.6], [-1.45, 1.2, 4], b.mat("#8a8a88")));
  b.register("circ", b.box("circ", [0.4, 0.05, 0.3], [1.3, 0.9, 6], b.mat("#c8a860")));
  b.register("peep", b.box("peep", [0.1, 2.0, 0.9], [1.45, 1.0, 9], b.mat("#6a5038")));
  b.register("wash", b.box("wash", [0.7, 0.9, 0.7], [-1.1, 0.45, 11.5], b.mat("#d0d0d0")));
  b.sign("shat-s", ["回覧板", "次　１０４号"], [0.6, 0.4], [0, 2.0, 13.9], Math.PI, { bg: "#181410", fg: "#f0e0a8" });
  b.lamp("sh1", [0, 2.3, 4], "#ffd8a0", 0.2, 6, true);
  b.lamp("sh1", [0, 2.3, 10], "#ffc890", 0.18, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tonari", [1.2, 0, 8], { ...fig, cloth: "#706050", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanri", [0, 0, 13.2], { ...fig, cloth: "#202020", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
