import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 屋上遊園地（x=-6〜6, z=0〜24）。柵つき。乗り物 ride1〜ride3（interact：コイン投入）。
 * パンダの乗り物 panda、ミニ観覧車 wheel。人影 child（子供の乗り物の上）、突き当たりの管理人 keeper。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  b.room("roof", [0, 0, 12], 12, 24, 5, { floor: b.mat("#6a6a62"), wall: b.mat("#3a3a40"), ceiling: b.mat("#101018") }, []);
  b.box("panda", [1.2, 1.0, 1.8], [-3, 0.5, 7], b.mat("#e8e8e8"));
  b.box("car", [1.2, 0.9, 2.0], [3, 0.45, 12], b.mat("#c04040"));
  b.box("rocket", [1.0, 1.6, 1.0], [-3, 0.8, 16], b.mat("#4060c0"));
  b.sign("ride1", ["パンダ", "百円"], [0.5, 0.3], [-3, 1.3, 5.95], Math.PI, { bg: "#f0f0e8", fg: "#222", glow: 0.5 });
  b.sign("ride2", ["くるま", "百円"], [0.5, 0.3], [3, 1.3, 10.95], Math.PI, { bg: "#f0f0e8", fg: "#222", glow: 0.5 });
  b.sign("ride3", ["ロケット", "百円"], [0.5, 0.3], [-3, 1.8, 14.95], Math.PI, { bg: "#f0f0e8", fg: "#222", glow: 0.5 });
  b.sign("sale", ["本日　閉店", "ありがとうございました"], [1.2, 0.4], [0, 1.6, 0.15], Math.PI, { bg: "#e8e0d0", fg: "#322", glow: 0.4 });
  b.lamp("roof", [-3, 4.0, 6], "#ffd8a0", 0.5, 10, true);
  b.lamp("roof", [3, 4.0, 14], "#ffd8a0", 0.5, 10, true);
  b.lamp("keeper", [0, 3.5, 21], "#ff3020", 0.9, 8, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("child", [3, 0.9, 12.4], { ...st, cloth: "#c0c040", height: 0.6 }, false).rotation.y = Math.PI;
  b.figure("keeper", [0, 0, 21.5], { ...st, cloth: "#a8a8a0", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
