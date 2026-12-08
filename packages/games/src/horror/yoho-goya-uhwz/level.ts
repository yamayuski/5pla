import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 養蜂小屋（x=-3〜3, z=0〜9）。巣箱 hive-1〜4（z=7）、蓋 lid-1〜4 は interact 対象サイン。
 * 入口 exit-door。人影 keeper（面布の養蜂家）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#8a7650");
  const ceil = b.mat("#5a4a30");
  b.room("shed", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a3a28"), { locked: true, interactive: false });
  for (let i = 0; i < 4; i++) {
    const x = -2.1 + i * 1.4;
    b.register("hive-" + (i + 1), b.box("hive-" + (i + 1), [0.9, 0.8, 0.8], [x, 0.4, 7.4], b.mat("#d8c890")));
    b.sign("lid-" + (i + 1), ["巣箱 " + (i + 1), "蓋を開ける"], [0.6, 0.25], [x, 0.85, 6.98], 0, { bg: "#e8d8a0", fg: "#222" });
  }
  b.sign("log", ["巣箱点検簿", "蜂数 ―――― 0"], [1.2, 0.6], [-2.95, 1.6, 4], -Math.PI / 2, { bg: "#f0e8c8", fg: "#222" });
  b.sign("log2", ["巣箱点検簿", "蜂数 ―――― 人"], [1.2, 0.6], [-2.95, 1.6, 4], -Math.PI / 2, { bg: "#f0e8c8", fg: "#a02020" });
  b.lamp("sh", [0, 2.4, 4], "#ffd890", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("keeper", [0, 0, 8.3], { ...fig, cloth: "#e8e4d8", hair: "#e8e4d8" }, false).rotation.y = Math.PI;
  return {};
};
