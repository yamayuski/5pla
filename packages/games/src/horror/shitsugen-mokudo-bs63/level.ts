import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 湿原の木道（x=-1.5〜1.5, z=0〜30 の細い木道、両脇は湿原）。案内板 board-1〜3、休憩所 rest（register）、
 * 湿原の水面 marsh（isPickable=false）、出口 exit-door。人影 walker は霧の先、stand は木道脇。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a3a");
  const wall = b.mat("#2a3a30");
  const ceil = b.mat("#0a0e12");
  b.room("moor", [0, 0, 15], 3, 30, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a3a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.sign("board-" + (i + 1), ["湿原の植物", "ここは　" + (i + 1) + "番　見どころ"], [0.7, 0.5], [i % 2 === 0 ? -1.45 : 1.45, 1.3, 8 + i * 8], i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2, { bg: "#e8e0c0", fg: "#222" });
  }
  b.register("rest", b.box("rest", [1.0, 0.45, 0.5], [-1.1, 0.23, 18], b.mat("#8a7a5a")));
  b.sign("rule", ["日没後は 立入禁止"], [1.0, 0.3], [1.45, 1.8, 3], -Math.PI / 2, { bg: "#e8c020", fg: "#111" });
  b.lamp("moor", [0, 3.8, 6], "#c0d8d0", 0.3, 9, true);
  b.lamp("moor", [0, 3.8, 15], "#c0d8d0", 0.3, 9, true);
  b.lamp("moor", [0, 3.8, 24], "#c0d8d0", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("walker", [0, 0, 25], { ...fig, cloth: "#506a50" }, false).rotation.y = 0;
  b.figure("stand", [-1.2, 0, 20], { ...fig, cloth: "#202a20", height: 1.15 }, false).rotation.y = Math.PI / 2;
  return {};
};
