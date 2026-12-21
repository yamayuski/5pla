import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 祖父母の家の二階和室（x=-3〜3, z=0〜10）。押し入れ oshiire、ちゃぶ台 chabudai、古い人形ケース no、仏壇 butsudan、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a48");
  const wall = b.mat("#a08a60");
  const ceil = b.mat("#4a3c24");
  b.room("tk", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14100a"), { locked: true, interactive: false });
  b.register("oshiire", b.box("oshiire", [1.8, 2.0, 0.5], [-1.5, 1.0, 9.6], b.mat("#c0b08c")));
  b.register("chabudai", b.box("chabudai", [1.0, 0.4, 1.0], [1.0, 0.2, 4], b.mat("#503418")));
  b.register("butsudan", b.box("butsudan", [0.9, 1.0, 0.5], [2.5, 0.5, 7], b.mat("#2a1c10")));
  b.register("hakoR", b.box("hakoR", [0.5, 0.4, 0.5], [-2.3, 0.2, 4], b.mat("#b08848")));
  b.sign("tk-s", ["祖父母の家", "二階　客間"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#503418", fg: "#f0e0b0" });
  b.lamp("tk", [0, 2.4, 3.0], "#ffe0a8", 0.09, 6, true);
  b.lamp("tk", [0, 2.4, 7.0], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo", [-0.4, 0, 8.4], { ...fig, cloth: "#c0b090", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomo2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
