import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 缶詰工場の検品ライン室（x=-3〜3, z=0〜13）。ベルトコンベア beruto, 検品台 kenpin, 缶の山 kan, 制御盤 seigyo, 搬出扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808888");
  const wall = b.mat("#909898");
  const ceil = b.mat("#383c3c");
  b.room("kl", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("beruto", b.box("beruto", [1.0, 0.7, 6.0], [-1.5, 0.35, 6], b.mat("#303434")));
  b.register("kenpin", b.box("kenpin", [1.0, 0.9, 0.8], [2.2, 0.45, 4], b.mat("#a0a8a8")));
  b.register("kan", b.box("kan", [1.0, 1.2, 1.0], [2.3, 0.6, 8], b.mat("#c0c0b0")));
  b.register("seigyo", b.box("seigyo", [0.5, 1.6, 0.4], [-2.6, 0.8, 10.5], b.mat("#506060")));
  b.sign("kl-s", ["検品室", "不良品は　必ず　取り除くこと"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#304040", fg: "#d8fff0" });
  b.lamp("kl", [0, 3.1999999999999997, 3.9], "#e8f8f0", 0.09, 6, true);
  b.lamp("kl", [0, 3.1999999999999997, 9.1], "#e8f8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kl-hito", [0.0, 0, 11.6], { ...fig, cloth: "#080a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kl-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
