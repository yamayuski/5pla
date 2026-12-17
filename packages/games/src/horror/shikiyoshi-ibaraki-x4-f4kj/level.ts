import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉鎖プールの更衣室（x=-4〜4, z=0〜14）。ロッカー locker3, ベンチ bench3, シャワー shower, 水面への扉 pool, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a8a8a");
  const wall = b.mat("#7a9a9a");
  const ceil = b.mat("#2a4a4a");
  b.room("sy2", [0, 0, 7.0], 8, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000202"), { locked: true, interactive: false });
  b.register("locker3", b.box("locker3", [0.5, 1.8, 3.0], [-3.7, 0.9, 6], b.mat("#4090b0")));
  b.register("bench3", b.box("bench3", [0.5, 0.5, 3.0], [0, 0.25, 7], b.mat("#a0a090")));
  b.register("shower", b.box("shower", [0.8, 2.2, 0.8], [3, 1.1, 10], b.mat("#909090")));
  b.register("pool", b.box("pool", [1.2, 2.2, 0.2], [0, 1.1, 13.8], b.mat("#406080")));
  b.sign("sy2-s", ["更衣室", "ロッカーの鍵は　お持ち帰りください"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#206080", fg: "#f0ffff" });
  b.lamp("sy2", [0, 2.8, 4.2], "#c0f0f0", 0.09, 6, true);
  b.lamp("sy2", [0, 2.8, 9.799999999999999], "#c0f0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sy2-hito", [0.0, 0, 12.6], { ...fig, cloth: "#05080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sy2-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
