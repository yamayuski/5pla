import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 点字図書室（x=-5〜5, z=0〜13）。書架 shelf-0〜3、音声リーダー reader（register）、閲覧机 desk、
 * 点字ブロック帯（床の細い帯）、出口 exit-door。人影 reader-figure は最奥の書架の前、patron は閲覧机。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#e0ddd0");
  const ceil = b.mat("#eceae0");
  b.room("lib", [0, 0, 6.5], 10, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a6a5a"), { locked: true, interactive: false });
  b.box("guide-strip", [0.4, 0.02, 11], [0, 0.01, 6.5], b.mat("#e8c820"));
  for (let i = 0; i < 4; i++) {
    b.box("shelf-" + i, [0.5, 2.0, 3.0], [i % 2 === 0 ? -3.6 : 3.6, 1.0, 4 + Math.floor(i / 2) * 5], b.mat("#6a5a4a"));
  }
  b.register("reader", b.box("reader", [0.5, 0.3, 0.4], [2.2, 0.85, 9.5], b.mat("#2a2a30")));
  b.box("reader-desk", [1.4, 0.75, 0.8], [2.2, 0.38, 9.5], b.mat("#a89878"));
  b.sign("reader-display", ["音声リーダー", "再生中"], [0.5, 0.3], [2.2, 1.1, 9.28], Math.PI, { bg: "#101010", fg: "#8ae88a", glow: 0.6 });
  b.sign("notice", ["静かに　お読みください"], [1.4, 0.3], [-4.95, 1.8, 7], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("lib", [0, 2.9, 4], "#fff4dc", 0.4, 9, true);
  b.lamp("lib", [0, 2.9, 10], "#fff4dc", 0.4, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("reader-figure", [0, 0, 12.5], { ...fig, cloth: "#3a3a3a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("patron", [-1.6, 0, 8.5], { ...fig, cloth: "#506070" }, false).rotation.y = Math.PI / 2;
  return {};
};
