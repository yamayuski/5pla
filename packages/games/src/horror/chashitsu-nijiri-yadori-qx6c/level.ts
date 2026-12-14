import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 料亭の離れの茶室と待合（x=-3〜3, z=0〜12）。茶碗 chawan, 床の間の掛け軸 kakejiku, 釜 kama, 躙り口 nijiri, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a30");
  const wall = b.mat("#5a5a3a");
  const ceil = b.mat("#1c1c10");
  b.room("kc", [0, 0, 6.0], 6, 12, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("chawan", b.box("chawan", [0.2, 0.1, 0.2], [-2.0, 0.9, 3], b.mat("#506040")));
  b.register("kakejiku", b.box("kakejiku", [0.5, 1.2, 0.05], [2.9, 1.5, 5], b.mat("#d8d0b0")));
  b.register("kama", b.box("kama", [0.5, 0.4, 0.5], [-2.3, 0.45, 8.5], b.mat("#303030")));
  b.register("nijiri", b.box("nijiri", [0.7, 0.7, 0.1], [2.0, 0.4, 10.8], b.mat("#605030")));
  b.sign("kc-s", ["待合", "本日の茶会　一客　一亭"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303820", fg: "#f0f8c8" });
  b.lamp("kc", [0, 2.1999999999999997, 3.5999999999999996], "#e0e8b0", 0.09, 6, true);
  b.lamp("kc", [0, 2.1999999999999997, 8.399999999999999], "#e0e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chashitsu-hito", [1.5, 0, 9.6], { ...fig, cloth: "#10140a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chashitsu-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
