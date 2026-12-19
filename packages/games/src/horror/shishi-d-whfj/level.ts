import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の稽古場（x=-2.5〜2.5, z=0〜11）。獅子頭 shishi, 太鼓 taiko, 稽古の鏡 kagami, 衣装箱 isho, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a50");
  const wall = b.mat("#6a4a34");
  const ceil = b.mat("#241810");
  b.room("ss", [0, 0, 5.5], 5, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("shishi", b.box("shishi", [0.7, 0.7, 0.7], [-1.8, 0.4, 3.0], b.mat("#b02020")));
  b.register("taiko", b.box("taiko", [0.8, 0.7, 0.8], [1.8, 0.35, 5.0], b.mat("#7a3a20")));
  b.register("kagami", b.box("kagami", [1.8, 1.6, 0.1], [-1.0, 1.2, 10.8], b.mat("#a8b0b8")));
  b.register("isho", b.box("isho", [1.0, 0.6, 0.6], [2.0, 0.3, 8.0], b.mat("#4a2a1a")));
  b.sign("ss-s", ["稽古場", "祭りまで　あと　三日"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#241810", fg: "#ffd0a0" });
  b.lamp("ss", [0, 2.8, 3.3], "#ffd0a0", 0.09, 6, true);
  b.lamp("ss", [0, 2.8, 7.699999999999999], "#ffd0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ss-hito", [0.0, 0, 9.4], { ...fig, cloth: "#060402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ss-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
