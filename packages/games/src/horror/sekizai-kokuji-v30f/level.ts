import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 石材工房（x=-5〜5, z=0〜14）。作業台の墓石 stone（register）、依頼書 order（register）、ノミ chisel（register）、
 * 仕上げ済みの石 rows-0〜3、出口 exit-door。人影 mourner は並んだ墓石の間、mason は奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a76");
  const wall = b.mat("#a8a89c");
  const ceil = b.mat("#8a8a82");
  b.room("kobo", [0, 0, 7], 10, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a4a4a"), { locked: true, interactive: false });
  b.register("stone", b.box("stone", [0.7, 1.0, 0.25], [0, 0.9, 5], b.mat("#5a5a5e")));
  b.box("bench", [1.6, 0.4, 0.8], [0, 0.2, 5], b.mat("#6a5a3a"));
  b.register("order", b.box("order", [0.4, 0.05, 0.3], [2.2, 0.9, 3], b.mat("#f4f0d8")));
  b.box("order-desk", [1.0, 0.85, 0.6], [2.2, 0.43, 3], b.mat("#8a7a5a"));
  b.register("chisel", b.box("chisel", [0.1, 0.05, 0.3], [-0.6, 1.0, 4.4], b.mat("#8a8a90")));
  for (let i = 0; i < 4; i++) {
    b.box("rows-" + i, [0.6, 0.9, 0.2], [-4 + i * 0.9, 0.45, 12], b.mat("#6a6a70"));
  }
  b.sign("order-text", ["戒名　注文書", "俗名　（　　　）"], [0.8, 0.4], [2.2, 1.3, 2.7], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.sign("rule", ["作業中", "石粉に注意"], [1.0, 0.4], [-4.95, 1.8, 6], Math.PI / 2, { bg: "#e8c020", fg: "#111" });
  b.lamp("kobo", [-2, 3.2, 4], "#fff4e0", 0.4, 9, true);
  b.lamp("kobo", [2, 3.2, 10], "#fff4e0", 0.35, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mourner", [-2.5, 0, 12.8], { ...fig, cloth: "#101010" }, false).rotation.y = Math.PI;
  b.figure("mason", [3, 0, 12.5], { ...fig, cloth: "#8a8a80", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
