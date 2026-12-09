import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * マンションのエントランス（x=-4〜4, z=0〜12）。宅配ロッカー locker1〜locker3（interact）。ポスト群 mailbox。
 * オートロック auto（look）。管理人室の窓 window。人影 visitor（外のガラス戸）、inside（ロッカーの裏）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  b.room("entrance", [0, 0, 6], 8, 12, 2.6, { floor: b.mat("#a8a498"), wall: b.mat("#d8d4c8"), ceiling: b.mat("#e8e4d8") }, []);
  b.box("lockers", [5.0, 2.0, 0.6], [0, 1.0, 11.6], b.mat("#6a707a"));
  [-1.6, 0, 1.6].forEach((x, i) => {
    b.sign(`locker${i + 1}`, [`ロッカー ${i + 1}`, "荷物あり"], [0.8, 0.5], [x, 1.2, 11.28], Math.PI, { bg: "#a8c0d8", fg: "#102030", glow: 0.5 });
  });
  b.sign("auto", ["オートロック", "来訪者　1名"], [0.7, 0.3], [-3.95, 1.5, 5], Math.PI / 2, { bg: "#101820", fg: "#80ffa0", glow: 0.7 });
  b.sign("memo", ["お届け先　あなた　部屋番号　404", "現在位置　玄関前"], [1.2, 0.3], [0, 1.9, 11.28], Math.PI, { bg: "#f0f0e0", fg: "#222", glow: 0.4 });
  b.sign("door", ["自動ドア"], [1.4, 2.2], [0, 1.1, 0.1], Math.PI, { bg: "#5a6a78", fg: "#8aa0b0", glow: 0.15 });
  b.lamp("ent", [0, 2.4, 3], "#fff0d8", 0.45, 8, true);
  b.lamp("ent", [0, 2.4, 9], "#fff0d8", 0.4, 7, true);
  b.lamp("lock", [0, 2.2, 10.5], "#ff3020", 0.9, 5, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("visitor", [0, 0, -0.5], { ...st, cloth: "#a0a098" }, false).rotation.y = 0;
  b.figure("courier", [0, 0, 11.0], { ...st, cloth: "#c08020", longHair: false }, false).rotation.y = Math.PI;
  return {};
};
