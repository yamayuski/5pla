import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の避難小屋（x=-3〜3, z=0〜11）。ストーブ stove2, 寝台 daiza, 山小屋ノート note3, 窓 mado5, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80888c");
  const wall = b.mat("#a0a8ac");
  const ceil = b.mat("#404448");
  b.room("nd", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101214"), { locked: true, interactive: false });
  b.register("stove2", b.box("stove2", [0.6, 0.9, 0.6], [-2.3, 0.45, 3.5], b.mat("#404040")));
  b.register("daiza", b.box("daiza", [1.0, 0.5, 2.0], [2.2, 0.25, 5], b.mat("#705838")));
  b.register("note3", b.box("note3", [0.4, 0.05, 0.3], [-2.5, 0.95, 7.5], b.mat("#e0d8c0")));
  b.register("mado5", b.box("mado5", [1.2, 0.9, 0.1], [2.9, 1.5, 8.5], b.mat("#c0d0d8")));
  b.sign("nd-s", ["避難小屋", "非常時のみ使用"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#c04030", fg: "#ffffff" });
  b.lamp("nd", [0, 2.4, 3.3], "#ffe8c0", 0.09, 6, true);
  b.lamp("nd", [0, 2.4, 7.699999999999999], "#ffe8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuki-h", [-1.7, 0, 9.4], { ...fig, cloth: "#d8e0e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuki-h2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
