import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 小さな郷土資料館の展示室（x=-4〜4, z=0〜18）。展示ケース case1〜case4（interact）。
 * 土偶 dogu1〜dogu4 はケース上の人影。館内灯 group hall、奥の展示 deep の人影 curator。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5e4e");
  const wall = b.mat("#c8c0a8");
  const ceil = b.mat("#d8d0b8");
  const glass = b.mat("#a0c0d0", { alpha: 0.25, specular: 0.9 });
  b.room("hall", [0, 0, 9], 8, 18, 3.2, { floor, wall, ceiling: ceil }, []);
  [[-2.4, 4], [2.4, 7.5], [-2.4, 11], [2.4, 14.5]].forEach(([x, z], i) => {
    b.box(`base${i + 1}`, [1.0, 0.9, 1.0], [x ?? 0, 0.45, z ?? 0], b.mat("#5a4a38"));
    b.box(`glass${i + 1}`, [1.0, 0.8, 1.0], [x ?? 0, 1.3, z ?? 0], glass, { collide: false }).isPickable = false;
    b.sign(`case${i + 1}`, [["土偶　其の一", "土偶　其の二", "土偶　其の三", "土偶　其の四"][i] ?? "", "出土：地不詳"], [0.55, 0.22], [(x ?? 0) + ((x ?? 0) > 0 ? -0.52 : 0.52), 0.6, z ?? 0], (x ?? 0) > 0 ? Math.PI / 2 : -Math.PI / 2, { bg: "#e8e0c8", fg: "#331", glow: 0.35 });
    b.figure(`dogu${i + 1}`, [x ?? 0, 0.9, z ?? 0], { skin: "#8a6a48", cloth: "#7a5a3a", hair: "#4a3a28", eyes: "#101010", height: 0.45 }, true).rotation.y = (x ?? 0) > 0 ? Math.PI / 2 : -Math.PI / 2;
  });
  b.sign("ledger", ["展示台帳", "土偶　全四点　向き：正面（入口側）"], [1.2, 0.5], [0, 1.6, 0.15], Math.PI, { bg: "#f0ecd8", fg: "#222", glow: 0.2 });
  b.sign("deep-sign", ["特別展示", "（非公開）"], [0.8, 0.3], [0, 2.4, 17.9], 0, { bg: "#202020", fg: "#d0c090", glow: 0.5 });
  b.lamp("hall", [0, 3.0, 4], "#fff4d8", 0.5, 10, true);
  b.lamp("hall", [0, 3.0, 12], "#fff4d8", 0.5, 10, true);
  b.lamp("deep", [0, 2.8, 17], "#ff8040", 0.8, 5, true).light.setEnabled(false);
  b.figure("curator", [0, 0, 16.6], { skin: "#a8a69c", cloth: "#38342c", hair: "#050505", eyes: "#000000", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
