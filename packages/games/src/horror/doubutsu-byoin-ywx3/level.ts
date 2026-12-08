import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 動物病院の入院室（x=-3.5〜3.5, z=0〜12）。ケージ cage1〜cage4（interact：様子を見る）。名札 tag1〜tag4。
 * 診察台 table、診察室から出てくる人影 vet。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  b.room("ward", [0, 0, 6], 7, 12, 2.6, { floor: b.mat("#a8b0a8"), wall: b.mat("#dce4dc"), ceiling: b.mat("#e8f0e8") }, []);
  for (let i = 0; i < 4; i++) {
    const x = -2.4 + i * 1.6;
    b.box(`cage-box-${i}`, [1.2, 1.0, 0.8], [x, 0.5, 10.8], b.mat("#8a9090"));
    b.sign(`cage${i + 1}`, ["ケージ", `No.${i + 1}`], [0.6, 0.3], [x, 1.3, 10.38], Math.PI, { bg: "#e8f0e8", fg: "#223", glow: 0.45 });
    b.sign(`tag${i + 1}`, ["名札", "飼い主　不明"], [0.5, 0.2], [x, 0.7, 10.38], Math.PI, { bg: "#f8f8e8", fg: "#222", glow: 0.35 });
  }
  b.box("table", [1.8, 0.9, 1.0], [-1.5, 0.45, 4], b.mat("#c0c8c0"));
  b.sign("chart", ["本日の入院　4頭", "夜間当直　あなたのみ"], [1.0, 0.4], [0, 1.4, 0.15], Math.PI, { bg: "#f0f0e8", fg: "#222", glow: 0.35 });
  b.lamp("ward", [0, 2.4, 3], "#f0f8f0", 0.5, 8, true);
  b.lamp("ward", [0, 2.4, 8], "#f0f8f0", 0.45, 8, true);
  b.lamp("cage", [0, 2.0, 10], "#a0ffc0", 0.8, 5, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("vet", [0, 0, 11.4], { ...st, cloth: "#a8c8b8", longHair: false }, false).rotation.y = Math.PI;
  b.figure("owner", [2.0, 0, 5], { ...st, cloth: "#403030" }, false).rotation.y = Math.PI / 2 * -1;
  return {};
};
