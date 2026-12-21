import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の共用廊下とメーターボックス（x=-1.5〜1.5, z=0〜14）。メーター meter、扉 box-door、郵便受け mailbox、階段 stair、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707068");
  const wall = b.mat("#9a9a90");
  const ceil = b.mat("#8a8a80");
  b.room("hall", [0, 0, 7.0], 3, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a5a4a"), { locked: true, interactive: false });
  b.register("meter", b.box("meter", [0.4, 0.4, 0.15], [-1.4, 1.2, 4], b.mat("#e8e8e0")));
  b.register("box-door", b.box("box-door", [0.1, 1.6, 0.9], [-1.45, 0.8, 7], b.mat("#6a7a6a")));
  b.register("mailbox", b.box("mailbox", [0.15, 0.5, 0.5], [1.4, 1.2, 9], b.mat("#a0a0a8")));
  b.register("stair", b.box("stair", [2.0, 0.3, 1.0], [0, 0.15, 13], b.mat("#606058")));
  b.sign("room", ["４０４", "在宅"], [0.7, 0.35], [1.45, 1.8, 6], -Math.PI / 2, { bg: "#202820", fg: "#d0e8c0" });
  b.lamp("hall", [0, 2.3, 3], "#d8f0d8", 0.22, 7, true);
  b.lamp("hall", [0, 2.3, 10], "#c8e0c8", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tenant", [0.8, 0, 12], { ...fig, cloth: "#605850", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("self", [0, 0, 12.8], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
