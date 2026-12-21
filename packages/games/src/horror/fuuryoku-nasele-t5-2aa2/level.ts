import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 風車のナセル内部（x=-1.5〜1.5, z=0〜8）。発電機 hatsuden, 制御盤 seigyo, 工具袋 kogu, 点検ハッチ hatch, 昇降口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707880");
  const wall = b.mat("#808890");
  const ceil = b.mat("#383c40");
  b.room("fn", [0, 0, 4.0], 3, 8, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("hatsuden", b.box("hatsuden", [1.2, 1.2, 1.6], [0.0, 0.6, 2.5], b.mat("#a0a8b0")));
  b.register("seigyo", b.box("seigyo", [0.3, 1.6, 0.9], [-1.3, 0.8, 4.5], b.mat("#606870")));
  b.register("kogu", b.box("kogu", [0.5, 0.3, 0.4], [1.0, 0.15, 5.5], b.mat("#c04020")));
  b.register("hatch", b.box("hatch", [0.8, 0.05, 0.8], [0.0, 0.03, 7.0], b.mat("#404850")));
  b.sign("fn-s", ["ナセル", "回転中　立入禁止　落下注意"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#c08020", fg: "#201000" });
  b.lamp("fn", [0, 2.4, 2.4], "#e0e8ff", 0.09, 6, true);
  b.lamp("fn", [0, 2.4, 5.6], "#e0e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fn-hito", [0.0, 0, 6.4], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fn-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
