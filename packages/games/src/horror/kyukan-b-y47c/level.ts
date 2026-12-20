import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病棟のナースステーションと廊下（x=-2〜2, z=0〜12）。ランプ盤 lamp, 車椅子 kurumaisu, 配膳車 haizen, カルテ棚 karute, 階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8c0b8");
  const wall = b.mat("#98a098");
  const ceil = b.mat("#080c0a");
  b.room("ky", [0, 0, 6.0], 4, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("lamp", b.box("lamp", [1.2, 0.8, 0.2], [-1.6, 1.4, 2.4], b.mat("#3a4a3a")));
  b.register("kurumaisu", b.box("kurumaisu", [0.7, 0.9, 0.7], [1.4, 0.45, 4.4], b.mat("#303038")));
  b.register("haizen", b.box("haizen", [0.8, 1.0, 0.6], [-1.4, 0.5, 6.8], b.mat("#a0a8a0")));
  b.register("karute", b.box("karute", [1.2, 1.8, 0.4], [1.5, 0.9, 8.6], b.mat("#808880")));
  b.sign("ky-s", ["ステーション", "夜間　面会　禁止　呼び出し　対応"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#080c0a", fg: "#e0ffe8" });
  b.lamp("ky", [0, 2.8, 3.5999999999999996], "#e0ffe8", 0.09, 6, true);
  b.lamp("ky", [0, 2.8, 8.399999999999999], "#e0ffe8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
