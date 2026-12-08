import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 見世物小屋のテント内（x=-3〜3, z=0〜26）。通路の左右に展示の檻 cage1〜cage4。説明札 plate1〜plate4（interact）。
 * 最後の幕 curtain の奥に出し物 exhibit。人影 inmate1〜3 は檻の中。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a2c20");
  const tent = b.mat("#6a1c20");
  const bar = b.mat("#101010");
  b.room("tent", [0, 0, 13], 6, 26, 3.2, { floor, wall: tent, ceiling: tent }, ["n"]);
  b.wallWithGap("rear", "x", [0, 0, 26], 6, 3.2, [0, 2.0, 2.4], tent);
  b.box("curtain", [2.0, 2.4, 0.1], [0, 1.2, 25.9], b.mat("#8a1c28"), { collide: true });
  [6, 11, 16, 21].forEach((z, i) => {
    const side = i % 2 ? 1 : -1;
    b.box(`cage-back-${i + 1}`, [1.6, 2.0, 0.1], [side * 2.2, 1.0, z + 1.0], bar, { collide: false });
    for (let k = 0; k < 6; k++) b.box(`bar-${i + 1}-${k}`, [0.05, 2.0, 0.05], [side * 1.4, 1.0, z - 0.6 + k * 0.4], bar, { collide: false });
    b.sign(`plate${i + 1}`, [["蛇女（のぞき）", "毛むくじゃら", "笑う子ども", "あなた"][i] ?? "", "※お手を触れぬよう"], [0.9, 0.4], [side * 1.3, 1.5, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#e8dcc0", fg: "#331", glow: 0.5 });
    b.lamp("show", [side * 1.2, 2.6, z], "#ffb040", 0.6, 5, true);
  });
  b.sign("ticket", ["木戸銭　三百円", "お一人様ずつ、どうぞ"], [1.2, 0.5], [0, 1.6, 0.4], Math.PI, { bg: "#e8dcc0", fg: "#331", glow: 0.3 });
  b.sign("curtain-sign", ["最後の出し物"], [0.8, 0.25], [0, 2.1, 25.8], 0, { bg: "#202020", fg: "#ff8040", glow: 0.7 });
  b.lamp("exh", [0, 2.6, 27.6], "#ff3020", 0.9, 6, true).light.setEnabled(false);
  const st = { skin: "#a8a89e", cloth: "#4a3a30", hair: "#050505", eyes: "#000000", height: 0.9, longHair: true };
  b.figure("inmate1", [-2.2, 0, 7.0], st, false).rotation.y = Math.PI / 2;
  b.figure("inmate2", [2.2, 0, 12.0], { ...st, longHair: false }, false).rotation.y = -Math.PI / 2;
  b.figure("inmate3", [-2.2, 0, 17.0], { ...st, height: 0.6 }, false).rotation.y = Math.PI / 2;
  b.figure("exhibit", [0, 0, 27.3], { ...st, cloth: "#202028", height: 1.05 }, false).rotation.y = Math.PI;
  return {};
};
