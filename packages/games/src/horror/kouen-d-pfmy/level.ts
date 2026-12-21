import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の児童公園（x=-3〜3, z=0〜12）。ブランコ swing, 滑り台 slide, 砂場 sunaba, 水飲み場 mizu, 公園の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6a48");
  const wall = b.mat("#3a4a30");
  const ceil = b.mat("#05070c");
  b.room("ko", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000104"), { locked: true, interactive: false });
  b.register("swing", b.box("swing", [1.8, 1.6, 0.2], [-1.6, 0.8, 2.6], b.mat("#a04030")));
  b.register("slide", b.box("slide", [0.8, 1.6, 2.4], [2.0, 0.8, 5.0], b.mat("#3060a0")));
  b.register("sunaba", b.box("sunaba", [2.0, 0.1, 2.0], [-1.6, 0.05, 7.4], b.mat("#c8b888")));
  b.register("mizu", b.box("mizu", [0.4, 0.9, 0.4], [2.2, 0.45, 9.0], b.mat("#808890")));
  b.sign("ko-s", ["公園", "夕方５時には　帰りましょう"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#05070c", fg: "#e0e0a0" });
  b.lamp("ko", [0, 2.8, 3.5999999999999996], "#e0e0a0", 0.09, 6, true);
  b.lamp("ko", [0, 2.8, 8.399999999999999], "#e0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ko-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ko-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
