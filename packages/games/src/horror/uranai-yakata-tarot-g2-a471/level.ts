import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の商店街の占い屋台の中（x=-3〜3, z=0〜8）。タロットカード tarot, 水晶玉 suisho, ろうそく rosoku, 占い師の椅子 isu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a1a4a");
  const wall = b.mat("#4a2a5a");
  const ceil = b.mat("#1a0a22");
  b.room("ur", [0, 0, 4.0], 6, 8, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040206"), { locked: true, interactive: false });
  b.register("tarot", b.box("tarot", [0.5, 0.02, 0.3], [0, 0.9, 2.6], b.mat("#c8a050")));
  b.register("suisho", b.box("suisho", [0.3, 0.3, 0.3], [1.6, 1.0, 3.4], b.mat("#a0c0e0")));
  b.register("rosoku", b.box("rosoku", [0.08, 0.3, 0.08], [-1.8, 1.0, 3], b.mat("#f0e8d0")));
  b.register("isu", b.box("isu", [0.6, 0.5, 0.6], [0, 0.25, 5.2], b.mat("#4a2a30")));
  b.sign("ur-s", ["占いの屋台", "本日の　運勢　（あなた限定）"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#2a1038", fg: "#f0c0ff" });
  b.lamp("ur", [0, 2.4, 2.4], "#d890ff", 0.09, 6, true);
  b.lamp("ur", [0, 2.4, 5.6], "#d890ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ur-hito", [0.0, 0, 6.8], { ...fig, cloth: "#0c0610", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ur-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
