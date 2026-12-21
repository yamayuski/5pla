import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 移動図書館車の車内（x=-1.5〜1.5, z=0〜11）。貸出カウンター counter, 本棚 shelf, 返却ポスト box, 運転席の窓 mado, 後部ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706858");
  const wall = b.mat("#584838");
  const ceil = b.mat("#2a2018");
  b.room("ido", [0, 0, 5.5], 3, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("counter", b.box("counter", [1.2, 0.9, 0.5], [-0.7, 0.45, 2.5], b.mat("#6a5030")));
  b.register("shelf", b.box("shelf", [0.3, 1.8, 2.2], [1.3, 0.9, 5], b.mat("#5a4228")));
  b.register("box", b.box("box", [0.6, 0.8, 0.5], [-1.0, 0.4, 7.5], b.mat("#406048")));
  b.register("mado", b.box("mado", [1.0, 0.8, 0.1], [0, 1.5, 10.9], b.mat("#101420")));
  b.sign("ido-s", ["移動図書館", "返却期限　厳守　延滞は　本人で"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a2018", fg: "#f0d8a0" });
  b.lamp("ido", [0, 2.4, 3.3], "#f0d8a0", 0.09, 6, true);
  b.lamp("ido", [0, 2.4, 7.699999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ido-hito", [0.0, 0, 9.8], { ...fig, cloth: "#060402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ido-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
