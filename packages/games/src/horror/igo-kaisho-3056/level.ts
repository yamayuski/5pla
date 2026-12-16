import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い囲碁会所（x=-3〜3, z=0〜9）。碁盤 goban, 碁笥 goke, 座布団 zabuton, 掛け軸 kakejiku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a50");
  const ceil = b.mat("#3a3020");
  b.room("ig", [0, 0, 4.5], 6, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("goban", b.box("goban", [1.0, 0.2, 1.0], [0, 0.4, 3], b.mat("#c8a060")));
  b.register("goke", b.box("goke", [0.3, 0.2, 0.3], [0.9, 0.5, 3.2], b.mat("#302018")));
  b.register("zabuton", b.box("zabuton", [0.6, 0.1, 0.6], [-1.6, 0.05, 3.4], b.mat("#802020")));
  b.register("kakejiku", b.box("kakejiku", [0.6, 1.2, 0.04], [2.8, 1.6, 5.5], b.mat("#d8c8a0")));
  b.sign("ig-s", ["会所", "対局中　（途中で席を立つことを　禁ず）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#403018", fg: "#fff0d0" });
  b.lamp("ig", [0, 2.1999999999999997, 2.6999999999999997], "#ffe8b8", 0.09, 6, true);
  b.lamp("ig", [0, 2.1999999999999997, 6.3], "#ffe8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ig-hito", [0.0, 0, 7.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ig-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
