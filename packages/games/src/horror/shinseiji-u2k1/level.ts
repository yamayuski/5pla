import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 産院の新生児室（x=-3.5〜3.5, z=0〜10）とその前の廊下。ベビーベッド cot1〜cot7 が二列に並ぶ。
 * ベッドの札 tag1〜tag7（tag7 は最初は非表示）。奥の窓際に人影 nurse。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8c0b8");
  const wall = b.mat("#dce4dc");
  const ceil = b.mat("#e8eee8");
  const cotM = b.mat("#e8e8f0");
  b.room("nursery", [0, 0, 6], 7, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("front", "x", [0, 0, 0], 7, 2.6, [0, 1.0, 2.1], wall);
  b.box("window", [5, 1.2, 0.05], [0, 1.6, 11.9], b.mat("#05080c", { alpha: 0.5 }), { collide: false }).isPickable = false;
  for (let i = 0; i < 7; i++) {
    const col = i < 4 ? -1 : 1;
    const x = col * 2.1;
    const z = i < 4 ? 2.5 + i * 2.4 : 3.7 + (i - 4) * 2.4;
    b.box(`cot${i + 1}`, [0.9, 0.7, 0.6], [x, 0.35, z], cotM);
    b.box(`blanket${i + 1}`, [0.7, 0.12, 0.4], [x, 0.74, z], b.mat("#f0d8d8"), { collide: false });
    const tag = b.sign(`tag${i + 1}`, [i === 6 ? "　" : `Baby ${i + 1}`, i === 6 ? "（なし）" : "No." + (100 + i)], [0.35, 0.2], [x - col * 0.0, 1.1, z + 0.31], 0, { bg: "#f8f0f0", fg: "#222", glow: 0.3 });
    if (i === 6) tag.setEnabled(false);
  }
  b.sign("ledger", ["新生児 台帳", "本日 六名"], [0.7, 0.4], [-3.4, 1.5, 6], Math.PI / 2 * 1, { bg: "#f0f0e8", fg: "#222", glow: 0.15 });
  b.lamp("nur", [0, 2.5, 3], "#e8f0ff", 0.55, 9, true);
  b.lamp("nur", [0, 2.5, 9], "#e8f0ff", 0.55, 9, true);
  const n = b.figure("nurse", [0, 0, 11.0], { skin: "#c8ccc6", cloth: "#e8f0f0", hair: "#060606", eyes: "#000000", height: 1.05, longHair: true }, false);
  n.rotation.y = 0;
  const b2 = b.figure("stand7", [2.1, 0, 5.2], { skin: "#c8ccc6", cloth: "#f0e8e8", hair: "#060606", eyes: "#000000", height: 0.55 }, false);
  b2.rotation.y = Math.PI;
  return {};
};
