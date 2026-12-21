import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 民宿の帳場と廊下（x=-2〜2, z=0〜11）。宿帳 shukucho, 鍵棚 kagidana, 黒電話 denwa, 柱時計 tokei, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a5a");
  const wall = b.mat("#5a4a30");
  const ceil = b.mat("#100c06");
  b.room("mn", [0, 0, 5.5], 4, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("shukucho", b.box("shukucho", [0.8, 0.1, 0.5], [-1.2, 0.9, 2.4], b.mat("#e8e0c8")));
  b.register("kagidana", b.box("kagidana", [1.0, 1.2, 0.3], [1.7, 0.9, 4.6], b.mat("#4a3220")));
  b.register("denwa", b.box("denwa", [0.4, 0.3, 0.4], [-1.6, 0.9, 6.8], b.mat("#202020")));
  b.register("tokei", b.box("tokei", [0.4, 1.2, 0.3], [1.7, 1.0, 8.8], b.mat("#5a3a1a")));
  b.sign("mn-s", ["民宿", "本日　満室"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#100c06", fg: "#f0d890" });
  b.lamp("mn", [0, 2.5999999999999996, 3.3], "#f0d890", 0.09, 6, true);
  b.lamp("mn", [0, 2.5999999999999996, 7.699999999999999], "#f0d890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mn-hito", [0.0, 0, 9.4], { ...fig, cloth: "#050402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mn-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
