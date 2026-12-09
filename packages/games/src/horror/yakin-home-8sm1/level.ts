import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 介護施設の廊下（x=-1.5〜1.5, z=0〜18）。左右に居室 r1〜r4（ネームプレート sign）。
 * ナースコール表示盤 panel（look）、巡回チェック表 check（interact）。空室 r4 の前に人影 resident。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  b.room("hall", [0, 0, 9], 3, 18, 2.4, { floor: b.mat("#b8b4a0"), wall: b.mat("#e0dcc8"), ceiling: b.mat("#ece8d8") }, []);
  [3, 7, 11, 15].forEach((z, i) => {
    const side = i % 2 ? 1 : -1;
    b.sign(`r${i + 1}`, [i === 3 ? "空室" : `${101 + i}号室`, i === 3 ? "" : "入居者在室"].filter(Boolean), [0.6, 0.3], [side * 1.45, 1.6, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#f0ece0", fg: "#223", glow: 0.35 });
  });
  b.sign("panel", ["ナースコール", "104号室　呼出中"], [0.9, 0.35], [0, 1.9, 0.15], Math.PI, { bg: "#101010", fg: "#ff5040", glow: 0.9 });
  b.sign("check", ["巡回チェック表", "異常なし　に印"], [0.7, 0.4], [1.45, 1.3, 1], -Math.PI / 2, { bg: "#f0f0e8", fg: "#222", glow: 0.3 });
  b.lamp("hall", [0, 2.3, 4], "#e8f0d8", 0.35, 7, true);
  b.lamp("hall", [0, 2.3, 10], "#e8f0d8", 0.35, 7, true);
  b.lamp("hall", [0, 2.3, 15], "#e8f0d8", 0.35, 7, true);
  b.lamp("call", [0, 2.2, 16], "#ff3020", 0.9, 5, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("resident", [0, 0, 17.0], { ...st, cloth: "#e8e0d8", height: 0.95 }, false).rotation.y = Math.PI;
  b.figure("walker", [0.3, 0, 9], { ...st, cloth: "#e0d8d0", height: 0.95 }, false).rotation.y = Math.PI;
  return {};
};
