import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雨の夜のビルのエントランスホール（x=-3〜3, z=0〜12）。傘立て kasatate, 受付 uketsuke, 自動ドア jidou, 濡れた床 yuka, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6068");
  const wall = b.mat("#7a8088");
  const ceil = b.mat("#4a5058");
  b.room("ka", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080a"), { locked: true, interactive: false });
  b.register("kasatate", b.box("kasatate", [0.7, 0.8, 0.7], [-2.2, 0.4, 4], b.mat("#3a4a5a")));
  b.register("uketsuke", b.box("uketsuke", [2.0, 1.0, 0.6], [1.5, 0.5, 5.5], b.mat("#6a5a4a")));
  b.register("jidou", b.box("jidou", [1.6, 2.2, 0.1], [-1.0, 1.1, 10.5], b.mat("#506070")));
  b.register("yuka", b.box("yuka", [1.4, 0.02, 1.4], [1.8, 0.01, 8], b.mat("#2a3a4a")));
  b.sign("ka-s", ["エントランス", "忘れ物　預かり期限　七日"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a5a7a", fg: "#ffffff" });
  b.lamp("ka", [0, 3.4, 3.5999999999999996], "#c8d8e8", 0.09, 6, true);
  b.lamp("ka", [0, 3.4, 8.399999999999999], "#c8d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kasa", [-1.8, 0, 9.4], { ...fig, cloth: "#1a1a1a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kasa2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
