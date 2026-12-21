import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さなパン工場（x=-3〜3, z=0〜12）。ミキサー mixer, 発酵室 hakkou, 作業台 daidai, 小麦粉の袋 komugi, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0b0");
  const wall = b.mat("#d8d0c0");
  const ceil = b.mat("#8a8478");
  b.room("sp", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#070605"), { locked: true, interactive: false });
  b.register("mixer", b.box("mixer", [0.9, 1.2, 0.9], [-2.0, 0.6, 3], b.mat("#a8a8a0")));
  b.register("hakkou", b.box("hakkou", [1.2, 2.0, 1.0], [2.0, 1.0, 5.5], b.mat("#d0d8d8")));
  b.register("daidai", b.box("daidai", [2.0, 0.9, 0.9], [0, 0.45, 8], b.mat("#b0a898")));
  b.register("komugi", b.box("komugi", [0.6, 0.5, 0.4], [-2.2, 0.25, 10], b.mat("#f0ece0")));
  b.sign("sp-s", ["パン工場", "仕込み中　（ミキサー　稼働）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a09888", fg: "#fff8e0" });
  b.lamp("sp", [0, 3.0, 3.5999999999999996], "#fff4d8", 0.09, 6, true);
  b.lamp("sp", [0, 3.0, 8.399999999999999], "#fff4d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sp-hito", [0.0, 0, 10.8], { ...fig, cloth: "#14100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sp-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
