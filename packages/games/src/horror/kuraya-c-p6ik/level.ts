import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い蔵の一階と二階（x=-2〜2, z=0〜10）。長持 nagamochi, 梯子 hashigo, 古い箪笥 tansu, 唐櫃 karabitsu, 蔵の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#6a5a42");
  const ceil = b.mat("#1a1208");
  b.room("kr", [0, 0, 5.0], 4, 10, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("nagamochi", b.box("nagamochi", [1.2, 0.7, 0.6], [-1.2, 0.35, 2.4], b.mat("#5a3a1a")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.4, 0.1], [1.6, 1.2, 4.0], b.mat("#8a6a3a")));
  b.register("tansu", b.box("tansu", [1.0, 1.4, 0.5], [-1.6, 0.7, 6.0], b.mat("#6a4a2a")));
  b.register("karabitsu", b.box("karabitsu", [0.8, 0.5, 0.6], [1.4, 0.25, 8.0], b.mat("#4a3a22")));
  b.sign("kr-s", ["蔵", "蔵の中のものは　持ち出さぬこと"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#1a1208", fg: "#ffd890" });
  b.lamp("kr", [0, 3.0, 3.0], "#ffd890", 0.09, 6, true);
  b.lamp("kr", [0, 3.0, 7.0], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 8.6], { ...fig, cloth: "#040301", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
