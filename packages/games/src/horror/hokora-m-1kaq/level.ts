import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田んぼ道の祠と鳥居（x=-3〜3, z=0〜13）。祠 hokora, 供え物 sonae, 賽銭箱 saisen, 石灯籠 toro, 道への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6450");
  const wall = b.mat("#44503c");
  const ceil = b.mat("#1a2214");
  b.room("hk", [0, 0, 6.5], 6, 13, 4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("hokora", b.box("hokora", [1.2, 1.2, 1.0], [0, 0.6, 10], b.mat("#6a6a5a")));
  b.register("sonae", b.box("sonae", [0.6, 0.3, 0.5], [-0.9, 0.15, 8], b.mat("#a08060")));
  b.register("saisen", b.box("saisen", [0.8, 0.5, 0.5], [1.5, 0.25, 6], b.mat("#6a4a28")));
  b.register("toro", b.box("toro", [0.5, 1.2, 0.5], [-2.2, 0.6, 3.5], b.mat("#808878")));
  b.sign("hk-s", ["祠", "三度　見るな　数が　減る"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#1a2214", fg: "#c0d8a8" });
  b.lamp("hk", [0, 3.8, 3.9], "#c0d8a8", 0.09, 6, true);
  b.lamp("hk", [0, 3.8, 9.1], "#c0d8a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 11.6], { ...fig, cloth: "#050804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
