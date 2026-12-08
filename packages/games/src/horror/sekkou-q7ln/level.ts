import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 美術予備校のデッサン室（x=-5〜5, z=0〜14）。円形に並ぶイーゼル。石膏像 bust1〜bust5（台の上の人影）。
 * 自分のイーゼル easel（interact）、棚の石膏像 shelf。人影 model は教室の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8272");
  const wall = b.mat("#d8d4c8");
  const ceil = b.mat("#e8e4d8");
  const plaster = { skin: "#e8e4d8", cloth: "#e8e4d8", hair: "#e0dccc", eyes: "#605c58", height: 0.55 };
  b.room("studio", [0, 0, 7], 10, 14, 3.2, { floor, wall, ceiling: ceil }, []);
  [[-3, 4], [3, 4], [-3.5, 9], [3.5, 9], [0, 12]].forEach(([x, z], i) => {
    b.box(`pedestal${i + 1}`, [0.7, 1.0, 0.7], [x ?? 0, 0.5, z ?? 0], b.mat("#c8c4b8"));
    b.figure(`bust${i + 1}`, [x ?? 0, 1.0, z ?? 0], plaster, i < 2).rotation.y = (x ?? 0) > 0 ? -Math.PI / 2 : (x === 0 ? Math.PI : Math.PI / 2);
  });
  b.box("easel-pole", [0.08, 1.6, 0.08], [0, 0.8, 3.0], b.mat("#7a5a30"));
  b.box("canvas", [0.9, 1.1, 0.04], [0, 1.2, 3.1], b.mat("#f4f0e4"), { collide: false });
  b.sign("easel", ["あなたのデッサン", "（描く）"], [0.8, 0.35], [0, 1.2, 3.04], Math.PI, { bg: "#f4f0e4", fg: "#222", glow: 0.35 });
  b.sign("notice", ["夜間自習　〜22時", "モチーフは　動かさない"], [1.3, 0.45], [0, 2.3, 0.2], Math.PI, { bg: "#e8e4d0", fg: "#222", glow: 0.2 });
  b.sign("spot", ["スポット"], [0.4, 0.15], [-4.9, 1.3, 7], Math.PI / 2 * -1 + Math.PI, { bg: "#c8c4b0", fg: "#222" });
  b.lamp("room", [0, 3.0, 5], "#fff8e8", 0.55, 11, true);
  b.lamp("room", [0, 3.0, 11], "#fff8e8", 0.5, 11, true);
  b.lamp("spot", [0, 3.0, 12], "#ffffff", 1.2, 7, true).light.setEnabled(false);
  b.figure("model", [0, 0, 13.0], { skin: "#e0dcd0", cloth: "#d8d4c8", hair: "#e8e4d4", eyes: "#000000", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
