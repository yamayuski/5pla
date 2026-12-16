import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の公園の滑り台（x=-3〜3, z=0〜12）。筒の入口 iriguchi, 梯子 hashigo, 砂場 sunaba, ベンチ benchi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506050");
  const wall = b.mat("#607060");
  const ceil = b.mat("#303c30");
  b.room("su", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030403"), { locked: true, interactive: false });
  b.register("iriguchi", b.box("iriguchi", [1.2, 1.2, 0.4], [0, 0.6, 3], b.mat("#d06040")));
  b.register("hashigo", b.box("hashigo", [0.6, 2.0, 0.2], [-2.5, 1.0, 5.5], b.mat("#808890")));
  b.register("sunaba", b.box("sunaba", [1.8, 0.15, 1.4], [2.0, 0.08, 7.5], b.mat("#c8b080")));
  b.register("benchi", b.box("benchi", [1.4, 0.5, 0.5], [-2.5, 0.25, 9.5], b.mat("#605040")));
  b.sign("su-s", ["公園", "十八時以降　立ち入り禁止　（遊具の使用も　禁止）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304030", fg: "#e0ffe8" });
  b.lamp("su", [0, 2.4, 3.5999999999999996], "#c8f0d0", 0.09, 6, true);
  b.lamp("su", [0, 2.4, 8.399999999999999], "#c8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("su-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("su-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
