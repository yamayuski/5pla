import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の棚田のあぜ道（x=-3〜3, z=0〜13）。水口 mizu, 案山子でない見張り台 yagura, 畦の鎌 kama, 用水路 yosui, 軽トラへの道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5848");
  const wall = b.mat("#344232");
  const ceil = b.mat("#0c1410");
  b.room("tn", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("mizu", b.box("mizu", [0.8, 0.2, 0.5], [-2.2, 0.1, 3.0], b.mat("#3a6a7a")));
  b.register("yagura", b.box("yagura", [1.2, 2.0, 1.2], [2.0, 1.0, 5.5], b.mat("#6a5a40")));
  b.register("kama", b.box("kama", [0.4, 0.1, 0.1], [-1.8, 0.05, 8.0], b.mat("#a0a0a0")));
  b.register("yosui", b.box("yosui", [0.6, 0.2, 3.0], [2.0, 0.1, 10.0], b.mat("#2a5a6a")));
  b.sign("tn-s", ["棚田", "夜間の　水見回りは　二人以上で"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0c1410", fg: "#c8e8d0" });
  b.lamp("tn", [0, 3.1999999999999997, 3.9], "#c8e8d0", 0.09, 6, true);
  b.lamp("tn", [0, 3.1999999999999997, 9.1], "#c8e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tn-hito", [0.0, 0, 11.6], { ...fig, cloth: "#020503", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tn-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
