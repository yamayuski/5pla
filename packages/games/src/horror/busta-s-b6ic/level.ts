import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** バスターミナルの待合所（x=-3.5〜3.5, z=0〜12）。電光掲示 keiji1, 長椅子 isu, 時刻表 jikoku, 自販機 jihanki, 乗り場への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7e80");
  const wall = b.mat("#60666a");
  const ceil = b.mat("#262a2e");
  b.room("bt", [0, 0, 6.0], 7, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("keiji1", b.box("keiji1", [1.6, 0.4, 0.1], [0, 2.5, 11.9], b.mat("#101808")));
  b.register("isu", b.box("isu", [2.0, 0.5, 0.6], [-2.4, 0.25, 4], b.mat("#506070")));
  b.register("jikoku", b.box("jikoku", [1.2, 0.9, 0.1], [3.4, 1.6, 6], b.mat("#d0d0c0")));
  b.register("jihanki", b.box("jihanki", [0.9, 1.8, 0.7], [2.8, 0.9, 3], b.mat("#c03030")));
  b.sign("bt-s", ["待合所", "本日の運行は　終了しました"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#262a2e", fg: "#e0ecf4" });
  b.lamp("bt", [0, 3.0, 3.5999999999999996], "#e0ecf4", 0.09, 6, true);
  b.lamp("bt", [0, 3.0, 8.399999999999999], "#e0ecf4", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bt-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050607", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
