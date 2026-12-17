import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の路地（x=-2〜2, z=0〜16）。電柱 denchuu, ゴミ集積所 gomi, ブロック塀 hei, 自販機 jihanki, 自宅の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505058");
  const wall = b.mat("#383840");
  const ceil = b.mat("#101018");
  b.room("kr", [0, 0, 8.0], 4, 16, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030308"), { locked: true, interactive: false });
  b.register("denchuu", b.box("denchuu", [0.3, 4.0, 0.3], [-1.7, 2.0, 4], b.mat("#4a3a2a")));
  b.register("gomi", b.box("gomi", [0.8, 0.8, 0.8], [1.5, 0.4, 7], b.mat("#40a060")));
  b.register("hei", b.box("hei", [0.2, 1.4, 3.0], [-1.95, 0.7, 10], b.mat("#909088")));
  b.register("jihanki", b.box("jihanki", [0.6, 1.7, 0.6], [1.6, 0.85, 12], b.mat("#2060a0")));
  b.sign("kr-s", ["路地", "カラスに　注意　　ゴミは　朝　出すこと"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#c0a020", fg: "#101000" });
  b.lamp("kr", [0, 4.3, 4.8], "#ffa040", 0.09, 6, true);
  b.lamp("kr", [0, 4.3, 11.2], "#ffa040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 14.6], { ...fig, cloth: "#050505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
