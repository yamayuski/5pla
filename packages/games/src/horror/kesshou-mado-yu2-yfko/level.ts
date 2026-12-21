import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い民家の居間と縁側（x=-3〜3, z=0〜10）。結露した窓 mado, こたつ kotatsu, 石油ストーブ stove, 柱時計 hashira, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#b8a888");
  const ceil = b.mat("#6a5a40");
  b.room("ks", [0, 0, 5.0], 6, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("mado", b.box("mado", [2.4, 1.4, 0.05], [0, 1.4, 9.8], b.mat("#6a7888")));
  b.register("kotatsu", b.box("kotatsu", [1.2, 0.4, 1.2], [-1.2, 0.2, 4], b.mat("#7a4a38")));
  b.register("stove", b.box("stove", [0.5, 0.7, 0.4], [2.2, 0.35, 3], b.mat("#505050")));
  b.register("hashira", b.box("hashira", [0.4, 0.8, 0.2], [-2.8, 1.6, 6.5], b.mat("#4a3a28")));
  b.sign("ks-s", ["居間", "外は　氷点下　（窓は　曇っています）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#605038", fg: "#f8e8c0" });
  b.lamp("ks", [0, 2.1999999999999997, 3.0], "#ffe0a8", 0.09, 6, true);
  b.lamp("ks", [0, 2.1999999999999997, 7.0], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 9.0], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
