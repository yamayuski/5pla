import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 整体院の施術室（x=-4〜4, z=0〜12）。カーテンで仕切られたベッド bed1〜bed4（x=-3,-1,1,3, z=8）。
 * カーテンの下の足 feet1〜feet4 を切り替え表示。受付 reception は手前。奥に人影 therapist。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#e0dcd0");
  const ceil = b.mat("#ece8e0");
  const curtain = b.mat("#7a9a8a");
  b.room("room", [0, 0, 6], 8, 12, 2.6, { floor, wall, ceiling: ceil }, []);
  for (let i = 0; i < 4; i++) {
    const x = -3 + i * 2;
    b.box(`bed${i + 1}`, [0.8, 0.5, 1.8], [x, 0.25, 9], b.mat("#e8e8e4"));
    b.box(`curtain${i + 1}`, [1.8, 2.0, 0.05], [x, 1.1, 7.7], curtain, { collide: false });
    const s = b.sign(`feet${i + 1}`, ["足"], [0.35, 0.12], [x, 0.1, 7.66], 0, { bg: "#b0a898", fg: "#b0a898", glow: 0.3 });
    s.setEnabled(false);
  }
  b.sign("reception", ["受付", "本日の施術　お一人様"], [1.2, 0.4], [0, 1.4, 0.15], Math.PI, { bg: "#f0ece0", fg: "#223", glow: 0.15 });
  b.sign("peek", ["カーテンを開ける"], [0.5, 0.18], [0.0, 1.5, 7.62], 0, { bg: "#204030", fg: "#c0ffd0", glow: 0.5 });
  b.lamp("room", [-2, 2.4, 3], "#fff4e0", 0.5, 8, true);
  b.lamp("room", [2, 2.4, 3], "#fff4e0", 0.5, 8, true);
  b.lamp("bed", [0, 2.4, 9], "#d8f0e0", 0.5, 7, true).light.setEnabled(false);
  const st = { skin: "#a8aca6", cloth: "#e8e8e0", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("therapist", [0, 0, 10.5], st, false).rotation.y = Math.PI;
  b.figure("guest", [1, 0, 8.6], { ...st, cloth: "#38303a" }, false).rotation.y = Math.PI;
  return {};
};
