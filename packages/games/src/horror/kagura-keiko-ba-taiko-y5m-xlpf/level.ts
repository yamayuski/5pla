import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 村の神楽の稽古場（x=-3〜3, z=0〜12）。面の棚 omen, 太鼓 taiko, 装束 shouzoku, 稽古鏡 kagami, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a30");
  const wall = b.mat("#7a5a3a");
  const ceil = b.mat("#201408");
  b.room("kg", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060402"), { locked: true, interactive: false });
  b.register("omen", b.box("omen", [1.6, 1.4, 0.3], [-2.4, 1.0, 4], b.mat("#a05030")));
  b.register("taiko", b.box("taiko", [0.8, 0.8, 0.8], [0, 0.4, 8], b.mat("#c06830")));
  b.register("shouzoku", b.box("shouzoku", [0.5, 1.6, 0.2], [2.6, 0.8, 4], b.mat("#c03030")));
  b.register("kagami", b.box("kagami", [2.0, 1.8, 0.05], [0.5, 1.2, 0.2], b.mat("#c0c8d0")));
  b.sign("kg-s", ["稽古場", "神楽　奉納　前夜　稽古"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#40281a", fg: "#ffe0b0" });
  b.lamp("kg", [0, 3.0, 3.5999999999999996], "#ffb860", 0.09, 6, true);
  b.lamp("kg", [0, 3.0, 8.399999999999999], "#ffb860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kg-hito", [0.0, 0, 9.4], { ...fig, cloth: "#140c06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
