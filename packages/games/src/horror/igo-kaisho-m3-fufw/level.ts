import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 碁会所（x=-3〜3, z=0〜9）。碁盤 goban, 碁笥 goke, 対局時計 tokei, 掛け軸 kakejiku, 玄関の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a08860");
  const wall = b.mat("#b09870");
  const ceil = b.mat("#4a3a20");
  b.room("ig", [0, 0, 4.5], 6, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("goban", b.box("goban", [0.9, 0.5, 0.9], [0, 0.3, 3.5], b.mat("#c8a050")));
  b.register("goke", b.box("goke", [0.3, 0.3, 0.3], [-0.8, 0.5, 3.5], b.mat("#402010")));
  b.register("tokei", b.box("tokei", [0.3, 0.3, 0.2], [0.9, 0.6, 3.5], b.mat("#c0c0c0")));
  b.register("kakejiku", b.box("kakejiku", [0.9, 1.6, 0.05], [0, 1.7, 8.8], b.mat("#e0d8b8")));
  b.sign("ig-s", ["碁会所", "対局中　私語厳禁　（持ち時間　あと　三分）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#201810", fg: "#f0e0b0" });
  b.lamp("ig", [0, 2.5999999999999996, 2.6999999999999997], "#ffe0a0", 0.09, 6, true);
  b.lamp("ig", [0, 2.5999999999999996, 6.3], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ig-hito", [0.0, 0, 5.2], { ...fig, cloth: "#08060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ig-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
