import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の釣り桟橋（x=-2〜2, z=0〜12）。竿 sao, クーラーボックス cooler, 常夜灯の柱 todo, 浮き buoy, 駐車場への道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#30363e");
  const ceil = b.mat("#06101a");
  b.room("tr", [0, 0, 6.0], 4, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#00020a"), { locked: true, interactive: false });
  b.register("sao", b.box("sao", [0.1, 0.1, 1.8], [-1.6, 0.5, 3.0], b.mat("#202020")));
  b.register("cooler", b.box("cooler", [0.8, 0.5, 0.5], [1.6, 0.25, 4.8], b.mat("#3060a0")));
  b.register("todo", b.box("todo", [0.2, 2.4, 0.2], [-1.8, 1.2, 7.2], b.mat("#505860")));
  b.register("buoy", b.box("buoy", [0.4, 0.4, 0.4], [1.4, 0.2, 9.0], b.mat("#e03020")));
  b.sign("tr-s", ["桟橋", "夜釣り　自己責任　落水注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#06101a", fg: "#a0d0ff" });
  b.lamp("tr", [0, 3.1999999999999997, 3.5999999999999996], "#a0d0ff", 0.09, 6, true);
  b.lamp("tr", [0, 3.1999999999999997, 8.399999999999999], "#a0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tr-hito", [0.0, 0, 10.8], { ...fig, cloth: "#02040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
