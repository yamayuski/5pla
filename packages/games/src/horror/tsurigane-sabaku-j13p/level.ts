import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** チャペル（x=-3〜3, z=0〜12）。席札 sekifuda、ベンチ bench、オルガン organ、祭壇の十字架 jyuuji、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8070");
  const wall = b.mat("#b8b0a0");
  const ceil = b.mat("#706858");
  b.room("tc", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2820"), { locked: true, interactive: false });
  b.register("sekifuda", b.box("sekifuda", [0.3, 0.04, 0.2], [-0.6, 0.55, 3], b.mat("#f0e8d8")));
  b.register("bench", b.box("bench", [4.0, 0.5, 0.5], [0, 0.25, 5.5], b.mat("#503820")));
  b.register("organ", b.box("organ", [1.4, 1.4, 0.6], [-2.4, 0.7, 9], b.mat("#403028")));
  b.register("jyuuji", b.box("jyuuji", [0.3, 1.6, 0.1], [0, 2.4, 11.9], b.mat("#c8a860")));
  b.sign("tc-s", ["Chapel", "明日　十一時　挙式"], [0.9, 0.5], [0, 3.0, 11.9], Math.PI, { bg: "#f8f0e0", fg: "#a08040" });
  b.lamp("tc", [0, 3.4, 4], "#e0d4b8", 0.08, 7, true);
  b.lamp("tc", [0, 3.4, 9], "#d8ccb0", 0.06, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shinro", [0.0, 0, 9.6], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shinro2", [0, 0, 11.0], { ...fig, cloth: "#0a0a0a", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
