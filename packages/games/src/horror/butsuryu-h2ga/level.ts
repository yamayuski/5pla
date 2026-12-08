import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 物流倉庫の通路（x=-5〜5, z=0〜30）。高い棚の列 rack-A〜rack-D。棚の側面に棚番号の看板 s1〜s5（interact）。
 * 最後の棚 s6 は番号なし。フォークリフトの警告灯 group beacon。人影 packer は棚の陰。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a84", { specular: 0.3 });
  const wall = b.mat("#6a6e70");
  const ceil = b.mat("#3a3e40");
  const rack = b.mat("#2a4a7a");
  const box = b.mat("#a88a58");
  b.room("wh", [0, 0, 15], 10, 30, 6, { floor, wall, ceiling: ceil }, []);
  for (const [x, nm] of [[-3.2, "A"], [3.2, "B"]] as Array<[number, string]>) {
    b.box(`rack-${nm}`, [1.2, 4.2, 26], [x, 2.1, 14], rack);
    for (let i = 0; i < 8; i++) b.box(`cb-${nm}-${i}`, [1.0, 0.8, 1.6], [x + (x > 0 ? -0.65 : 0.65), 0.6 + (i % 3) * 1.3, 4 + i * 3], box, { collide: false });
  }
  [5, 10, 15, 20, 25].forEach((z, i) => {
    const side = i % 2 ? -1 : 1;
    b.sign(`s${i + 1}`, [`棚　${["A-01", "B-07", "A-12", "B-04", "A-09"][i] ?? ""}`, "ピッキング"], [0.7, 0.3], [side * -1 * 2.55 + 0, 1.4, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#f0e8c8", fg: "#222", glow: 0.45 });
  });
  b.sign("list", ["ピッキングリスト", "A-01　B-07　A-12　B-04　A-09　＿＿＿"], [1.4, 0.5], [0, 1.4, 0.4], 0, { bg: "#f4f0e0", fg: "#222", glow: 0.3 });
  b.sign("s6", ["棚　　　"], [0.7, 0.3], [0, 1.4, 28.5], Math.PI, { bg: "#d8d0b0", fg: "#222", glow: 0.5 });
  b.box("last-shelf", [2.0, 2.2, 0.8], [0, 1.1, 29.4], rack);
  b.box("parcel", [0.9, 0.9, 0.9], [0, 0.5, 28.9], b.mat("#d8d0b8"));
  b.lamp("wh", [0, 5.5, 5], "#e8f0f0", 0.6, 12, true);
  b.lamp("wh", [0, 5.5, 15], "#e8f0f0", 0.6, 12, true);
  b.lamp("wh", [0, 5.5, 25], "#e8f0f0", 0.5, 12, true);
  b.lamp("beacon", [0, 2.0, 12], "#ff8020", 1.0, 8, true).light.setEnabled(false);
  const st = { skin: "#a8aaa6", cloth: "#d89020", hair: "#050505", eyes: "#000000", height: 1.0 };
  b.figure("packer", [-1.9, 0, 12], st, false).rotation.y = Math.PI / 2;
  b.figure("packer2", [0, 0, 27.4], { ...st, cloth: "#c8c8c0", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
