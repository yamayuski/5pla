import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** オフィスフロア（x=-3〜3, z=0〜13）。清掃カート cart, 床磨き機 polisher, 机の列 desk, 分別ゴミ箱 gomibako, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586068");
  const wall = b.mat("#707880");
  const ceil = b.mat("#2a3034");
  b.room("bs", [0, 0, 6.5], 6, 13, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0c"), { locked: true, interactive: false });
  b.register("cart", b.box("cart", [0.8, 1.0, 0.5], [-2.4, 0.5, 3], b.mat("#3060a0")));
  b.register("polisher", b.box("polisher", [0.6, 1.0, 0.6], [2.2, 0.5, 5], b.mat("#a0a0a0")));
  b.register("desk", b.box("desk", [1.6, 0.8, 0.8], [-2.0, 0.4, 8], b.mat("#908878")));
  b.register("gomibako", b.box("gomibako", [0.5, 0.6, 0.5], [2.5, 0.3, 10], b.mat("#404848")));
  b.sign("bs-s", ["フロア", "清掃　最終　十二階"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#404850", fg: "#f0f8ff" });
  b.lamp("bs", [0, 2.5, 3.9], "#f0f4ff", 0.09, 6, true);
  b.lamp("bs", [0, 2.5, 9.1], "#f0f4ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seisou-kage", [1.5, 0, 10.4], { ...fig, cloth: "#10141c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seisou-kage2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
