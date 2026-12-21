import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 六畳の寝室（x=-2.5〜2.5, z=0〜8）。布団 futon, 枕元の時計 tokei, 押入れ oshiire, 窓 mado, 玄関への襖 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#b8a888");
  const ceil = b.mat("#6a5a40");
  b.room("nf", [0, 0, 4.0], 5, 8, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.2, 0.25, 2.0], [0, 0.12, 3], b.mat("#d8d0c0")));
  b.register("tokei", b.box("tokei", [0.2, 0.15, 0.1], [1.0, 0.1, 1.8], b.mat("#303030")));
  b.register("oshiire", b.box("oshiire", [1.6, 2.0, 0.5], [-1.5, 1.0, 7.7], b.mat("#8a7a58")));
  b.register("mado", b.box("mado", [1.2, 1.2, 0.05], [0, 1.4, 0.1], b.mat("#18202c")));
  b.sign("nf-s", ["寝室", "就寝　（三時に　目覚める）"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#807058", fg: "#fff0c8" });
  b.lamp("nf", [0, 2.1999999999999997, 2.4], "#ffe8b8", 0.09, 6, true);
  b.lamp("nf", [0, 2.1999999999999997, 5.6], "#ffe8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nf-hito", [0.0, 0, 6.4], { ...fig, cloth: "#0c0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nf-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
