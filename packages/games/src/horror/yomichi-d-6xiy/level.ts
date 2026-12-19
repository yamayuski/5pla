import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪国の住宅街の路地（x=-2.5〜2.5, z=0〜14）。街灯 gaito, 雪だるま yukidaruma, 融雪溝 yuki, 自転車 jitensha, 自宅の玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8090a0");
  const wall = b.mat("#607080");
  const ceil = b.mat("#141a24");
  b.room("yd", [0, 0, 7.0], 5, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#00020a"), { locked: true, interactive: false });
  b.register("gaito", b.box("gaito", [0.2, 3.0, 0.2], [-2.0, 1.5, 3.5], b.mat("#404850")));
  b.register("yukidaruma", b.box("yukidaruma", [0.8, 1.0, 0.8], [1.8, 0.5, 6.0], b.mat("#f0f4f8")));
  b.register("yuki", b.box("yuki", [0.6, 0.2, 3.0], [-1.2, 0.05, 8.5], b.mat("#304860")));
  b.register("jitensha", b.box("jitensha", [1.6, 0.9, 0.3], [1.8, 0.45, 11.0], b.mat("#303030")));
  b.sign("yd-s", ["路地", "凍結注意　融雪溝に　落ちないで"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#141a24", fg: "#c8e0ff" });
  b.lamp("yd", [0, 3.1999999999999997, 4.2], "#c8e0ff", 0.09, 6, true);
  b.lamp("yd", [0, 3.1999999999999997, 9.799999999999999], "#c8e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yd-hito", [0.0, 0, 12.6], { ...fig, cloth: "#03040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yd-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
