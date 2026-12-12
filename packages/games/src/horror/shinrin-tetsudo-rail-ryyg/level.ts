import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃線の森林鉄道の線路と詰所（x=-3〜3, z=0〜12）。枕木 makuragi, トロッコ torokko, 信号旗 hata, 詰所 tsumesho, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3a28");
  const wall = b.mat("#3a4a30");
  const ceil = b.mat("#1a2a18");
  b.room("sr", [0, 0, 6.0], 6, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030604"), { locked: true, interactive: false });
  b.register("makuragi", b.box("makuragi", [2.0, 0.2, 0.3], [0.0, 0.1, 4], b.mat("#4a3a28")));
  b.register("torokko", b.box("torokko", [1.0, 0.8, 1.8], [-2.0, 0.4, 6], b.mat("#6a4a30")));
  b.register("hata", b.box("hata", [0.1, 2.0, 0.1], [2.6, 1.0, 7], b.mat("#c03020")));
  b.register("tsumesho", b.box("tsumesho", [1.6, 1.8, 1.0], [2.2, 0.9, 10.4], b.mat("#5a4a38")));
  b.sign("sr-s", ["線路", "保線作業中　列車接近注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c8a020", fg: "#202020" });
  b.lamp("sr", [0, 4.8, 3.5999999999999996], "#a0c090", 0.09, 6, true);
  b.lamp("sr", [0, 4.8, 8.399999999999999], "#a0c090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hosen", [-1.8, 0, 9.8], { ...fig, cloth: "#3a3a2a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hosen2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
