import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 祭りの終わった縁日の通路（x=-3〜3, z=0〜12）。金魚すくいの水槽 suisou, ポイ poi, 提灯 chochin, 屋台の幕 maku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5240");
  const wall = b.mat("#6a6250");
  const ceil = b.mat("#201c18");
  b.room("ki", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("suisou", b.box("suisou", [1.6, 0.5, 1.0], [0, 0.25, 3], b.mat("#3a7a9a")));
  b.register("poi", b.box("poi", [0.2, 0.02, 0.2], [1.2, 0.55, 3], b.mat("#e0d0b0")));
  b.register("chochin", b.box("chochin", [0.3, 0.4, 0.3], [-2.2, 2.0, 7], b.mat("#e04020")));
  b.register("maku", b.box("maku", [2.0, 1.6, 0.05], [1.6, 0.8, 9], b.mat("#c04040")));
  b.sign("ki-s", ["縁日の跡", "本日　終了　（もう一度は　なし）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a3828", fg: "#ffd0a0" });
  b.lamp("ki", [0, 2.8, 3.5999999999999996], "#ffa060", 0.09, 6, true);
  b.lamp("ki", [0, 2.8, 8.399999999999999], "#ffa060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ki-hito", [0.0, 0, 9.8], { ...fig, cloth: "#14100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ki-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
