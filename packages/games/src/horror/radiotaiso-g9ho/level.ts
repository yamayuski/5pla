import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 朝焼け前の公園（x=-8〜8, z=0〜30）。中央にラジオ体操の台 stage（z=18）とスタンプ台 stamp（interact）。
 * 並んでいる参加者 p1〜p6。ラジカセ radio（z=17）。ベンチ。街灯 group park。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const grass = b.mat("#2a3822");
  b.box("park", [18, 0.1, 34], [0, -0.05, 14], grass);
  for (const sx of [-1, 1]) b.box(`wall-${sx}`, [0.4, 3, 34], [sx * 9, 1.5, 14], b.mat("#14201a"));
  b.box("wall-n", [18, 3, 0.4], [0, 1.5, 31], b.mat("#14201a"));
  b.box("wall-s", [18, 3, 0.4], [0, 1.5, -3], b.mat("#14201a"));
  b.box("stage", [2.6, 0.5, 2.0], [0, 0.25, 21.0], b.mat("#8a6a40"));
  b.box("radio", [0.6, 0.35, 0.25], [0.6, 0.7, 20.6], b.mat("#c8c8c0"), { collide: false });
  b.box("desk", [1.6, 0.9, 0.8], [-3.2, 0.45, 5], b.mat("#6a5a40"));
  b.sign("stamp", ["スタンプを押す"], [0.7, 0.22], [-3.2, 1.0, 4.58], Math.PI, { bg: "#f0e8d0", fg: "#a01010", glow: 0.45 });
  const cd = (n: string, t: string, on: boolean) => { const s = b.sign(n, ["出席カード", t], [0.6, 0.4], [-3.2, 1.2, 5.44], 0, { bg: "#f8f4e0", fg: "#222", glow: 0.35 }); s.setEnabled(on); };
  cd("card0", "○　○　○　○　○", true);
  cd("card1", "○　○　○　○　○　○　○　○", false);
  cd("card2", "全部　押してあります（あなたの欄）", false);
  b.sign("notice", ["夏休み　ラジオ体操", "朝6:30　毎日"], [1.2, 0.5], [3.4, 1.4, 4], 0, { bg: "#f0f0e0", fg: "#223", glow: 0.35 });
  b.lamp("park", [0, 4.0, 6], "#d8f0e0", 0.4, 12, true);
  b.lamp("park", [0, 4.0, 18], "#d8f0e0", 0.45, 12, true);
  b.lamp("dawn", [0, 3.0, 22], "#ff9060", 0.9, 10, true).light.setEnabled(false);
  const st = { skin: "#a8aaa4", cloth: "#e0e0d8", hair: "#050505", eyes: "#000000", height: 0.85 };
  [[-3, 13], [-1, 14], [1, 13], [3, 14], [-2, 16], [2, 16]].forEach(([x, z], i) => {
    b.figure(`p${i + 1}`, [x ?? 0, 0, z ?? 0], { ...st, longHair: i % 2 === 0, cloth: i % 3 === 0 ? "#d8c8a0" : "#e0e0d8" }, false).rotation.y = Math.PI;
  });
  b.figure("leader", [0, 0.5, 21.5], { ...st, cloth: "#d83030", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
