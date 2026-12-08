import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ダム内部の監査廊（x=-1.5〜1.5, z=0〜40）。コンクリートの細い通路。点検ポイント point1〜point4（interact）。
 * 漏水表示 leak（look）。人影 worker（通路の先）、追ってくる follower。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  b.room("gallery", [0, 0, 20], 3, 40, 2.4, { floor: b.mat("#4a4c4c"), wall: b.mat("#6a6e6c"), ceiling: b.mat("#5a5e5c") }, []);
  [6, 14, 22, 30].forEach((z, i) => {
    const side = i % 2 ? 1 : -1;
    b.sign(`point${i + 1}`, [`点検　${i + 1}`, "水位計　確認"], [0.6, 0.3], [side * 1.45, 1.5, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#e0d890", fg: "#222", glow: 0.55 });
  });
  b.sign("leak", ["漏水　異常なし", "水音　正常"], [0.8, 0.3], [0, 1.8, 0.15], Math.PI, { bg: "#d8e0d8", fg: "#222", glow: 0.4 });
  b.sign("depth", ["堤体内　水深　あなたの足もと"], [1.0, 0.25], [-1.45, 1.0, 18], Math.PI / 2, { bg: "#103040", fg: "#a0e0ff", glow: 0.6 });
  for (let i = 0; i < 6; i++) b.lamp("gal", [0, 2.2, 4 + i * 7], "#d8e8d0", 0.3, 6, true);
  b.lamp("end", [0, 2.0, 38], "#ff3010", 0.9, 6, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("worker", [0, 0, 26], { ...st, cloth: "#d8a020", longHair: false }, false).rotation.y = Math.PI;
  b.figure("follower", [0, 0, 36.5], { ...st, cloth: "#203040" }, false).rotation.y = Math.PI;
  return {};
};
