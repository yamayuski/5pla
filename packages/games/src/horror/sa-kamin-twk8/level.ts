import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** サービスエリアの仮眠室（x=-4〜4, z=0〜11）。チェア chair、自販機 vending、案内板 board、毛布 blanket、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a44");
  const wall = b.mat("#58586a");
  const ceil = b.mat("#2a2a34");
  b.room("sa", [0, 0, 5.5], 8, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2a4a6a"), { locked: true, interactive: false });
  b.register("chair", b.box("chair", [0.8, 0.5, 1.6], [-2.5, 0.4, 5], b.mat("#404a60")));
  b.register("vending", b.box("vending", [0.8, 1.8, 0.6], [3.5, 0.9, 3], b.mat("#c02020")));
  b.register("board", b.box("board", [1.4, 0.8, 0.05], [0, 1.7, 10.9], b.mat("#e8e8e0")));
  b.register("blanket", b.box("blanket", [0.8, 0.15, 1.2], [2.5, 0.45, 7], b.mat("#8a6a50")));
  b.sign("occ", ["使用中", "１２／１２"], [0.9, 0.4], [-3.95, 2.0, 7], Math.PI / 2, { bg: "#301010", fg: "#ff6040" });
  b.lamp("sa", [-1, 2.5, 4], "#c0c8ff", 0.2, 8, true);
  b.lamp("sa", [1, 2.5, 8], "#b0b8f0", 0.18, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sleeper", [-2.5, 0, 8], { ...fig, cloth: "#404050", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("driver", [3, 0, 9.5], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
