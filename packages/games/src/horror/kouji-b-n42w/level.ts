import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 建設中ビルの足場と資材置き場（x=-2.5〜2.5, z=0〜12）。仮設リフト lift, 資材 shizai, 安全帯 obi, 投光器 tokouki, 搬出ゲート exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808078");
  const wall = b.mat("#505048");
  const ceil = b.mat("#06080a");
  b.room("kj", [0, 0, 6.0], 5, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("lift", b.box("lift", [1.6, 2.4, 1.6], [-1.6, 1.2, 2.8], b.mat("#c0a020")));
  b.register("shizai", b.box("shizai", [1.8, 0.8, 0.8], [1.8, 0.4, 5.4], b.mat("#707068")));
  b.register("obi", b.box("obi", [0.3, 0.3, 0.3], [-1.8, 1.0, 7.6], b.mat("#e06020")));
  b.register("tokouki", b.box("tokouki", [0.4, 1.8, 0.4], [1.8, 0.9, 9.0], b.mat("#404040")));
  b.sign("kj-s", ["現場事務所前", "ご注意　無断　搭乗　禁止　現在　階　数　誤差"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#06080a", fg: "#c0e0ff" });
  b.lamp("kj", [0, 3.1999999999999997, 3.5999999999999996], "#c0e0ff", 0.09, 6, true);
  b.lamp("kj", [0, 3.1999999999999997, 8.399999999999999], "#c0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kj-hito", [0.0, 0, 10.6], { ...fig, cloth: "#010204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kj-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
