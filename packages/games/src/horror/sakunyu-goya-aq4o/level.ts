import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 牧場の搾乳小屋（x=-3〜3, z=0〜13）。牛房 stall、搾乳機 milker、飼料槽 trough、牛乳缶 can、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a38");
  const wall = b.mat("#a89878");
  const ceil = b.mat("#786850");
  b.room("bn", [0, 0, 6.5], 6, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#483c28"), { locked: true, interactive: false });
  b.register("stall", b.box("stall", [0.1, 1.2, 2.0], [-2.0, 0.6, 4], b.mat("#6a5030")));
  b.register("milker", b.box("milker", [0.5, 1.0, 0.5], [-2.6, 0.5, 7], b.mat("#a8b0b0")));
  b.register("trough", b.box("trough", [0.6, 0.4, 2.0], [2.5, 0.2, 6], b.mat("#6a5a40")));
  b.register("can", b.cylinder("can", 0.3, 0.8, [2.5, 0.4, 10], b.mat("#c0c8c8")));
  b.sign("ushi-s", ["本日の頭数", "十二頭"], [0.8, 0.4], [0, 2.0, 12.9], Math.PI, { bg: "#201810", fg: "#f0e8c0" });
  b.lamp("bn", [0, 2.6, 4], "#ffd898", 0.2, 7, true);
  b.lamp("bn", [0, 2.6, 10], "#ffc880", 0.18, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("farmer", [2.0, 0, 8.5], { ...fig, cloth: "#40382c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("calf", [0, 0, 12.2], { ...fig, cloth: "#e8e0d8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
