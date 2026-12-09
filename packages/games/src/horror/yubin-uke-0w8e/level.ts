import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 団地の一階エントランス（x=-3〜3, z=0〜8）。集合ポスト列 box-1〜4 を奥壁に並べる。402 は box-3。
 * 自動ドア exit-door、階段扉 stair-door、人影 tenant（階段側）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a66");
  const wall = b.mat("#8a8a80");
  const ceil = b.mat("#a0a098");
  b.room("lobby", [0, 0, 4], 6, 8, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a6a7a"), { locked: true, interactive: false });
  b.door("stair-door", [2.95, 0, 5], 0.9, 2.1, -Math.PI / 2, b.mat("#7a5a40"), { locked: true, interactive: false });
  for (let i = 0; i < 4; i++) {
    b.sign("box-" + (i + 1), ["40" + (i + 1), i === 2 ? "（空欄）" : "山田"], [0.6, 0.5], [-1.8 + i * 1.2, 1.3, 7.95], 0, { bg: "#c8ccd0", fg: "#222" });
  }
  b.sign("flyer", ["郵便物は毎日回収してください", "溜めないこと　管理組合"], [1.4, 0.5], [-2.95, 1.6, 4], -Math.PI / 2, { bg: "#f4f0e0", fg: "#a02020" });
  b.sign("lightsw", ["402号室 在宅", ""], [0.5, 0.3], [2.95, 1.9, 2.5], Math.PI / 2, { bg: "#101010", fg: "#ffe070", glow: 0.7 });
  b.lamp("lob", [0, 2.4, 2], "#e8f0e0", 0.5, 7, true);
  b.lamp("lob", [0, 2.4, 6], "#e8f0e0", 0.5, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tenant", [2.4, 0, 5], { ...fig, cloth: "#8a8a90", longHair: true }, false).rotation.y = -Math.PI / 2;
  return {};
};
