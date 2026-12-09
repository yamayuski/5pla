import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ワンルーム（x=-2.5〜2.5, z=0〜7）。東の壁（x=2.5）の向こうが隣室。壁の叩く位置 knock1〜knock3（interact）。
 * 玄関の戸 front（z=0）、ベランダの窓 window（z=7）。隣室の人影 neighbor は押し入れの前、ベランダ側 outside。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a5a");
  const wall = b.mat("#d8d2c0");
  const ceil = b.mat("#e8e4d4");
  b.room("room", [0, 0, 3.5], 5, 7, 2.4, { floor, wall, ceiling: ceil }, ["e"]);
  b.box("east", [0.1, 2.4, 7], [2.5, 1.2, 3.5], wall);
  b.room("next", [4.8, 0, 3.5], 4.6, 7, 2.4, { floor: b.mat("#6a5a40"), wall: b.mat("#a8a090"), ceiling: ceil }, ["w"]);
  b.box("window", [2.0, 1.2, 0.05], [0, 1.4, 6.95], b.mat("#05080c", { alpha: 0.5 }), { collide: false }).isPickable = false;
  b.box("bed", [1.0, 0.5, 2.0], [-1.7, 0.25, 2.5], b.mat("#6a7a9a"));
  b.box("boxes", [0.8, 0.8, 0.8], [-1.8, 0.4, 5.8], b.mat("#a88a58"));
  [1.2, 3.2, 5.2].forEach((z, i) => {
    b.sign(`knock${i + 1}`, ["壁を叩く"], [0.4, 0.15], [2.45, 1.4, z], Math.PI / 2, { bg: "#202830", fg: "#a0d0ff", glow: 0.5 });
  });
  b.sign("memo", ["入居のしおり", "隣室：空室（3年前〜）"], [0.9, 0.45], [-2.45, 1.4, 4.5], -Math.PI / 2, { bg: "#f0ecd8", fg: "#223", glow: 0.25 });
  b.lamp("room", [0, 2.3, 3.5], "#ffe8b8", 0.5, 8, true);
  b.lamp("next", [4.8, 2.2, 3.5], "#e8f0ff", 0.6, 6, true).light.setEnabled(false);
  const st = { skin: "#a8aaa6", cloth: "#d8d4c8", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("neighbor", [4.0, 0, 3.5], st, false).rotation.y = Math.PI / 2 * -1 - Math.PI / 2 + Math.PI;
  b.figure("outside", [0, 0, 7.7], { ...st, cloth: "#202228" }, false).rotation.y = Math.PI;
  return {};
};
