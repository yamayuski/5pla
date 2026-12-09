import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 高速道路トンネルの路肩（x=-2〜2, z=0〜60）。左壁に非常電話ボックス tel1〜tel4（interact）。
 * 非常口の扉 exit（z=58）。人影 car1 / car2 は路肩の暗がり。トンネル灯 group tun。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#2a2a2c");
  const wall = b.mat("#8a8a80");
  const ceil = b.mat("#5a5a58");
  b.room("tunnel", [0, 0, 30], 4.5, 60, 4.5, { floor: road, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("end", "x", [0, 0, 60], 4.5, 4.5, [0, 1.0, 2.1], wall);
  b.door("exit", [-0.5, 0, 60], 1.0, 2.1, 0, b.mat("#106030"), { locked: true, interactive: false });
  b.sign("exit-sign", ["非常口"], [0.7, 0.22], [0, 2.4, 59.95], 0, { bg: "#106030", fg: "#e0ffe0", glow: 0.9 });
  for (let i = 0; i < 6; i++) b.box(`line-${i}`, [0.12, 0.02, 3], [1.1, 0.01, 4 + i * 10], b.mat("#e8e0a0"), { collide: false });
  [10, 22, 36, 50].forEach((z, i) => {
    b.box(`box-${i + 1}`, [0.5, 2.0, 0.9], [-2.0, 1.0, z], b.mat("#c82020"), { collide: false });
    b.sign(`tel${i + 1}`, ["非常電話", `${(i + 1) * 100}m`], [0.4, 0.3], [-1.74, 1.4, z], Math.PI / 2, { bg: "#c82020", fg: "#fff", glow: 0.6 });
  });
  for (let i = 0; i < 8; i++) b.lamp("tun", [0, 4.2, 4 + i * 8], "#ffb050", 0.45, 9, true);
  b.lamp("red", [0, 3, 50], "#ff2010", 0.8, 12, true).light.setEnabled(false);
  const st = { skin: "#a6a8a0", cloth: "#d0d020", hair: "#050505", eyes: "#000000", height: 1.0 };
  b.figure("car1", [1.5, 0, 18], st, false).rotation.y = Math.PI * 1.5;
  b.figure("car2", [1.4, 0, 40], { ...st, longHair: true }, false).rotation.y = Math.PI * 1.5;
  b.figure("voice", [0.2, 0, 56.5], { ...st, cloth: "#1c2030" }, false).rotation.y = Math.PI;
  return {};
};
