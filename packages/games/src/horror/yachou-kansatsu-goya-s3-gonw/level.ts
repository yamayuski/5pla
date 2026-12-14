import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 湿原の観察小屋（x=-2.5〜2.5, z=0〜9）。覗き窓 mado, 双眼鏡 sougan, 観察ノート note, 湿原図 map, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7058");
  const wall = b.mat("#7a8068");
  const ceil = b.mat("#3a4030");
  b.room("yk", [0, 0, 4.5], 5, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050604"), { locked: true, interactive: false });
  b.register("mado", b.box("mado", [3.0, 0.3, 0.1], [0, 1.4, 8.8], b.mat("#18202c")));
  b.register("sougan", b.box("sougan", [0.3, 0.15, 0.1], [1.2, 1.0, 7.6], b.mat("#202020")));
  b.register("note", b.box("note", [0.3, 0.03, 0.2], [-1.5, 0.9, 3], b.mat("#e0d8b0")));
  b.register("map", b.box("map", [1.0, 0.7, 0.03], [-2.4, 1.4, 5], b.mat("#d8d0a0")));
  b.sign("yk-s", ["観察小屋", "本日の観察記録　（早朝）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#505840", fg: "#f0f8e0" });
  b.lamp("yk", [0, 2.1999999999999997, 2.6999999999999997], "#e0f0d0", 0.09, 6, true);
  b.lamp("yk", [0, 2.1999999999999997, 6.3], "#e0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yk-hito", [0.0, 0, 7.6], { ...fig, cloth: "#0a0c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yk-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
