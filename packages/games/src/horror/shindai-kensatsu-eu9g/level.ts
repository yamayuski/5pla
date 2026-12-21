import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 寝台車の通路（x=-1.2〜1.2, z=0〜26 の細い通路）。個室の扉 cabin-a/b/c（register）、車掌の窓口 conductor（register）、
 * 連結部の扉 vestibule（door）、出口 exit-door。人影 passenger は個室の前、guard は最後尾。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a3a");
  const wall = b.mat("#5a4a42");
  const ceil = b.mat("#3a2e2a");
  b.room("sleeper", [0, 0, 13], 3, 26, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a6a6a"), { locked: true, interactive: false });
  const names = ["a", "b", "c"];
  for (let i = 0; i < 3; i++) {
    b.register("cabin-" + names[i], b.box("cabin-" + names[i], [0.06, 2.0, 0.9], [i % 2 === 0 ? -1.45 : 1.45, 1.0, 6 + i * 6], b.mat("#8a6a4a")));
    b.sign("num-" + i, ["" + (3 - i) + "号室"], [0.4, 0.3], [i % 2 === 0 ? -1.4 : 1.4, 2.2, 6 + i * 6], i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2, { bg: "#101010", fg: "#ffd870", glow: 0.7 });
  }
  b.register("conductor", b.box("conductor", [0.5, 0.4, 0.3], [1.45, 1.6, 2.5], b.mat("#2a2a2e")));
  b.sign("ticket", ["検札", "席番号 ー ー"], [0.5, 0.3], [1.4, 1.6, 2.5], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("sleeper", [0, 2.5, 5], "#ffc880", 0.35, 8, true);
  b.lamp("sleeper", [0, 2.5, 13], "#ffc880", 0.3, 8, true);
  b.lamp("sleeper", [0, 2.5, 21], "#ffc880", 0.25, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("passenger", [-0.6, 0, 12], { ...fig, cloth: "#c8c8d0" }, false).rotation.y = Math.PI / 2;
  b.figure("guard", [0, 0, 24.6], { ...fig, cloth: "#1a2a4a", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
