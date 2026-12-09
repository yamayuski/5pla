import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 自宅の車庫（x=-3〜3, z=0〜12）。中央に中古車 car（箱）。ドラレコの画面 rec0〜rec3 を運転席側の窓の看板として切り替え表示。
 * 車の後ろ（z=8.5）に人影 back1 / back2、車庫のシャッター shutter は手前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a4c");
  const wall = b.mat("#8a8a86");
  const ceil = b.mat("#5a5a5c");
  b.room("garage", [0, 0, 6], 6, 12, 2.8, { floor, wall, ceiling: ceil }, []);
  b.box("car-body", [1.9, 0.9, 4.2], [0, 0.65, 6], b.mat("#2a3a5a", { specular: 0.7 }));
  b.box("car-roof", [1.7, 0.6, 2.2], [0, 1.4, 5.6], b.mat("#2a3a5a", { specular: 0.7 }));
  b.box("glass", [1.72, 0.45, 0.04], [0, 1.4, 6.8], b.mat("#080c10", { alpha: 0.6, specular: 0.9 }), { collide: false }).isPickable = false;
  for (const [x, z] of [[-0.95, 4.8], [0.95, 4.8], [-0.95, 7.2], [0.95, 7.2]] as Array<[number, number]>) b.cylinder(`wheel-${x}-${z}`, 0.25, 0.7, [x, 0.35, z], b.mat("#101010"), { collide: false });
  const rec = (n: string, lines: string[], on: boolean) => { const s = b.sign(n, lines, [0.6, 0.35], [0, 1.15, 3.88], 0, { bg: "#0a0e14", fg: "#a0e0ff", glow: 0.8 }); s.setEnabled(on); };
  rec("rec0", ["REC ● 再生待機", "▶ 押して再生"], true);
  rec("rec1", ["23:41 後部座席", "乗員：1"], false);
  rec("rec2", ["23:58 後部座席", "乗員：2　3　4"], false);
  rec("rec3", ["00:00 運転席", "乗員：あなた"], false);
  b.sign("play", ["再生する"], [0.4, 0.16], [0.7, 1.0, 3.88], 0, { bg: "#204020", fg: "#c0ffc0", glow: 0.5 });
  b.sign("note", ["中古車　走行距離", "1000km（実際は記録なし）"], [1.0, 0.4], [-2.95, 1.6, 6], Math.PI / 2 * -1 + Math.PI, { bg: "#d8d4b8", fg: "#222", glow: 0.2 });
  b.sign("shutter", ["シャッター"], [0.8, 0.2], [0, 1.8, 0.08], Math.PI, { bg: "#404448", fg: "#c8c8c8", glow: 0.1 });
  b.lamp("garage", [0, 2.6, 3], "#e8f0d0", 0.5, 8, true);
  b.lamp("garage", [0, 2.6, 9], "#e8f0d0", 0.4, 8, true);
  const st = { skin: "#a0a4a0", cloth: "#202228", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  const f1 = b.figure("back1", [-1.3, 0, 9.4], st, false);
  f1.rotation.y = Math.PI;
  const f2 = b.figure("back2", [1.3, 0, 9.6], { ...st, longHair: false }, false);
  f2.rotation.y = Math.PI;
  const f3 = b.figure("rear", [0, 0, 10.8], st, false);
  f3.rotation.y = Math.PI;
  return {};
};
