import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山あいの集落の共同井戸と路地（x=-2〜2, z=0〜10）。井戸 ido, 釣瓶 tsurube, 桶 oke, 石仏 hotoke, 家の戸口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707868");
  const wall = b.mat("#505848");
  const ceil = b.mat("#060806");
  b.room("id", [0, 0, 5.0], 4, 10, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("ido", b.box("ido", [1.4, 0.8, 1.4], [0.0, 0.4, 3.2], b.mat("#686860")));
  b.register("tsurube", b.box("tsurube", [0.1, 1.4, 0.1], [0.0, 1.5, 3.2], b.mat("#6a5030")));
  b.register("oke", b.box("oke", [0.5, 0.4, 0.5], [1.3, 0.2, 3.6], b.mat("#8a6a40")));
  b.register("hotoke", b.box("hotoke", [0.5, 0.9, 0.4], [-1.6, 0.45, 6.4], b.mat("#7a7a72")));
  b.sign("id-s", ["井戸端", "夜は　水を　汲まぬこと　組合"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#060806", fg: "#d0e8c8" });
  b.lamp("id", [0, 3.0, 3.0], "#d0e8c8", 0.09, 6, true);
  b.lamp("id", [0, 3.0, 7.0], "#d0e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("id-hito", [0.0, 0, 8.4], { ...fig, cloth: "#010201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("id-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
