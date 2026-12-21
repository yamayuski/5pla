import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 海の家（x=-5〜5, z=0〜10）と砂浜（z=10〜26、x=-8〜8）。座敷 zashiki、カウンター counter、
 * 浜側の大開口（z=10）のシャッター shutter（door）、波打ち際の足跡標識 foot-1〜3。出口 exit-door は裏口。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#bcb090");
  const ceil = b.mat("#8a7a5a");
  b.room("hut", [0, 0, 5], 10, 10, 2.8, { floor, wall, ceiling: ceil }, ["s", "n"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  b.wallWithGap("front", "x", [0, 0, 10], 10, 2.8, [0, 3.0, 2.0], wall);
  b.box("sand", [16, 0.04, 16], [0, 0.02, 18], b.mat("#d8c898"));
  const sea = b.box("sea", [16, 0.05, 6], [0, 0.03, 24], b.mat("#1a3a5a"));
  sea.isPickable = false;
  b.register("counter", b.box("counter", [3, 1.0, 0.7], [-2.5, 0.5, 2.2], b.mat("#6a5a3a")));
  b.sign("menu", ["かき氷　四百円", "ラムネ　三百円"], [1.4, 0.5], [-4.95, 1.9, 5], Math.PI / 2, { bg: "#f0f0e0", fg: "#c02020" });
  b.sign("tide", ["潮位 　低", "満ち潮まで あと 2時間"], [1.2, 0.5], [4.95, 1.9, 6], -Math.PI / 2, { bg: "#f0f0e0", fg: "#222" });
  for (let i = 0; i < 3; i++) {
    b.sign("foot-" + (i + 1), ["足跡"], [0.5, 0.3], [-1.6 + i * 0.4, 0.07, 22 - i * 4], 0, { bg: "#2a2a2a", fg: "#2a2a2a" });
  }
  b.register("shutter", b.box("shutter", [3.0, 2.0, 0.08], [0, 1.0, 9.9], b.mat("#7a8088")));
  b.lamp("hut", [-2, 2.7, 3], "#ffe8c0", 0.4, 8, true);
  b.lamp("hut", [2, 2.7, 7], "#ffe8c0", 0.3, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("swimmer", [0, 0, 14], { ...fig, skin: "#a8b0b0", cloth: "#10202a", height: 1.0 }, false).rotation.y = Math.PI;
  b.figure("inside", [3.4, 0, 8.5], { ...fig, skin: "#a8b0b0", cloth: "#10202a" }, false).rotation.y = -Math.PI / 2;
  return {};
};
