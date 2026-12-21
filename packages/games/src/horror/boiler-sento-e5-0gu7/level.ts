import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 銭湯の裏、ボイラー室と薪置き場（x=-2.5〜2.5, z=0〜11）。釜 kama, 薪の山 maki, 圧力計 atsu, 煙突の口 entotsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a2a22");
  const wall = b.mat("#4a3a32");
  const ceil = b.mat("#1a100c");
  b.room("bs", [0, 0, 5.5], 5, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("kama", b.box("kama", [1.6, 1.6, 1.0], [-1.6, 0.8, 3], b.mat("#303030")));
  b.register("maki", b.box("maki", [1.2, 1.0, 0.8], [1.8, 0.5, 5], b.mat("#705030")));
  b.register("atsu", b.box("atsu", [0.4, 0.4, 0.2], [-2.3, 1.6, 7], b.mat("#c0b080")));
  b.register("entotsu", b.box("entotsu", [1.0, 1.2, 1.0], [1.2, 2.4, 9], b.mat("#202020")));
  b.sign("bs-s", ["ボイラー室", "火の用心　釜の前に　立たぬこと"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#603020", fg: "#ffe0c0" });
  b.lamp("bs", [0, 3.0, 3.3], "#ffb070", 0.09, 6, true);
  b.lamp("bs", [0, 3.0, 7.699999999999999], "#ffb070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bs-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bs-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
