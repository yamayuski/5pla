import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川の渡し場の桟橋と待合小屋（x=-2〜2, z=0〜12）。舟 fune, 運賃箱 unchin, 提灯 chochin, 櫂 kai, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6458");
  const wall = b.mat("#4a4438");
  const ceil = b.mat("#0c0c0a");
  b.room("wt", [0, 0, 6.0], 4, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("fune", b.box("fune", [1.0, 0.5, 2.4], [-1.4, 0.25, 3.0], b.mat("#4a3a2a")));
  b.register("unchin", b.box("unchin", [0.4, 0.5, 0.3], [1.6, 0.9, 4.8], b.mat("#6a5a3a")));
  b.register("chochin", b.box("chochin", [0.4, 0.5, 0.4], [-1.7, 1.9, 7.0], b.mat("#d04030")));
  b.register("kai", b.box("kai", [0.1, 0.1, 2.0], [1.7, 1.0, 8.8], b.mat("#8a6a3a")));
  b.sign("wt-s", ["渡し場", "最終便　日没後は　運航　しません"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0c0c0a", fg: "#ffd8a0" });
  b.lamp("wt", [0, 2.8, 3.5999999999999996], "#ffd8a0", 0.09, 6, true);
  b.lamp("wt", [0, 2.8, 8.399999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("wt-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("wt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
