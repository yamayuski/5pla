import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 洗車場の機械室（x=-2.5〜2.5, z=0〜10）。操作盤 sousa, ブラシのモーター motor, 泡のタンク awa, 監視窓 kanshi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#384048");
  const wall = b.mat("#687078");
  const ceil = b.mat("#464e56");
  b.room("sh", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c2024"), { locked: true, interactive: false });
  b.register("sousa", b.box("sousa", [0.6, 1.0, 0.3], [-2.2, 0.9, 4], b.mat("#c8c8c0")));
  b.register("motor", b.box("motor", [0.8, 0.8, 0.8], [1.8, 0.4, 5], b.mat("#304860")));
  b.register("awa", b.cylinder("awa", 0.5, 1.2, [-1.8, 0.6, 7.5], b.mat("#e8e8f0")));
  b.register("kanshi", b.box("kanshi", [0.05, 0.9, 1.8], [2.45, 1.5, 8], b.mat("#182830")));
  b.sign("sh-s", ["洗車中　車内に　人を残さないでください", "24h営業"], [0.9, 0.5], [0, 2.2, 9.9], Math.PI, { bg: "#1060c0", fg: "#ffffff" });
  b.lamp("sh", [0, 2.4, 3], "#d8f0f8", 0.12, 5, true);
  b.lamp("sh", [0, 2.4, 7], "#d0e8f0", 0.1, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("noruhito", [1.9, 0, 8.5], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("awaman", [0, 0, 9.2], { ...fig, cloth: "#e0e8f0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
