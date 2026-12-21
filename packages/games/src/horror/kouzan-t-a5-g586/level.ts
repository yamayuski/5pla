import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃坑の坑道（x=-1.5〜1.5, z=0〜14）。レール rail, トロッコ torokko, カンテラ kantera, 坑木 koboku, 出口の鉄扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403830");
  const wall = b.mat("#504840");
  const ceil = b.mat("#201c18");
  b.room("kz", [0, 0, 7.0], 3, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("rail", b.box("rail", [0.1, 0.1, 12], [0.0, 0.05, 7], b.mat("#505050")));
  b.register("torokko", b.box("torokko", [0.9, 0.7, 1.2], [-0.8, 0.35, 5], b.mat("#604030")));
  b.register("kantera", b.box("kantera", [0.2, 0.3, 0.2], [1.3, 1.5, 8], b.mat("#d0a030")));
  b.register("koboku", b.box("koboku", [0.3, 2.4, 0.3], [-1.3, 1.2, 10], b.mat("#503820")));
  b.sign("kz-s", ["坑道入口", "トロッコ道に　立ち入るな"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#302010", fg: "#f0d890" });
  b.lamp("kz", [0, 2.4, 4.2], "#e0a850", 0.09, 6, true);
  b.lamp("kz", [0, 2.4, 9.799999999999999], "#e0a850", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kz-hito", [0.0, 0, 12.4], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kz-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
