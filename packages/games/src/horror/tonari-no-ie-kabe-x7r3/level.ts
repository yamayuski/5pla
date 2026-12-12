import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古いアパートの一室（x=-3〜3, z=0〜10）。薄い壁 kabe, 押入れ oshiire, 卓袱台 chabudai, 窓 mado2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#a89878");
  const ceil = b.mat("#6a5a42");
  b.room("tn", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#120e08"), { locked: true, interactive: false });
  b.register("kabe", b.box("kabe", [0.1, 2.2, 2.0], [2.45, 1.1, 4], b.mat("#c8b890")));
  b.register("oshiire", b.box("oshiire", [1.4, 2.0, 0.5], [-1.6, 1.0, 3], b.mat("#a08860")));
  b.register("chabudai", b.box("chabudai", [1.0, 0.35, 1.0], [0, 0.18, 5.5], b.mat("#6a4a28")));
  b.register("mado2", b.box("mado2", [1.0, 1.0, 0.1], [-2.4, 1.4, 8], b.mat("#6a7a9a")));
  b.sign("tn-s", ["部屋", "家賃　三万二千円"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#8a6a30", fg: "#ffffff" });
  b.lamp("tn", [0, 2.3, 3.0], "#ffe0a8", 0.09, 6, true);
  b.lamp("tn", [0, 2.3, 7.0], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tonari", [1.4, 0, 8.0], { ...fig, cloth: "#2a2a2a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tonari2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
