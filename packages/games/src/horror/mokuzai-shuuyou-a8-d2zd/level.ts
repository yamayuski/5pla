import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山裾の製材所の作業場（x=-5〜5, z=0〜16）。丸鋸 marunoko, 原木 genboku, 木屑の山 kuzu, 事務所の窓 mado, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a40");
  const wall = b.mat("#9a7a50");
  const ceil = b.mat("#4a3010");
  b.room("mk", [0, 0, 8.0], 10, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("marunoko", b.box("marunoko", [1.6, 1.2, 1.0], [0, 0.6, 6], b.mat("#808890")));
  b.register("genboku", b.box("genboku", [0.8, 0.8, 4.0], [-3.5, 0.4, 9], b.mat("#6a4a28")));
  b.register("kuzu", b.box("kuzu", [2.0, 0.8, 2.0], [3.5, 0.4, 5], b.mat("#d0b080")));
  b.register("mado", b.box("mado", [1.2, 1.0, 0.1], [-4.5, 1.8, 3], b.mat("#304050")));
  b.sign("mk-s", ["製材所", "電源を切ってから　三分間は　近づかない"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#a03010", fg: "#fff0d0" });
  b.lamp("mk", [0, 4.8, 4.8], "#ffe0a0", 0.09, 6, true);
  b.lamp("mk", [0, 4.8, 11.2], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk-hito", [0.0, 0, 14.4], { ...fig, cloth: "#080500", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
