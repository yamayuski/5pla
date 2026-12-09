import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ビル地下の機械室（x=-4〜4, z=0〜12）。ブレーカー盤 br-1〜3（奥壁 z=11.9）、階数表示 floors、
 * エレベーター扉 lift-door（東壁）。人影 tech は昇降路の中。出口 exit-door。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5c5a");
  const wall = b.mat("#8a8e88");
  const ceil = b.mat("#6a6e6a");
  b.room("mech", [0, 0, 6], 8, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a4a5a"), { locked: true, interactive: false });
  b.door("lift-door", [3.9, 0, 5], 0.9, 2.1, -Math.PI / 2, b.mat("#b4b8bc"), { locked: true, interactive: false });
  b.register("pipe", b.box("pipe", [0.4, 0.4, 8], [-3.5, 2.2, 6], b.mat("#6a7a8a"), { collide: false }));
  b.box("motor", [1.4, 1.0, 1.4], [-2.4, 0.5, 8], b.mat("#3a5a3a"));
  for (let i = 0; i < 3; i++) {
    b.sign("br-" + (i + 1), ["ブレーカー " + (i + 1), "切"], [0.5, 0.7], [-1.6 + i * 1.2, 1.5, 11.95], 0, { bg: "#2a2e32", fg: "#e8a030" });
  }
  b.sign("floors", ["B2", "▼"], [0.6, 0.3], [3.85, 2.4, 5], -Math.PI / 2, { bg: "#101010", fg: "#ff4a2a", glow: 0.9 });
  b.sign("memo", ["点検記録", "異常なし　最終確認者：不明"], [1.2, 0.5], [-3.95, 1.6, 4], Math.PI / 2, { bg: "#f0ecd8", fg: "#222" });
  b.lamp("mech", [0, 2.6, 4], "#e8ffe8", 0.5, 8, true);
  b.lamp("mech", [0, 2.6, 9], "#e8ffe8", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tech", [3.2, 0, 5], { ...fig, cloth: "#c88a20" }, false).rotation.y = -Math.PI / 2;
  return {};
};
