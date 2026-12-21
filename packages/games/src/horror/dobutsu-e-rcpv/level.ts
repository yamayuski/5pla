import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉園後の動物園の園路（x=-3〜3, z=0〜13）。ふれあい広場の柵 saku, 園内案内図 map, 売店 baiten, サル山 saruyama, 通用門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a44");
  const wall = b.mat("#344230");
  const ceil = b.mat("#0e140c");
  b.room("dz", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("saku", b.box("saku", [2.0, 0.8, 0.1], [-2.0, 0.4, 3.0], b.mat("#6a5a40")));
  b.register("map", b.box("map", [1.2, 0.9, 0.1], [2.5, 1.4, 5.0], b.mat("#a0b080")));
  b.register("baiten", b.box("baiten", [1.4, 1.6, 1.0], [-2.2, 0.8, 8.0], b.mat("#a05030")));
  b.register("saruyama", b.box("saruyama", [1.6, 1.0, 1.6], [2.0, 0.5, 10.0], b.mat("#606050")));
  b.sign("dz-s", ["園路", "夜間は　動物たちが　見ています"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0e140c", fg: "#d0f0c0" });
  b.lamp("dz", [0, 3.0, 3.9], "#d0f0c0", 0.09, 6, true);
  b.lamp("dz", [0, 3.0, 9.1], "#d0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dz-hito", [0.0, 0, 11.6], { ...fig, cloth: "#030502", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dz-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
