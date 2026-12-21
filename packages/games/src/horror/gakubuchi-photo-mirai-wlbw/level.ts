import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 写真館の暗室（x=-2.5〜2.5, z=0〜12）。現像液のバット batto, 引き伸ばし機 hikinobashi, 吊るした写真 shashin, 暗室の灯り anshitsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a2020");
  const wall = b.mat("#2a1a1a");
  const ceil = b.mat("#1a1010");
  b.room("pm", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("batto", b.box("batto", [1.0, 0.2, 0.7], [-1.5, 0.9, 3.5], b.mat("#2a3a3a")));
  b.register("hikinobashi", b.box("hikinobashi", [0.5, 1.4, 0.5], [2.0, 0.7, 5], b.mat("#4a4a4a")));
  b.register("shashin", b.box("shashin", [1.4, 0.6, 0.05], [-1.0, 1.6, 8], b.mat("#e0d8c0")));
  b.register("anshitsu", b.box("anshitsu", [0.3, 0.3, 0.3], [2.0, 1.8, 8.5], b.mat("#e03020")));
  b.sign("pm-s", ["暗室", "現像中　入室禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a2020", fg: "#ffffff" });
  b.lamp("pm", [0, 2.5999999999999996, 3.5999999999999996], "#e02020", 0.09, 6, true);
  b.lamp("pm", [0, 2.5999999999999996, 8.399999999999999], "#e02020", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shashinshi", [1.4, 0, 9.6], { ...fig, cloth: "#1a1a1a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shashinshi2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
