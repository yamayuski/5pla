import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い製粉所の作業場（x=-3〜3, z=0〜13）。ふるい機 furui, 小麦袋 fukuro, 石臼 usu, 計量台 hakari, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a867a");
  const wall = b.mat("#706c60");
  const ceil = b.mat("#3a3830");
  b.room("fn", [0, 0, 6.5], 6, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("furui", b.box("furui", [1.6, 1.6, 1.0], [-1.8, 0.8, 3], b.mat("#8a7a5a")));
  b.register("fukuro", b.box("fukuro", [1.0, 0.8, 0.8], [2.4, 0.4, 5], b.mat("#d8d0b0")));
  b.register("usu", b.box("usu", [1.2, 0.6, 1.2], [-1.8, 0.3, 8], b.mat("#707068")));
  b.register("hakari", b.box("hakari", [0.8, 1.0, 0.6], [2.2, 0.5, 10], b.mat("#505048")));
  b.sign("fn-s", ["製粉所", "粉は　篩えば　残る"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#3a3830", fg: "#f0ecd8" });
  b.lamp("fn", [0, 3.4, 3.9], "#f0ecd8", 0.09, 6, true);
  b.lamp("fn", [0, 3.4, 9.1], "#f0ecd8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fn-hito", [0.0, 0, 11.2], { ...fig, cloth: "#080806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fn-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
