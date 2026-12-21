import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 陶房の登り窯の前室と焚き口（x=-2.5〜2.5, z=0〜11）。焚き口 takiguchi, 土練り台 nerida, 薪の山 maki, 釉薬の甕 kame, 陶房の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a4a");
  const wall = b.mat("#4a3e32");
  const ceil = b.mat("#1a1410");
  b.room("km", [0, 0, 5.5], 5, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("takiguchi", b.box("takiguchi", [1.0, 0.9, 0.6], [-1.8, 0.45, 3.0], b.mat("#2a1a10")));
  b.register("nerida", b.box("nerida", [1.2, 0.8, 0.8], [1.8, 0.4, 5.0], b.mat("#8a7a5a")));
  b.register("maki", b.box("maki", [1.4, 0.8, 0.8], [-1.8, 0.4, 7.5], b.mat("#7a5a30")));
  b.register("kame", b.box("kame", [0.6, 0.7, 0.6], [1.8, 0.35, 9.0], b.mat("#3a5a50")));
  b.sign("km-s", ["窯場", "火入れ前　窯に　近づかないこと"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#1a1410", fg: "#ffb070" });
  b.lamp("km", [0, 2.8, 3.3], "#ffb070", 0.09, 6, true);
  b.lamp("km", [0, 2.8, 7.699999999999999], "#ffb070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [0.0, 0, 9.4], { ...fig, cloth: "#050302", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
