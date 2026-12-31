import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の将棋会館の対局室（x=-3〜3, z=0〜10）。盤 ban, 駒台 komadai, 時計 tokei, 床の間 tokonoma, 襖 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7050");
  const wall = b.mat("#a89068");
  const ceil = b.mat("#100c08");
  b.room("sg", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("ban", b.box("ban", [1.0, 0.3, 1.0], [0.0, 0.4, 3.4], b.mat("#c8a060")));
  b.register("komadai", b.box("komadai", [0.5, 0.3, 0.5], [1.0, 0.2, 3.4], b.mat("#6a4a30")));
  b.register("tokei", b.box("tokei", [0.4, 0.3, 0.3], [-1.0, 0.35, 3.4], b.mat("#403028")));
  b.register("tokonoma", b.box("tokonoma", [1.6, 1.6, 0.2], [2.6, 1.4, 6.4], b.mat("#907848")));
  b.sign("sg-s", ["対局室", "対局中は　私語を　お慎みください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#100c08", fg: "#ffe8b0" });
  b.lamp("sg", [0, 2.5999999999999996, 3.0], "#ffe8b0", 0.09, 6, true);
  b.lamp("sg", [0, 2.5999999999999996, 7.0], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 7.4], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
