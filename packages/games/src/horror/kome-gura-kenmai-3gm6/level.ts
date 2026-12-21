import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 農協の米倉庫（x=-3〜3, z=0〜12）。米俵 tawara, 検米棒 kenmai, 秤 hakari, 貯蔵札 chozou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5c40");
  const wall = b.mat("#7a6c4c");
  const ceil = b.mat("#2a2214");
  b.room("kg", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("tawara", b.box("tawara", [1.4, 0.9, 1.0], [-1.8, 0.45, 3.5], b.mat("#b09860")));
  b.register("kenmai", b.box("kenmai", [0.1, 0.1, 0.8], [2.5, 0.9, 5], b.mat("#a0a098")));
  b.register("hakari", b.box("hakari", [0.6, 0.6, 0.5], [-2.4, 0.3, 8], b.mat("#706860")));
  b.register("chozou", b.box("chozou", [0.5, 0.4, 0.05], [2.9, 1.6, 9.5], b.mat("#e0d8b8")));
  b.sign("kg-s", ["米倉庫", "貯蔵米　三百俵　検査　夜間"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403418", fg: "#fff8d8" });
  b.lamp("kg", [0, 2.8, 3.5999999999999996], "#fff0c0", 0.09, 6, true);
  b.lamp("kg", [0, 2.8, 8.399999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kome-hito", [1.6, 0, 9.6], { ...fig, cloth: "#140e04", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kome-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
