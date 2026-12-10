import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ごみ集積所の分別小屋（x=-3〜3, z=0〜10）。燃えるごみの袋 fukuro, 分別表 bunbetsu, コンテナ container, 不法投棄の札 fuda2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404438");
  const wall = b.mat("#686c58");
  const ceil = b.mat("#4c5040");
  b.room("gs", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#20241c"), { locked: true, interactive: false });
  b.register("fukuro", b.box("fukuro", [0.8, 0.8, 0.8], [-2.2, 0.4, 4], b.mat("#383838")));
  b.register("bunbetsu", b.box("bunbetsu", [1.0, 0.7, 0.05], [2.95, 1.6, 4], b.mat("#e8f0d8")));
  b.register("container", b.box("container", [1.6, 1.4, 1.2], [2.0, 0.7, 7], b.mat("#2a5a40")));
  b.register("fuda2", b.box("fuda2", [0.5, 0.35, 0.05], [-2.95, 1.6, 7.5], b.mat("#e8d020")));
  b.sign("gs-s", ["分別　徹底", "不法投棄　禁止"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#208040", fg: "#ffffff" });
  b.lamp("gs", [0, 2.5, 3], "#e8f0d8", 0.1, 6, true);
  b.lamp("gs", [0, 2.5, 7], "#e0e8d0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hirou", [2.2, 0, 8.5], { ...fig, cloth: "#202418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gomiman", [0, 0, 9.2], { ...fig, cloth: "#0c0e08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
