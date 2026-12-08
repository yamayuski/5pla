import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 体育館（x=-7〜7, z=0〜24）。両端にゴール。ボール ball1〜ball4 が転がっている。
 * 用具倉庫 storeroom（z=24の奥）の扉。人影 player は体育館の隅に立つ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b08a50", { specular: 0.6 });
  const wall = b.mat("#8a8a80");
  const ceil = b.mat("#4a4a48");
  b.room("gym", [0, 0, 12], 14, 24, 6, { floor, wall, ceiling: ceil }, []);
  b.wallWithGap("store-wall", "x", [0, 0, 22], 14, 6, [4.5, 1.2, 2.2], wall);
  b.door("store-door", [3.9, 0, 22], 1.2, 2.2, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  b.sign("store-sign", ["用具倉庫"], [0.8, 0.22], [4.5, 2.6, 21.95], Math.PI, { bg: "#d8d0b0", fg: "#222", glow: 0.3 });
  b.box("hoop-n", [1.6, 1.0, 0.1], [0, 3.2, 23.8], b.mat("#e0e0e0"), { collide: false });
  b.box("hoop-s", [1.6, 1.0, 0.1], [0, 3.2, 0.2], b.mat("#e0e0e0"), { collide: false });
  for (let i = 1; i <= 4; i++) {
    const x = [-3.5, 4, -1, 5][i - 1] ?? 0;
    const z = [5, 9, 14, 18][i - 1] ?? 0;
    b.cylinder(`ball${i}`, 0.24, 0.24, [x, 0.12, z], b.mat("#c86020"), { collide: false });
    b.sign(`ballsign${i}`, ["ボール"], [0.4, 0.14], [x, 0.7, z], 0, { bg: "#202020", fg: "#d0a060", glow: 0.35 });
  }
  b.sign("score", ["本日の練習", "終了 17:30"], [1.2, 0.5], [-6.9, 2.0, 12], Math.PI / 2 * -1 + Math.PI, { bg: "#202020", fg: "#e0e0c0", glow: 0.3 });
  for (const z of [5, 12, 19]) b.lamp("gym", [0, 5.2, z], "#fff0d0", 0.5, 12, true);
  b.lamp("store", [4.5, 2.2, 24], "#ffffff", 0.9, 5, true).light.setEnabled(false);
  const st = { skin: "#b0b2aa", cloth: "#d0d0e8", hair: "#050505", eyes: "#000000", height: 1.0 };
  const p = b.figure("shooter", [-6.0, 0, 20], st, false);
  p.rotation.y = Math.PI;
  const q = b.figure("inside", [4.5, 0, 24.5], { ...st, cloth: "#c82020", longHair: true }, false);
  q.rotation.y = Math.PI;
  return {};
};
