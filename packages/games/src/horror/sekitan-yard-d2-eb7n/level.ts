import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貨物ヤードの線路脇（x=-6〜6, z=0〜20）。貨車 kasha, 信号機 shingou, 転轍機 tentetsu, 詰所 tsumesho, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a3a");
  const wall = b.mat("#4a4a4a");
  const ceil = b.mat("#1a1a1a");
  b.room("sy", [0, 0, 10.0], 12, 20, 7.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 7.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000000"), { locked: true, interactive: false });
  b.register("kasha", b.box("kasha", [2.4, 2.6, 5.0], [-3.5, 1.3, 6], b.mat("#6a3a2a")));
  b.register("shingou", b.box("shingou", [0.2, 3.0, 0.2], [3, 1.5, 9], b.mat("#404040")));
  b.register("tentetsu", b.box("tentetsu", [0.6, 0.5, 0.6], [1, 0.25, 13], b.mat("#a0a0a0")));
  b.register("tsumesho", b.box("tsumesho", [2.0, 2.0, 1.6], [4, 1.0, 4], b.mat("#6a7a6a")));
  b.sign("sy-s", ["ヤード", "構内　立入禁止　（入換作業中）"], [0.9, 0.45], [0, 2.3, 19.9], Math.PI, { bg: "#a02020", fg: "#fff8e0" });
  b.lamp("sy", [0, 6.8, 6.0], "#c0d0ff", 0.09, 6, true);
  b.lamp("sy", [0, 6.8, 14.0], "#c0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sy-hito", [0.0, 0, 18.4], { ...fig, cloth: "#05050a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sy-hito2", [0, 0, 19.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
