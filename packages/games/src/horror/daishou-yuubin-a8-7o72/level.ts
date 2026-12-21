import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧郵便局の仕分け室（x=-3〜3, z=0〜11）。区分棚 kubun, 消印機 keshiin, 郵袋 fukuro, 配達台車 daisha, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a70");
  const wall = b.mat("#9a9a80");
  const ceil = b.mat("#4a4a38");
  b.room("dy", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("kubun", b.box("kubun", [2.0, 1.8, 0.5], [-2.4, 0.9, 3.5], b.mat("#907a50")));
  b.register("keshiin", b.box("keshiin", [0.8, 0.8, 0.6], [2.2, 0.4, 5], b.mat("#505050")));
  b.register("fukuro", b.box("fukuro", [0.8, 0.6, 0.6], [-2.0, 0.3, 8], b.mat("#a09070")));
  b.register("daisha", b.box("daisha", [0.8, 0.8, 1.2], [2.0, 0.4, 9.5], b.mat("#606060")));
  b.sign("dy-s", ["仕分け室", "宛先不明は　戻し箱へ"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#504830", fg: "#fff0c0" });
  b.lamp("dy", [0, 3.0, 3.3], "#f0e8b0", 0.09, 6, true);
  b.lamp("dy", [0, 3.0, 7.699999999999999], "#f0e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dy-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dy-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
