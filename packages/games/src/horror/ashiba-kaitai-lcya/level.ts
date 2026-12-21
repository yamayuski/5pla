import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ビル外壁の足場の足元（x=-3〜3, z=0〜13）。資材置き場 shizai, 仮設階段 kaidan2, 現場事務所 jimusho, 安全掲示 anzen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#687078");
  const ceil = b.mat("#282c30");
  b.room("ab", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060810"), { locked: true, interactive: false });
  b.register("shizai", b.box("shizai", [1.0, 0.6, 2.0], [-2.2, 0.3, 4], b.mat("#807060")));
  b.register("kaidan2", b.box("kaidan2", [0.8, 2.2, 2.0], [2.3, 1.1, 6], b.mat("#707880")));
  b.register("jimusho", b.box("jimusho", [1.4, 1.6, 0.6], [-2.0, 0.8, 9], b.mat("#d0d0c0")));
  b.register("anzen", b.box("anzen", [0.9, 0.7, 0.05], [2.8, 1.5, 10.5], b.mat("#40a040")));
  b.sign("ab-s", ["足場", "解体　明朝まで"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#404850", fg: "#fff0c0" });
  b.lamp("ab", [0, 3.1999999999999997, 3.9], "#ffe8a0", 0.09, 6, true);
  b.lamp("ab", [0, 3.1999999999999997, 9.1], "#ffe8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ashiba-hito", [1.6, 0, 10.6], { ...fig, cloth: "#10141c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ashiba-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
