import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ロープウェイのゴンドラ内（x=-1.5〜1.5, z=0〜7）。窓 mado, 座席 seat, 非常電話 denwa, 運行表示 hyouji, 扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6a70");
  const wall = b.mat("#6a7a80");
  const ceil = b.mat("#2a3438");
  b.room("rg", [0, 0, 3.5], 3, 7, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040506"), { locked: true, interactive: false });
  b.register("mado", b.box("mado", [0.1, 1.2, 2.0], [-1.4, 1.3, 2.5], b.mat("#a0c0d0")));
  b.register("seat", b.box("seat", [2.4, 0.5, 0.5], [0, 0.25, 3.5], b.mat("#404850")));
  b.register("denwa", b.box("denwa", [0.3, 0.4, 0.2], [1.3, 1.3, 5], b.mat("#c02020")));
  b.register("hyouji", b.box("hyouji", [0.8, 0.3, 0.05], [0, 2.1, 5.5], b.mat("#101810")));
  b.sign("rg-s", ["ゴンドラ", "最終便　定員　一名"], [0.9, 0.45], [0, 2.3, 6.9], Math.PI, { bg: "#203038", fg: "#c0f0e0" });
  b.lamp("rg", [0, 2.1999999999999997, 2.1], "#d0f0ff", 0.09, 6, true);
  b.lamp("rg", [0, 2.1999999999999997, 4.8999999999999995], "#d0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rg-hito", [0.0, 0, 5.8], { ...fig, cloth: "#060808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rg-hito2", [0, 0, 6.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
