import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の路地（x=-3〜3, z=0〜16）。側溝の蓋 futa, 街灯 gaito, 郵便受け post, ブロック塀 hei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303840");
  const wall = b.mat("#485058");
  const ceil = b.mat("#181c20");
  b.room("sk", [0, 0, 8.0], 6, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#05070a"), { locked: true, interactive: false });
  b.register("futa", b.box("futa", [1.6, 0.05, 0.5], [-1.8, 0.03, 3], b.mat("#505050")));
  b.register("gaito", b.box("gaito", [0.2, 3.0, 0.2], [2.8, 1.5, 6], b.mat("#404040")));
  b.register("post", b.box("post", [0.4, 0.8, 0.3], [-2.8, 0.9, 9], b.mat("#a02020")));
  b.register("hei", b.box("hei", [0.3, 1.8, 3.0], [2.9, 0.9, 12], b.mat("#808078")));
  b.sign("sk-s", ["路地", "この先　行き止まり"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#283038", fg: "#e0e8f0" });
  b.lamp("sk", [0, 3.8, 4.8], "#e0e0a0", 0.09, 6, true);
  b.lamp("sk", [0, 3.8, 11.2], "#e0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mizo-kage", [1.5, 0, 13], { ...fig, cloth: "#101418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizo-kage2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
