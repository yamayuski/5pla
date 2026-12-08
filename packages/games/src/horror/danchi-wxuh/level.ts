import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 団地の階段室（x=-1.5〜1.5, z=0〜16）。簡略化のため一直線の通路を踊り場 f1〜f4（z=3,6.5,10,13.5）で表現する。
 * 階数表示 floor1〜floor4（look）、郵便受け mailbox（interact）、最上階の人影 neighbor。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  b.room("stair", [0, 0, 8], 3, 16, 2.4, { floor: b.mat("#7a7a76"), wall: b.mat("#b8b8ae"), ceiling: b.mat("#9a9a94") }, []);
  for (let i = 0; i < 8; i++) b.box(`step-${i}`, [3, 0.12 + (i % 2) * 0.02, 0.5], [0, 0.06, 1 + i * 1.9], b.mat("#6a6a66"), { collide: false });
  [3, 6.5, 10, 13.5].forEach((z, i) => {
    b.sign(`floor${i + 1}`, [`${i + 2}階`], [0.4, 0.4], [-1.45, 1.6, z], Math.PI / 2, { bg: "#204860", fg: "#e8f0f8", glow: 0.5 });
  });
  b.sign("mailbox", ["郵便受け　503", "あなた様"], [0.7, 0.3], [1.45, 1.2, 8], -Math.PI / 2, { bg: "#b0b0a8", fg: "#221", glow: 0.3 });
  b.sign("door5", ["503"], [0.5, 0.3], [0, 1.6, 15.9], Math.PI, { bg: "#605850", fg: "#e0d0b0", glow: 0.35 });
  b.lamp("stair", [0, 2.3, 3], "#e8f0c0", 0.5, 6, true);
  b.lamp("stair", [0, 2.3, 8], "#e8f0c0", 0.5, 6, true);
  b.lamp("stair", [0, 2.3, 13], "#e8f0c0", 0.5, 6, true);
  b.lamp("top", [0, 2.2, 15], "#ff4020", 0.9, 5, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("neighbor", [0, 0, 15.0], st, false).rotation.y = Math.PI;
  b.figure("below", [0, 0, 1.2], { ...st, cloth: "#c8c8c0" }, false).rotation.y = 0;
  return {};
};
