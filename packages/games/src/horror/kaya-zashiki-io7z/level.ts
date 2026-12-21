import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 座敷（x=-5〜5, z=0〜12）。蚊帳 kaya（register、緑の薄箱）、布団 futon（register）、蚊取り線香 coil（register）、
 * 縁側の風鈴 furin（register）、出口 exit-door。人影 granny は縁側、hand は蚊帳の外。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a070");
  const wall = b.mat("#d8cdb0");
  const ceil = b.mat("#c8bc9c");
  b.room("zashiki", [0, 0, 6.0], 10, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a3a"), { locked: true, interactive: false });
  b.register("kaya", b.box("kaya", [3.0, 1.8, 3.4], [0, 0.9, 6], b.mat("#a8c8a0")));
  b.register("futon", b.box("futon", [1.4, 0.2, 2.0], [0, 0.1, 6], b.mat("#e8e0f0")));
  b.register("coil", b.cylinder("coil", 0.1, 0.25, [2.6, 0.06, 4], b.mat("#6a6a5a")));
  b.register("furin", b.cylinder("furin", 0.3, 0.2, [4.5, 2.0, 9], b.mat("#8ac8d8")));
  b.sign("calendar", ["八月", "お盆"], [0.6, 0.6], [-4.95, 1.6, 5], Math.PI / 2, { bg: "#f4f0d8", fg: "#c02020" });
  b.lamp("zashiki", [0, 2.6, 4], "#ffe0a0", 0.3, 8, true);
  b.lamp("zashiki", [0, 2.6, 9], "#ffd890", 0.2, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("granny", [4.3, 0, 10.5], { ...fig, cloth: "#8a7a9a", height: 0.85 }, false).rotation.y = -Math.PI / 2;
  b.figure("hand", [-2.2, 0, 6], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI / 2;
  return {};
};
