import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 雑居ビルの共用廊下（x=-1.3〜1.3, z=0〜16）。両側に各テナントのドア。突き当たりが非常階段の扉。
 * 案内板 board0〜board3 を切り替え。人影 tenant は廊下の暗がりに立つ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5850");
  const wall = b.mat("#a8a490");
  const ceil = b.mat("#8a8678");
  b.room("corr", [0, 0, 8], 2.6, 16, 2.6, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("stair-wall", "x", [0, 0, 16], 2.6, 2.6, [0, 1.0, 2.1], wall);
  b.door("stair-door", [-0.5, 0, 16], 1.0, 2.1, 0, b.mat("#4a5a4a"), { locked: true, interactive: false });
  b.sign("stair-sign", ["非常階段"], [0.6, 0.2], [0, 2.3, 15.95], 0, { bg: "#106030", fg: "#e0ffe0", glow: 0.9 });
  const shops = ["スナック 夜", "占い", "金融", "整体", "貸事務所", "　"];
  shops.forEach((n, i) => {
    const z = 2.5 + i * 2.4;
    const side = i % 2 ? 1 : -1;
    b.box(`door-${i}`, [0.08, 2.0, 0.9], [side * 1.26, 1.0, z], b.mat("#6a5a4a"), { collide: false });
    b.sign(`plate-${i}`, [n], [0.45, 0.16], [side * 1.2, 1.9, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#d8d0b0", fg: "#222", glow: 0.25 });
  });
  const bd = (n: string, lines: string[], on: boolean) => { const s = b.sign(n, lines, [0.8, 0.9], [0, 1.5, 0.1], Math.PI, { bg: "#202020", fg: "#e8e0c0", glow: 0.5 }); s.setEnabled(on); };
  bd("board0", ["4F 貸事務所", "3F 整体", "2F 金融・占い", "1F スナック夜"], true);
  bd("board1", ["5F ？？", "4F 貸事務所", "3F 整体", "2F 金融・占い"], false);
  bd("board2", ["6F ？？", "5F ？？", "4F 貸事務所", "3F 整体"], false);
  bd("board3", ["13F あなた", "12F ？？", "11F ？？", "10F ？？"], false);
  b.sign("floor", ["4F"], [0.3, 0.2], [0, 2.1, 0.12], Math.PI, { bg: "#101010", fg: "#ff9030", glow: 0.9 });
  b.lamp("corr", [0, 2.4, 4], "#e8e8c0", 0.45, 7, true);
  b.lamp("corr", [0, 2.4, 11], "#e8e8c0", 0.45, 7, true);
  const t = b.figure("tenant", [0, 0, 8.8], { skin: "#a8a8a0", cloth: "#3a2a2a", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true }, false);
  t.rotation.y = 0;
  const s = b.figure("stairman", [0, 0, 17.2], { skin: "#a8a8a0", cloth: "#1e1e24", hair: "#050505", eyes: "#000000", height: 1.1 }, false);
  s.rotation.y = Math.PI;
  return {};
};
