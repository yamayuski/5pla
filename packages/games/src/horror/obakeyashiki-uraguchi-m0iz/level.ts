import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** お化け屋敷の裏方（x=-3〜3, z=0〜12）。操作盤 sosa, 人形庫 ningyoko, 非常口 hijoguchi, 衣装棚 isho2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3040");
  const wall = b.mat("#5a5060");
  const ceil = b.mat("#201a28");
  b.room("ob", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#08060c"), { locked: true, interactive: false });
  b.register("sosa", b.box("sosa", [0.8, 1.0, 0.5], [-2.4, 0.5, 4], b.mat("#404048")));
  b.register("ningyoko", b.box("ningyoko", [0.5, 1.8, 2.0], [2.7, 0.9, 5], b.mat("#503848")));
  b.register("hijoguchi", b.box("hijoguchi", [0.1, 1.8, 0.8], [2.95, 0.9, 9], b.mat("#20a040")));
  b.register("isho2", b.box("isho2", [0.6, 1.6, 0.6], [-2.5, 0.8, 8.5], b.mat("#603050")));
  b.sign("ob-s", ["裏方", "閉園後　仕掛け点検"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a3a8a", fg: "#ffffff" });
  b.lamp("ob", [0, 2.5999999999999996, 3.5999999999999996], "#c8a8e0", 0.09, 6, true);
  b.lamp("ob", [0, 2.5999999999999996, 8.399999999999999], "#c8a8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bakemono", [1.6, 0, 9.6], { ...fig, cloth: "#1c1420", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bakemono2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
