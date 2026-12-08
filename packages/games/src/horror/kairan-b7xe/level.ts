import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 住宅街の一本道（x=-3〜3, z=0〜36）。両側に低い塀と玄関。1〜5軒目の表札 h1〜h5、最後の家 h6（自分の名前）。
 * 人影 neighbor は郵便受けの前に立つ。街灯 group street。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#303236");
  const wall = b.mat("#8a8678");
  const house = b.mat("#c0b8a4");
  b.box("road", [6, 0.1, 40], [0, -0.05, 18], road);
  b.box("wall-l", [0.3, 1.2, 38], [-3, 0.6, 18], wall);
  b.box("wall-r", [0.3, 1.2, 38], [3, 0.6, 18], wall);
  b.box("end", [6, 3, 0.3], [0, 1.5, 38], b.mat("#222"));
  b.box("start", [6, 3, 0.3], [0, 1.5, -1.5], b.mat("#222"));
  b.box("houses-l", [5, 4, 38], [-6, 2, 18], house);
  b.box("houses-r", [5, 4, 38], [6, 2, 18], house);
  const names = ["佐藤", "鈴木", "田中", "高橋", "渡辺"];
  names.forEach((n, i) => {
    const z = 4 + i * 6.5;
    const side = i % 2 ? 1 : -1;
    b.box(`post-${i + 1}`, [0.3, 0.9, 0.2], [side * 2.7, 0.45, z], b.mat("#5a2a2a"));
    b.sign(`h${i + 1}`, ["表札", n], [0.45, 0.28], [side * 2.7, 1.2, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#f0e8d0", fg: "#222", glow: 0.35 });
    b.lamp("street", [side * 1.5, 2.8, z], "#ffe8b0", 0.5, 6, true);
  });
  b.box("post-6", [0.3, 0.9, 0.2], [2.7, 0.45, 36], b.mat("#5a2a2a"));
  b.sign("h6", ["表札", "あなた"], [0.45, 0.28], [2.7, 1.2, 36], -Math.PI / 2, { bg: "#f0e8d0", fg: "#222", glow: 0.45 });
  b.sign("board", ["回覧板", "順番：1→5　持ち回りで"], [0.5, 0.35], [-1.6, 1.0, 0.5], 0, { bg: "#d8d0b0", fg: "#222", glow: 0.35 });
  b.lamp("last", [1.5, 2.8, 35], "#ff8040", 0.7, 7, true).light.setEnabled(false);
  const st = { skin: "#c2c2ba", cloth: "#4a3a3a", hair: "#050505", eyes: "#000000", height: 1.0 };
  b.figure("nb1", [-2.4, 0, 16], st, false).rotation.y = Math.PI / 2 * -1 + Math.PI;
  b.figure("nb2", [2.4, 0, 28], { ...st, longHair: true, cloth: "#d8d0c8" }, false).rotation.y = Math.PI;
  b.figure("last-fig", [2.2, 0, 35.0], { ...st, cloth: "#1e1e24", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
