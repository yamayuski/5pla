import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜行バスの車内（x=-1.6〜1.6, z=0〜14）。左右に座席列。カーテンの看板 curt1〜curt3（interact）。
 * 運転席の方（z=14）に運転手 driver。乗客 p1〜p3。案内表示 board。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const seat = b.mat("#3a3a5a");
  b.room("bus", [0, 0, 7], 3.2, 14, 2.2, { floor: b.mat("#2a2a30"), wall: b.mat("#6a6a78"), ceiling: b.mat("#8a8a98") }, []);
  for (let i = 0; i < 6; i++) {
    b.box(`seat-l-${i}`, [0.8, 0.9, 0.7], [-1.0, 0.45, 2 + i * 2], seat);
    b.box(`seat-r-${i}`, [0.8, 0.9, 0.7], [1.0, 0.45, 2 + i * 2], seat);
  }
  b.sign("board", ["次は　○○停留所", "乗客　0名"], [0.8, 0.25], [0, 1.9, 13.8], Math.PI, { bg: "#101010", fg: "#ff9030", glow: 0.9 });
  [4, 8, 11].forEach((z, i) => {
    b.sign(`curt${i + 1}`, ["カーテン"], [0.5, 0.3], [-1.55, 1.3, z], Math.PI / 2, { bg: "#202040", fg: "#8080b0", glow: 0.2 });
  });
  b.lamp("bus", [0, 2.0, 3], "#4060a0", 0.35, 6, true);
  b.lamp("bus", [0, 2.0, 9], "#4060a0", 0.35, 6, true);
  b.lamp("head", [0, 2.0, 13], "#ffd890", 0.8, 5, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-1.0, 5], [1.0, 8], [-1.0, 12]].forEach(([x, z], i) => {
    b.figure(`p${i + 1}`, [x ?? 0, 0.3, z ?? 0], { ...st, cloth: ["#503030", "#304050", "#403050"][i] ?? "#333" }, false).rotation.y = Math.PI;
  });
  b.figure("driver", [0, 0, 13.0], { ...st, cloth: "#1a2a4a", height: 1.05 }, false).rotation.y = Math.PI;
  return {};
};
