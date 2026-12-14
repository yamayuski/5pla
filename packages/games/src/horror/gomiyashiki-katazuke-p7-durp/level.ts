import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 二階建て民家の一階・ごみで埋まった廊下（x=-2〜2, z=0〜12）。ごみ袋 fukuro, 冷蔵庫 reizouko, 古い電話 denwa, 仏壇 butsudan, 勝手口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6250");
  const wall = b.mat("#7a7260");
  const ceil = b.mat("#3a3228");
  b.room("gy", [0, 0, 6.0], 4, 12, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("fukuro", b.box("fukuro", [1.2, 1.0, 1.0], [-0.8, 0.5, 3], b.mat("#202020")));
  b.register("reizouko", b.box("reizouko", [0.7, 1.7, 0.7], [1.5, 0.85, 5.5], b.mat("#c8c8c0")));
  b.register("denwa", b.box("denwa", [0.25, 0.2, 0.2], [-1.6, 0.7, 8], b.mat("#606060")));
  b.register("butsudan", b.box("butsudan", [0.9, 1.0, 0.5], [1.4, 0.5, 10.5], b.mat("#2a1c10")));
  b.sign("gy-s", ["民家の廊下", "依頼内容：全室の片付け　（二階は　立入不要）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#504838", fg: "#f0e8c8" });
  b.lamp("gy", [0, 2.1999999999999997, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("gy", [0, 2.1999999999999997, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gy-hito", [0.0, 0, 11.0], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gy-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
