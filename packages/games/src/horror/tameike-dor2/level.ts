import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ため池の堤（x=-6〜6, z=0〜26）。中央の細い堤防（x=-1〜1）、両側が水面。奥に水門の操作小屋とハンドル。
 * 水位計 gauge、ハンドル handle、人影 w1〜w3（水面）、人影 shore（堤の上）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const earth = b.mat("#4a4a38");
  const water = b.mat("#142630", { alpha: 0.8 });
  const reed = b.mat("#2a3020");
  const sky = b.mat("#04060a");
  b.room("pond", [0, 0, 13], 12, 26, 6, { floor: earth, wall: reed, ceiling: sky }, []);
  const wl = b.box("water-l", [5, 0.5, 26], [-3.5, 0.2, 13], water, { collide: true });
  const wr = b.box("water-r", [5, 0.5, 26], [3.5, 0.2, 13], water, { collide: true });
  wl.isPickable = false;
  wr.isPickable = false;
  b.box("hut", [2.4, 2.4, 2.0], [0, 1.2, 24.6], b.mat("#6a6a60"));
  b.box("handle-post", [0.2, 1.0, 0.2], [0, 0.5, 22.5], b.mat("#8a4a2a"));

  b.sign("gauge", ["水位　２．４ｍ", "危険水位　３．０ｍ"], [0.9, 0.45], [-0.95, 1.4, 6], Math.PI / 2, { bg: "#e8e0c0", fg: "#222" });
  b.sign("handle", ["水門ハンドル", "右に　回す"], [0.6, 0.3], [0, 1.2, 22.3], Math.PI, { bg: "#e8e0c0", fg: "#822" });
  b.sign("warn", ["雨天時　立入禁止", "ため池管理者"], [1.0, 0.4], [0, 1.8, 0.2], 0, { bg: "#e8c840", fg: "#111" });

  b.lamp("dike", [0, 2.4, 4], "#d8e8c0", 0.55, 9, true);
  b.lamp("dike", [0, 2.4, 14], "#d8e8c0", 0.5, 9, true);
  b.lamp("hut", [0, 2.4, 22], "#e0d8b0", 0.5, 8, true);

  const fig = { skin: "#8a9a9a", cloth: "#2a3a3a", hair: "#040608", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("w1", [-2.6, 0.45, 8], { ...fig }, false);
  b.figure("w2", [2.8, 0.45, 13], { ...fig }, false);
  b.figure("w3", [-2.2, 0.45, 18], { ...fig }, false);
  b.figure("shore", [0, 0, 8], { ...fig }, false);
  return {};
};
