import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 樹海の遊歩道（x=-3〜3, z=0〜16）。テープ巻きの木 teepu, 案内板 annai, 古い登山靴 kutsu, 切り株 kirikabu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#1a2a1a");
  const wall = b.mat("#0c140c");
  const ceil = b.mat("#101a10");
  b.room("js", [0, 0, 8.0], 6, 16, 3.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020402"), { locked: true, interactive: false });
  b.register("teepu", b.box("teepu", [0.5, 2.5, 0.5], [-2.0, 1.2, 4], b.mat("#3a2a1a")));
  b.register("annai", b.box("annai", [1.0, 0.8, 0.1], [2.6, 1.3, 6], b.mat("#4a3a28")));
  b.register("kutsu", b.box("kutsu", [0.3, 0.2, 0.4], [0, 0.1, 9], b.mat("#3a3028")));
  b.register("kirikabu", b.box("kirikabu", [0.8, 0.5, 0.8], [-2.3, 0.25, 12], b.mat("#4a3a2a")));
  b.sign("js-s", ["遊歩道", "この先　引き返す　勇気を"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#2a3a2a", fg: "#d0f0d0" });
  b.lamp("js", [0, 3.3, 4.8], "#a0d0a0", 0.09, 6, true);
  b.lamp("js", [0, 3.3, 11.2], "#a0d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("js-hito", [0.0, 0, 14.5], { ...fig, cloth: "#080c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("js-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
