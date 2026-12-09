import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 放課後の教室（x=-4〜4, z=0〜9）と廊下（z=-4〜0）。黒板 bb0〜bb3 を切り替え表示。机が四列。
 * 日誌 diary を interact で書く。教卓の裏に人影 teacher、最後列の机に student。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a5a");
  const wall = b.mat("#d0ccb8");
  const ceil = b.mat("#e0dcc8");
  const desk = b.mat("#8a6a40");
  b.room("class", [0, 0, 5], 8, 10, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("front", "x", [0, 0, 0], 8, 3, [0, 1.0, 2.1], wall);
  b.door("class-door", [-0.5, 0, 0], 1.0, 2.1, 0, b.mat("#7a5a30"), { locked: false, interactive: false });
  b.room("hall", [0, 0, -2], 3, 4, 3, { floor, wall, ceiling: ceil }, ["n"]);
  b.box("kyotaku", [1.6, 0.9, 0.7], [0, 0.45, 8.0], desk);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    b.box(`desk-${r}-${c}`, [0.6, 0.7, 0.45], [-2.5 + c * 1.7, 0.35, 2.5 + r * 1.3], desk);
  }
  const bb = (n: string, lines: string[], on: boolean) => { const s = b.sign(n, lines, [4.2, 1.1], [0, 1.7, 9.9], 0, { bg: "#18382a", fg: "#e8f0e0", glow: 0.35 }); s.setEnabled(on); };
  bb("bb0", ["日直　あなた", "（黒板を消す）"], true);
  bb("bb1", ["出席番号", "1　2　3　4"], false);
  bb("bb2", ["出席番号", "1　2　3　4　5　6　7　8"], false);
  bb("bb3", ["　出席番号　", "1　2　3　…　あなたの番号"], false);
  b.sign("diary", ["日誌を書く"], [0.5, 0.2], [0, 0.95, 7.6], Math.PI, { bg: "#d8d0b0", fg: "#222", glow: 0.35 });
  b.sign("eraser", ["黒板を消す"], [0.5, 0.2], [3.0, 1.2, 9.85], 0, { bg: "#d8d0b0", fg: "#222", glow: 0.35 });
  b.lamp("room", [-2, 2.8, 3], "#fff4d0", 0.5, 9, true);
  b.lamp("room", [2, 2.8, 7], "#fff4d0", 0.5, 9, true);
  const st = { skin: "#a8aca4", cloth: "#202838", hair: "#050505", eyes: "#000000", height: 1.0 };
  const s = b.figure("student", [2.5, 0, 6.5], st, false);
  s.rotation.y = Math.PI;
  const t = b.figure("teacher", [0, 0, 9.0], { ...st, cloth: "#38303a", longHair: true, height: 1.12 }, false);
  t.rotation.y = 0;
  return {};
};
