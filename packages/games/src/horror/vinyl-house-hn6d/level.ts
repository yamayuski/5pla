import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ビニールハウス（x=-4〜4, z=0〜22）。温度計 thermo（register）、トマトの畝 row-0〜5、換気扇 fan（register）、
 * 出口 exit-door。人影 picker は畝の間、shape は奥の膜の前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a3a");
  const wall = b.mat("#bcd0b8");
  const ceil = b.mat("#c8dcc4");
  b.room("house", [0, 0, 11], 8, 22, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a4a"), { locked: true, interactive: false });
  for (let i = 0; i < 6; i++) {
    b.box("row-" + i, [0.8, 1.4, 14], [i < 3 ? -2.2 : 2.2, 0.7, 12 + (i % 3) * 0.1], b.mat(i % 2 === 0 ? "#2a5a2a" : "#3a6a2a"));
  }
  b.register("thermo", b.box("thermo", [0.1, 0.4, 0.05], [-3.9, 1.5, 3], b.mat("#c82020")));
  b.sign("thermo-face", ["温度", "30.0 ℃"], [0.4, 0.3], [-3.85, 1.5, 3], Math.PI / 2, { bg: "#101010", fg: "#ff6040", glow: 0.7 });
  b.register("fan", b.cylinder("fan", 0.8, 0.2, [3.9, 2.0, 10], b.mat("#8a8a8a")));
  b.sign("tag", ["収穫目安", "本日の列　6"], [1.0, 0.4], [3.95, 1.4, 6], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("house", [0, 2.9, 5], "#fff0b0", 0.4, 9, true);
  b.lamp("house", [0, 2.9, 12], "#fff0b0", 0.35, 9, true);
  b.lamp("house", [0, 2.9, 19], "#fff0b0", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("picker", [0, 0, 9], { ...fig, cloth: "#6a5a2a" }, false).rotation.y = Math.PI;
  b.figure("shape", [0, 0, 21], { ...fig, cloth: "#c8dcc4", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
