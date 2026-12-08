import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * データセンターのサーバー室（x=-5〜5, z=0〜26）。ラック rack-a〜rack-f の列（通路が三本）、冷気、非常灯。
 * 端末 console（ログ看板）、ラックのランプ led-1〜led-4（看板）、人影 admin（通路の奥）、reflection（ラックの扉のガラス）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e62");
  const wall = b.mat("#8a9096");
  const ceil = b.mat("#3a3e42");
  const rack = b.mat("#1c1e22");
  b.room("hall", [0, 0, 13], 10, 26, 3, { floor, wall, ceiling: ceil }, []);
  for (let r = 0; r < 4; r++) {
    b.box("rack-l-" + r, [1.0, 2.2, 2.4], [-3.2, 1.1, 5 + r * 5], rack);
    b.box("rack-r-" + r, [1.0, 2.2, 2.4], [3.2, 1.1, 5 + r * 5], rack);
  }
  b.door("exit-door", [-0.5, 0, 25.9], 1.0, 2.1, 0, b.mat("#6a6e72"), { locked: false, interactive: false });
  const ledNames = ["led-1", "led-2", "led-3", "led-4"];
  ledNames.forEach((n, i) => {
    b.sign(n, ["稼働中", "▮▮▮▮▮▮▮▮"], [0.5, 0.35], [-2.68, 1.5, 5 + i * 5], Math.PI / 2, { bg: "#041a08", fg: "#40ff70", glow: 0.8 });
  });
  b.sign("led-x", ["稼働中", "▮▯▮▯　呼吸"], [0.5, 0.35], [2.68, 1.5, 15], -Math.PI / 2, { bg: "#1a0408", fg: "#ff4060", glow: 0.9 });
  b.sign("console", ["巡回ログ", "異常　０　件"], [0.8, 0.5], [0, 1.5, 0.15], 0, { bg: "#0a1a1a", fg: "#7fe0c0", glow: 0.6 });
  b.sign("exit", ["非常口"], [0.6, 0.25], [0, 2.7, 25.8], Math.PI, { bg: "#0c6a2c", fg: "#fff", glow: 0.8 });

  b.lamp("hall", [0, 2.8, 4], "#a8c8ff", 0.45, 9, true);
  b.lamp("hall", [0, 2.8, 13], "#a8c8ff", 0.45, 9, true);
  b.lamp("hall", [0, 2.8, 22], "#a8c8ff", 0.45, 9, true);

  const fig = { skin: "#9aa4a8", cloth: "#2a3036", hair: "#060606", eyes: "#000000", height: 1.0 };
  const a = b.figure("admin", [0, 0, 20], { ...fig }, false);
  a.rotation.y = 0;
  const f = b.figure("reflection", [0, 0, 6], { ...fig, longHair: true }, false);
  f.rotation.y = 0;
  return {};
};
