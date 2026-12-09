import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ラウンジ（x=-6〜6, z=0〜16）。フライト案内板 fids（register）、ベンチ bench-0〜3、ゲート受付 gate（register）、
 * 搭乗ブリッジの扉 bridge（door）、出口 exit-door。人影 pax は搭乗口の列、crew は奥のゲート。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8e96");
  const wall = b.mat("#dce0e8");
  const ceil = b.mat("#eef0f6");
  b.room("lounge", [0, 0, 8], 12, 16, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  for (let i = 0; i < 4; i++) {
    b.box("bench-" + i, [2.4, 0.45, 0.6], [i % 2 === 0 ? -3.5 : 3.5, 0.23, 4 + Math.floor(i / 2) * 3.5], b.mat("#3a4a6a"));
  }
  b.register("fids", b.box("fids", [3.2, 1.2, 0.12], [0, 2.4, 3], b.mat("#101014")));
  b.sign("fids-text", ["最終便　搭乗口 12", "出発　00:00　定刻"], [3.0, 1.0], [0, 2.4, 2.92], Math.PI, { bg: "#101014", fg: "#ffc83c", glow: 0.9 });
  b.register("gate", b.box("gate", [1.6, 1.0, 0.6], [0, 0.5, 14], b.mat("#6a7a8a")));
  b.sign("gate-sign", ["搭乗口 12", "ご搭乗の方は 係員へ"], [1.2, 0.5], [0, 2.0, 15.9], Math.PI, { bg: "#1a3a6a", fg: "#fff" });
  b.sign("rule", ["お忘れ物にご注意ください"], [1.4, 0.3], [-5.95, 1.8, 7], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("lounge", [-3, 3.5, 5], "#f0f4ff", 0.4, 11, true);
  b.lamp("lounge", [3, 3.5, 11], "#f0f4ff", 0.4, 11, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pax", [3.5, 0, 6], { ...fig, cloth: "#404048" }, false).rotation.y = -Math.PI / 2;
  b.figure("crew", [0, 0, 15.4], { ...fig, cloth: "#1a2a4a", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
