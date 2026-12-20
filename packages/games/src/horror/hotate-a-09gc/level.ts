import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 砂利の採石場の待避所と岩壁（x=-3〜3, z=0〜12）。待避小屋 shed, サイレン siren, 岩壁 ganpeki, 重機 juki, 場内ゲート exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8070");
  const wall = b.mat("#6a6050");
  const ceil = b.mat("#0a0806");
  b.room("ht", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("shed", b.box("shed", [1.6, 1.8, 1.6], [-2.0, 0.9, 3.0], b.mat("#708090")));
  b.register("siren", b.box("siren", [0.4, 0.4, 0.4], [2.2, 3.0, 4.6], b.mat("#c03020")));
  b.register("ganpeki", b.box("ganpeki", [5.0, 3.0, 0.6], [0, 1.5, 11.4], b.mat("#7a7060")));
  b.register("juki", b.box("juki", [1.8, 1.4, 2.4], [1.8, 0.7, 8.0], b.mat("#d0a020")));
  b.sign("ht-s", ["待避所", "発破　十分前　全員　待避　人数　確認"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0806", fg: "#ffd8a0" });
  b.lamp("ht", [0, 3.4, 3.5999999999999996], "#ffd8a0", 0.09, 6, true);
  b.lamp("ht", [0, 3.4, 8.399999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ht-hito", [0.0, 0, 10.0], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ht-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
