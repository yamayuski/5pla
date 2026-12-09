import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 研究室（x=-5〜5, z=0〜13）。恒温培養器 incubator-a/b（register）、観察日誌 notebook（register）、顕微鏡 scope（register）、
 * 実験台 bench-0〜2、出口 exit-door。人影 postdoc は奥の実験台、sitter は培養器の前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#aab0b0");
  const wall = b.mat("#e8eeee");
  const ceil = b.mat("#f4f8f8");
  b.room("lab", [0, 0, 6.5], 10, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a7a7a"), { locked: true, interactive: false });
  b.register("incubator-a", b.box("incubator-a", [1.0, 1.6, 0.8], [-4.2, 0.8, 4], b.mat("#c8d0d0")));
  b.register("incubator-b", b.box("incubator-b", [1.0, 1.6, 0.8], [-4.2, 0.8, 7], b.mat("#c8d0d0")));
  b.sign("incubator-face", ["37.0 ℃", "培養中　 7 日目"], [0.6, 0.4], [-3.65, 1.6, 4], Math.PI / 2, { bg: "#101010", fg: "#58e0a8", glow: 0.7 });
  b.register("notebook", b.box("notebook", [0.5, 0.04, 0.35], [2.2, 0.93, 2.8], b.mat("#3a3a4a")));
  b.box("notebook-desk", [1.2, 0.9, 0.7], [2.2, 0.45, 2.8], b.mat("#a8a8a0"));
  b.register("scope", b.box("scope", [0.3, 0.5, 0.3], [0, 1.15, 8], b.mat("#2a2a2e")));
  for (let i = 0; i < 3; i++) {
    b.box("bench-" + i, [2.2, 0.9, 0.9], [i % 2 === 0 ? 0 : 3, 0.45, 8 + Math.floor(i / 2) * 3], b.mat("#b8b8b0"));
  }
  b.sign("rule", ["入室時は 白衣 着用"], [1.4, 0.3], [4.95, 1.8, 6], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("lab", [0, 2.9, 4], "#f0ffff", 0.5, 9, true);
  b.lamp("lab", [0, 2.9, 10], "#f0ffff", 0.45, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("postdoc", [3, 0, 11.4], { ...fig, cloth: "#f4f4f4", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sitter", [-3.2, 0, 5.5], { ...fig, cloth: "#e8e8f0" }, false).rotation.y = Math.PI / 2;
  return {};
};
