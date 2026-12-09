import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 空港の長い通路（x=-3〜3, z=0〜40）。中央が動く歩道（見た目のみ）。距離表示 dist1〜dist4（look）。
 * 搭乗口の案内 gate（interact）。通路の途中に清掃員 cleaner、突き当たりに passenger。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  b.room("concourse", [0, 0, 20], 6, 40, 3.6, { floor: b.mat("#8a8a90"), wall: b.mat("#c8c8d0"), ceiling: b.mat("#a8a8b0") }, []);
  b.box("belt", [1.4, 0.05, 36], [0, 0.03, 20], b.mat("#2a2a30"), { collide: false });
  [8, 16, 24, 32].forEach((z, i) => {
    b.sign(`dist${i + 1}`, [`出口まで　${["200", "260", "340", "480"][i]}m`], [0.9, 0.3], [-2.95, 1.8, z], Math.PI / 2, { bg: "#103060", fg: "#ffffff", glow: 0.7 });
  });
  b.sign("gate", ["搭乗口　13", "最終便　搭乗中"], [0.9, 0.35], [2.95, 1.8, 12], -Math.PI / 2, { bg: "#103060", fg: "#ffe060", glow: 0.7 });
  b.sign("notice", ["動く歩道　逆走禁止"], [0.9, 0.25], [0, 2.2, 0.15], Math.PI, { bg: "#c02020", fg: "#fff", glow: 0.6 });
  for (let i = 0; i < 6; i++) b.lamp("hall", [0, 3.3, 3 + i * 7], "#e0e8ff", 0.35, 9, true);
  b.lamp("end", [0, 3.0, 38], "#ff3010", 0.9, 8, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("cleaner", [2.0, 0, 20], { ...st, cloth: "#4a6a8a", longHair: false }, false).rotation.y = Math.PI;
  b.figure("passenger", [0, 0, 38.0], { ...st, cloth: "#c8c8c0" }, false).rotation.y = Math.PI;
  return {};
};
