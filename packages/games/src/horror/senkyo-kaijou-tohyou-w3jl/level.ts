import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 体育館の投票所（x=-3〜3, z=0〜12）。記載台 kisai, 投票箱 tohyou, 立会人の机 tachiai, 衝立 tsuitate, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89868");
  const wall = b.mat("#8a7a50");
  const ceil = b.mat("#6a5a38");
  b.room("tp", [0, 0, 6.0], 8, 12, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("kisai", b.box("kisai", [1.0, 1.0, 0.6], [-2.4, 0.5, 4], b.mat("#8a6a40")));
  b.register("tohyou", b.box("tohyou", [0.6, 0.8, 0.6], [0.0, 0.4, 7], b.mat("#c0c0c0")));
  b.register("tachiai", b.box("tachiai", [1.8, 0.8, 0.8], [2.6, 0.4, 5], b.mat("#6a5a4a")));
  b.register("tsuitate", b.box("tsuitate", [1.4, 1.6, 0.1], [-2.4, 0.8, 8.5], b.mat("#d0c8a8")));
  b.sign("tp-s", ["体育館", "投票所　午前七時開場"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a6a8a", fg: "#ffffff" });
  b.lamp("tp", [0, 5.8, 3.5999999999999996], "#e0e8c0", 0.09, 6, true);
  b.lamp("tp", [0, 5.8, 8.399999999999999], "#e0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tohyosha", [1.8, 0, 9.8], { ...fig, cloth: "#2a2a2a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tohyosha2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
