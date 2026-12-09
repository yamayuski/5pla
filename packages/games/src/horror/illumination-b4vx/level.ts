import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 駅前広場のイルミネーション会場（x=-8〜8, z=0〜36）。並木と電飾のトンネル。スイッチ盤 sw1〜sw4（interact）。
 * 灯り group il1〜il4 は並木の電飾（段階的に点灯）。人影 sh1〜sh4（電飾の下）、中央のツリー tree。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const stone = b.mat("#3a3c40");
  const bark = b.mat("#201810");
  b.box("plaza", [18, 0.1, 40], [0, -0.05, 17], stone);
  for (const sx of [-1, 1]) b.box(`wall-${sx}`, [0.4, 3, 40], [sx * 9, 1.5, 17], b.mat("#14161a"));
  b.box("wall-n", [18, 3, 0.4], [0, 1.5, 37], b.mat("#14161a"));
  b.box("wall-s", [18, 3, 0.4], [0, 1.5, -3], b.mat("#14161a"));
  for (let i = 0; i < 8; i++) for (const sx of [-1, 1]) {
    b.cylinder(`tr-${sx}-${i}`, 5, 0.5, [sx * 3.4, 2.5, 3 + i * 4.3], bark);
  }
  b.cylinder("tree", 6, 2.2, [0, 3, 33], b.mat("#103018"), { diameterTop: 0.2 });
  [["sw1", 6], ["sw2", 14], ["sw3", 22], ["sw4", 30]].forEach(([n, z], i) => {
    b.sign(String(n), ["電飾スイッチ", `第${i + 1}区画`], [0.6, 0.3], [(i % 2 ? 1 : -1) * 2.8, 1.2, Number(z)], Math.PI, { bg: "#202830", fg: "#ffd060", glow: 0.7 });
  });
  b.sign("plan", ["点灯式　本日", "段取り：①→②→③→④"], [1.2, 0.5], [3.5, 1.4, 1.5], Math.PI, { bg: "#f4f0e0", fg: "#223", glow: 0.3 });
  for (let k = 1; k <= 4; k++) for (let j = 0; j < 3; j++) {
    b.lamp(`il${k}`, [(j - 1) * 3.2, 3.6, 3 + (k - 1) * 8 + j * 2], ["#ffd070", "#80c0ff", "#ff90c0", "#ffffff"][k - 1] ?? "#ffffff", 0.5, 8, true).light.setEnabled(false);
  }
  b.lamp("star", [0, 7, 33], "#ffffff", 1.0, 10, true).light.setEnabled(false);
  b.lamp("base", [0, 3.0, 2], "#d0d8f0", 0.3, 8, true);
  const st = { skin: "#a8aaa8", cloth: "#303034", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-1.0, 10], [1.2, 18], [-1.2, 26], [0.8, 31]].forEach(([x, z], i) => {
    b.figure(`sh${i + 1}`, [x ?? 0, 0, z ?? 0], { ...st, longHair: i % 2 === 0 }, false).rotation.y = Math.PI;
  });
  b.figure("angel", [0, 0, 29.8], { ...st, cloth: "#f0f0f0", height: 1.3, longHair: true }, false).rotation.y = Math.PI;
  return {};
};
