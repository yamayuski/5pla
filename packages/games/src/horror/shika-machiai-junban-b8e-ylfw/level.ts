import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間診療の歯科医院（x=-3〜3, z=0〜12）。受付 uketsuke, 番号表示 bangou, 診察室の扉 shinsatsu, 雑誌 zasshi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8c8");
  const wall = b.mat("#d8dede");
  const ceil = b.mat("#a0a8a8");
  b.room("sk", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0a"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [2.0, 1.0, 0.6], [2.0, 0.5, 3], b.mat("#a8b0b0")));
  b.register("bangou", b.box("bangou", [0.8, 0.3, 0.1], [0, 2.2, 11.8], b.mat("#101010")));
  b.register("shinsatsu", b.box("shinsatsu", [0.9, 2.0, 0.1], [-2.9, 1.0, 8], b.mat("#e8e8e0")));
  b.register("zasshi", b.box("zasshi", [0.4, 0.05, 0.3], [-2.2, 0.5, 5], b.mat("#d06060")));
  b.sign("sk-s", ["待合室", "お呼びするまで　お待ちください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#808888", fg: "#f8ffff" });
  b.lamp("sk", [0, 2.5, 3.5999999999999996], "#f0ffff", 0.09, 6, true);
  b.lamp("sk", [0, 2.5, 8.399999999999999], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [-1.8, 0, 9.4], { ...fig, cloth: "#101414", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
