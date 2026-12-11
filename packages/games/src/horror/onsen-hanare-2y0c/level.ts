import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 露天風呂の脱衣小屋（x=-2.5〜2.5, z=0〜10）。脱衣かご datsui、貸切の札 kashikiri、鏡 kagami6、露天への戸 roten、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a44");
  const wall = b.mat("#887656");
  const ceil = b.mat("#4a3c28");
  b.room("oh", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c140c"), { locked: true, interactive: false });
  b.register("datsui", b.box("datsui", [1.2, 0.3, 0.5], [-2.0, 0.15, 4], b.mat("#a08050")));
  b.register("kashikiri", b.box("kashikiri", [0.4, 0.3, 0.04], [2.45, 1.6, 4], b.mat("#e8d8b0")));
  b.register("kagami6", b.box("kagami6", [1.0, 1.0, 0.04], [2.45, 1.4, 6.5], b.mat("#b8c8d0")));
  b.register("roten", b.box("roten", [1.6, 2.0, 0.1], [0, 1.0, 9.8], b.mat("#785830")));
  b.sign("oh-s", ["貸切露天風呂", "ご利用　四十五分"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#f0e4c8", fg: "#503820" });
  b.lamp("oh", [0, 2.3, 3], "#e0c088", 0.1, 5, true);
  b.lamp("oh", [0, 2.3, 7], "#d8b880", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuage", [1.7, 0, 8.4], { ...fig, cloth: "#c8b8a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuage2", [0, 0, 9.2], { ...fig, cloth: "#d0c0b0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
