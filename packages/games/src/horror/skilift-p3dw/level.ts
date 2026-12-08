import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * スキー場のリフト乗り場から山頂側へ続く雪原（x=-6〜6, z=0〜50）。中央にリフトの支柱とチェア ch1〜ch5（高さ約1.2mで地面近くを降りてくる）。
 * 小屋 hut（z=0）、操作盤の看板 panel（interact）。雪面は白いボックス。人影 sit1〜sit3 はチェアに座る。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const snow = b.mat("#c8d0dc", { emissive: "#1a2028" });
  const steel = b.mat("#3a3e44");
  b.box("slope", [14, 0.1, 54], [0, -0.05, 24], snow);
  for (const sx of [-1, 1]) b.box(`wall-${sx}`, [0.4, 3, 54], [sx * 7, 1.5, 24], b.mat("#14181e"));
  b.box("wall-n", [14, 3, 0.4], [0, 1.5, 51], b.mat("#14181e"));
  b.room("hut", [0, 0, -2.5], 5, 4, 2.6, { floor: b.mat("#5a4a3a"), wall: b.mat("#6a5a48"), ceiling: b.mat("#4a3a2a") }, ["n"]);
  b.box("cable", [0.08, 0.08, 52], [0, 2.8, 24], steel, { collide: false });
  for (let i = 0; i < 5; i++) {
    b.cylinder(`pylon-${i}`, 3.0, 0.3, [0, 1.5, 8 + i * 9], steel);
    b.register(`seat-${i + 1}`, b.box(`seat-${i + 1}`, [1.6, 0.1, 0.6], [0, 0.55, 14 + i * 7.5], steel, { collide: false }));
    b.box(`seatback-${i + 1}`, [1.6, 0.8, 0.08], [0, 0.95, 14.3 + i * 7.5], steel, { collide: false });
  }
  b.sign("panel", ["リフト　停止中", "操作盤（運転）"], [0.9, 0.45], [0, 1.4, -0.4], Math.PI, { bg: "#101820", fg: "#ff6040", glow: 0.8 });
  b.sign("rule", ["本日の営業　終了", "最終便　16:30"], [1.0, 0.4], [-2.2, 1.3, 0.2], 0, { bg: "#f0f0f0", fg: "#223", glow: 0.35 });
  b.lamp("hut", [0, 2.3, -2.5], "#ffd890", 0.7, 6, true);
  b.lamp("slope", [0, 4.0, 12], "#a0c8ff", 0.5, 14, true);
  b.lamp("slope", [0, 4.0, 30], "#a0c8ff", 0.5, 14, true);
  b.lamp("top", [0, 3.0, 47], "#ff5030", 0.9, 8, true).light.setEnabled(false);
  const st = { skin: "#a0a8ac", cloth: "#c82828", hair: "#050505", eyes: "#000000", height: 0.8 };
  [14, 21.5, 29].forEach((z, i) => {
    b.figure(`sit${i + 1}`, [0, 0.58, z - 0.1], { ...st, cloth: i % 2 ? "#e8e8f0" : "#c82828" }, false).rotation.y = 0;
  });
  b.figure("top-fig", [0, 0, 46.2], { ...st, cloth: "#202830", height: 1.15 }, false).rotation.y = Math.PI;
  return {};
};
