import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ビル地下の変電室（x=-3〜3, z=0〜12）。受電盤 jiyuden, 電圧計 keiki, 絶縁手袋の棚 tebukuro, 操作レバー lever, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6c70");
  const wall = b.mat("#505256");
  const ceil = b.mat("#1e2022");
  b.room("hd", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("jiyuden", b.box("jiyuden", [2.0, 2.0, 0.5], [-1.8, 1.0, 3], b.mat("#5a6068")));
  b.register("keiki", b.box("keiki", [0.5, 0.5, 0.1], [2.7, 1.5, 5], b.mat("#c0c0c0")));
  b.register("tebukuro", b.box("tebukuro", [0.8, 0.6, 0.4], [-2.2, 0.3, 8], b.mat("#a05020")));
  b.register("lever", b.box("lever", [0.3, 1.0, 0.3], [2.4, 0.5, 10], b.mat("#c03020")));
  b.sign("hd-s", ["変電室", "高圧　近寄るな　背後にも"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1e2022", fg: "#d0d8f0" });
  b.lamp("hd", [0, 3.0, 3.5999999999999996], "#d0d8f0", 0.09, 6, true);
  b.lamp("hd", [0, 3.0, 8.399999999999999], "#d0d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hd-hito", [0.0, 0, 10.6], { ...fig, cloth: "#040406", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hd-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
