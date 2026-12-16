import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ホテルの三階廊下と客室（x=-2.5〜2.5, z=0〜12）。清掃カート kato, 客室ドア tobira, 非常口誘導灯 hijo, 製氷機 seihyo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a48");
  const wall = b.mat("#7a5a58");
  const ceil = b.mat("#3a2020");
  b.room("ht", [0, 0, 6.0], 5, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030202"), { locked: true, interactive: false });
  b.register("kato", b.box("kato", [0.6, 1.0, 1.0], [-1.6, 0.5, 3], b.mat("#b0b0b0")));
  b.register("tobira", b.box("tobira", [1.0, 2.0, 0.1], [2.4, 1.0, 5.5], b.mat("#503028")));
  b.register("hijo", b.box("hijo", [0.5, 0.2, 0.05], [0, 2.3, 8], b.mat("#30d060")));
  b.register("seihyo", b.box("seihyo", [0.8, 1.4, 0.6], [-2.0, 0.7, 9.5], b.mat("#c0c8c8")));
  b.sign("ht-s", ["三階廊下", "本日の清掃　三〇〇号室　要確認　（立入　厳禁）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#503030", fg: "#ffe8e0" });
  b.lamp("ht", [0, 2.4, 3.5999999999999996], "#ffd8c8", 0.09, 6, true);
  b.lamp("ht", [0, 2.4, 8.399999999999999], "#ffd8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ht-hito", [0.0, 0, 10.4], { ...fig, cloth: "#0a0606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ht-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
