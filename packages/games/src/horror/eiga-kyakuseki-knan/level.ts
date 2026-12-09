import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 小さな映画館の客席ホール（x=-5〜5, z=0〜20）。入口は南、スクリーン screen は北の壁。座席は五列。
 * 忘れ物 item-1〜item-3（座席の上の箱）、スクリーン screen（看板）、人影 a1〜a4（客席）、projectionist（映写窓）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a1a1a");
  const wall = b.mat("#2a1818");
  const ceil = b.mat("#1a1010");
  const seatM = b.mat("#8a2a2a");
  b.room("hall", [0, 0, 10], 10, 20, 4, { floor, wall, ceiling: ceil }, []);
  b.door("entrance", [-0.45, 0, 0.1], 0.9, 2.0, 0, b.mat("#3a2a2a"), { locked: false, interactive: false });
  for (let r = 0; r < 5; r++) {
    for (const x of [-3, -1.5, 0, 1.5, 3]) {
      b.box("seat-" + r + "-" + String(x), [0.8, 0.9, 0.7], [x, 0.45, 5 + r * 2.4], seatM, { collide: false });
    }
  }
  const items: Array<[number, number]> = [[-1.5, 5], [3, 9.8], [0, 14.6]];
  items.forEach(([x, z], i) => {
    const it = b.box("item-" + (i + 1), [0.25, 0.2, 0.25], [x ?? 0, 1.0, z ?? 0], b.mat("#e8d84a"), { collide: false });
    b.register("item-" + (i + 1), it);
  });
  b.sign("screen", ["　"], [7, 3.2], [0, 2.4, 19.9], Math.PI, { bg: "#d8d8d0", fg: "#d8d8d0", glow: 0.15 });
  b.sign("note", ["忘れ物　回収", "終映後　一人で"], [1.2, 0.4], [0, 2.0, 0.2], 0, { bg: "#e8e0c8", fg: "#222" });
  b.sign("proj", ["映写室"], [0.8, 0.3], [0, 3.3, 0.2], 0, { bg: "#1c1c1c", fg: "#aaa" });

  b.lamp("hall", [0, 3.6, 4], "#ff9a60", 0.3, 9, true);
  b.lamp("hall", [0, 3.6, 12], "#ff9a60", 0.3, 9, true);
  b.lamp("screen", [0, 2.8, 18], "#f0f0ff", 0.6, 9, true).light.setEnabled(false);

  const fig = { skin: "#b0aca4", cloth: "#2a2a34", hair: "#060606", eyes: "#000000", height: 1.0 };
  const mk = (n: string, x: number, z: number) => {
    const f = b.figure(n, [x, 0, z], { ...fig }, false);
    f.rotation.y = 0;
  };
  mk("a1", -1.5, 7.4);
  mk("a2", 1.5, 9.8);
  mk("a3", -3, 12.2);
  mk("a4", 0, 14.6);
  return {};
};
