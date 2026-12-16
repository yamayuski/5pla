import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 湖畔の桟橋（x=-2〜2, z=0〜15）。ボート boat, 係留杭 kui, 貸出台帳 daichou, 救命浮輪 ukiwa, 小屋の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a60");
  const wall = b.mat("#5a6a70");
  const ceil = b.mat("#1a2428");
  b.room("mb", [0, 0, 7.5], 4, 15, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("boat", b.box("boat", [1.2, 0.4, 2.4], [-1.0, 0.2, 4], b.mat("#c0c0c0")));
  b.register("kui", b.box("kui", [0.2, 1.0, 0.2], [1.5, 0.5, 7], b.mat("#4a3a20")));
  b.register("daichou", b.box("daichou", [0.5, 0.1, 0.4], [-1.5, 0.9, 10], b.mat("#f0f0e0")));
  b.register("ukiwa", b.box("ukiwa", [0.5, 0.2, 0.5], [1.5, 0.3, 12.5], b.mat("#e04020")));
  b.sign("mb-s", ["桟橋", "営業終了　ボートは　全艘　返却済み"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#406070", fg: "#e0f8ff" });
  b.lamp("mb", [0, 3.1999999999999997, 4.5], "#c0e0f0", 0.09, 6, true);
  b.lamp("mb", [0, 3.1999999999999997, 10.5], "#c0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mb-hito", [0.0, 0, 13.6], { ...fig, cloth: "#04080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mb-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
