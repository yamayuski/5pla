import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 地下のライブハウス（x=-5〜5, z=0〜18）。フロア（z=0〜12）、ステージ（z=12〜17、高さ0.8）、袖。
 * ステージ上のスポット stage、アンプ amp（interact）、客席の人影 audience1〜4、ステージ上の人影 vocal。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a2a2e");
  const wall = b.mat("#1c1c20");
  const ceil = b.mat("#101014");
  b.room("club", [0, 0, 9], 10, 18, 4, { floor, wall, ceiling: ceil }, []);
  b.box("stage", [10, 0.8, 5], [0, 0.4, 15.5], b.mat("#3a3228"));
  for (const x of [-3, 3]) {
    b.box(`amp-${x}`, [1.2, 1.4, 0.7], [x, 1.5, 17.2], b.mat("#14141a"));
    b.box(`mon-${x}`, [0.8, 0.5, 0.5], [x * 0.7, 1.05, 14], b.mat("#14141a"), { collide: false });
  }
  b.box("drum", [1.4, 0.9, 1.2], [0, 1.25, 16.6], b.mat("#6a2020"), { collide: false });
  b.box("mic", [0.05, 1.4, 0.05], [0, 1.5, 14.2], b.mat("#808080"), { collide: false });
  b.sign("amp", ["アンプ　電源"], [0.6, 0.2], [-3, 1.8, 16.8], Math.PI, { bg: "#202020", fg: "#ff5030", glow: 0.7 });
  b.sign("setlist", ["本日のセットリスト", "1. ＿＿＿＿＿　（葬送）"], [1.3, 0.5], [-4.9, 1.5, 6], Math.PI / 2 * -1 + Math.PI, { bg: "#e8e0c8", fg: "#222", glow: 0.2 });
  b.sign("bar", ["BAR　ドリンク"], [0.9, 0.25], [4.9, 1.8, 4], -Math.PI / 2, { bg: "#202028", fg: "#ffc060", glow: 0.7 });
  b.lamp("floor", [0, 3.6, 4], "#a08060", 0.35, 10, true);
  b.lamp("stage", [0, 3.6, 15], "#ff4050", 1.0, 9, true).light.setEnabled(false);
  b.lamp("stage2", [0, 3.6, 15], "#ffffff", 1.4, 10, true).light.setEnabled(false);
  const st = { skin: "#a0a4a8", cloth: "#18181c", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-3, 8], [1, 9], [3, 6.5], [-1, 5]].forEach(([x, z], i) => {
    b.figure(`audience${i + 1}`, [x ?? 0, 0, z ?? 0], { ...st, longHair: i % 2 === 0 }, false).rotation.y = 0;
  });
  b.figure("vocal", [0, 0.8, 14.6], { ...st, cloth: "#a82030", longHair: true, height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
