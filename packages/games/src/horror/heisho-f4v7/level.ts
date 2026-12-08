import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 図書館の閉架書庫（x=-3〜3, z=0〜20）。通路の両側に書架列。端末 terminal（interact）で請求番号を見る。
 * 通路を塞ぐ可動書架 slide1〜slide3（最初は無効）。奥に人影 reader。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6458");
  const wall = b.mat("#b8b0a0");
  const ceil = b.mat("#8a8478");
  const shelf = b.mat("#4a3a2a");
  b.room("stack", [0, 0, 10], 6, 20, 2.6, { floor, wall, ceiling: ceil }, []);
  for (let i = 0; i < 7; i++) {
    b.box(`shelf-l-${i}`, [1.2, 2.2, 1.6], [-2.2, 1.1, 2 + i * 2.6], shelf);
    b.box(`shelf-r-${i}`, [1.2, 2.2, 1.6], [2.2, 1.1, 2 + i * 2.6], shelf);
  }
  b.sign("terminal", ["蔵書検索", "請求番号を表示"], [0.7, 0.4], [0, 1.3, 0.15], Math.PI, { bg: "#102418", fg: "#90ffb0", glow: 0.7 });
  b.sign("callno", ["請求番号　913.6", "閲覧者　あなた"], [1.0, 0.3], [1.55, 1.6, 12], -Math.PI / 2, { bg: "#e8e0c8", fg: "#221", glow: 0.35 });
  b.sign("log", ["入庫記録　本日 1名", "出庫記録　0名"], [1.0, 0.3], [-1.55, 1.6, 6], Math.PI / 2, { bg: "#e8e0c8", fg: "#221", glow: 0.35 });
  [6, 11, 16].forEach((z, i) => {
    const s = b.sign(`slide${i + 1}`, ["可動書架", "動作中"], [5.6, 2.4], [0, 1.2, z], Math.PI, { bg: "#4a3a2a", fg: "#c8a060", glow: 0.2 });
    s.setEnabled(false);
  });
  b.lamp("stack", [0, 2.4, 4], "#e8e0c0", 0.5, 7, true);
  b.lamp("stack", [0, 2.4, 10], "#e8e0c0", 0.5, 7, true);
  b.lamp("stack", [0, 2.4, 16], "#e8e0c0", 0.5, 7, true);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("reader", [0, 0, 19], st, false).rotation.y = Math.PI;
  return {};
};
