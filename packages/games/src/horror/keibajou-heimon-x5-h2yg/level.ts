import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地方競馬場のスタンドとパドック（x=-4〜4, z=0〜14）。馬券売り場 baken, 電光掲示板 keiji, ベンチ bench, パドックの柵 saku, 出口ゲート exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a78");
  const wall = b.mat("#9a9a88");
  const ceil = b.mat("#4a4a3a");
  b.room("kb", [0, 0, 7.0], 8, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050504"), { locked: true, interactive: false });
  b.register("baken", b.box("baken", [1.8, 2.0, 0.6], [-3.0, 1.0, 2.5], b.mat("#b0a888")));
  b.register("keiji", b.box("keiji", [2.4, 0.8, 0.1], [0, 3.0, 13.8], b.mat("#101010")));
  b.register("bench", b.box("bench", [2.0, 0.5, 0.5], [1.5, 0.25, 6], b.mat("#6a5a48")));
  b.register("saku", b.box("saku", [3.0, 0.9, 0.1], [-1.5, 0.45, 10], b.mat("#e8e8e0")));
  b.sign("kb-s", ["スタンド", "第12レース　確定　（払戻し　なし）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#505048", fg: "#f0f8e8" });
  b.lamp("kb", [0, 3.4, 4.2], "#e8f0e0", 0.09, 6, true);
  b.lamp("kb", [0, 3.4, 9.799999999999999], "#e8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [3.0, 0, 11.5], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
