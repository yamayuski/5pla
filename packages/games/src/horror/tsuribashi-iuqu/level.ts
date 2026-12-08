import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 山あいの吊り橋。幅1.6m・長さ44m（z=2〜46）。始点の展望台 z=-3〜2、終点の小屋 z=46〜52。
 * 標識 m30/m20/m10 は橋の途中に立ち、子どもの人影 kid1〜kid3 は先の橋上に立つ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const plank = b.mat("#5a4630");
  const rope = b.mat("#8a7a5a");
  const rock = b.mat("#2a2c2e");
  const wood = b.mat("#4a3a28");

  b.box("start-deck", [6, 0.3, 5], [0, -0.15, -0.5], rock);
  b.box("bridge", [1.7, 0.1, 44], [0, -0.05, 24], plank);
  for (let i = 0; i < 22; i++) b.box(`gap-${i}`, [1.7, 0.03, 0.06], [0, 0.0, 3 + i * 2], wood, { collide: false });
  for (const sx of [-1, 1]) {
    b.box(`rail-${sx}`, [0.06, 1.1, 44], [sx * 0.85, 0.55, 24], rope);
    for (let i = 0; i < 12; i++) b.box(`post-${sx}-${i}`, [0.1, 1.4, 0.1], [sx * 0.85, 0.7, 3 + i * 4], wood, { collide: false });
  }
  b.box("end-deck", [8, 0.3, 6], [0, -0.15, 49], rock);
  b.room("hut", [0, 0, 52], 5, 4, 2.5, { floor: wood, wall: b.mat("#3a3228"), ceiling: wood }, ["s"]);
  b.box("cliff-l", [4, 30, 80], [-9, -14, 25], rock, { collide: false });
  b.box("cliff-r", [4, 30, 80], [9, -14, 25], rock, { collide: false });
  b.sign("start-board", ["吊り橋 渡り 40m", "一度に 一人まで"], [1.2, 0.5], [0, 1.2, 2.0], 0, { bg: "#d8cdb0", fg: "#2a2418", glow: 0.2 });
  b.sign("m30", ["あと 30m"], [0.7, 0.3], [0.7, 1.3, 12], -Math.PI / 2 + 0, { bg: "#e8e0c0", fg: "#222", glow: 0.35 });
  b.sign("m20", ["あと 20m"], [0.7, 0.3], [-0.7, 1.3, 24], Math.PI / 2, { bg: "#e8e0c0", fg: "#222", glow: 0.35 });
  const again = b.sign("m30b", ["あと 30m"], [0.7, 0.3], [0.7, 1.3, 36], -Math.PI / 2, { bg: "#e8e0c0", fg: "#222", glow: 0.45 });
  again.setEnabled(false);
  b.lamp("bridge", [0, 2.5, 4], "#aab8c8", 0.4, 9, false);
  b.lamp("bridge", [0, 2.5, 20], "#aab8c8", 0.35, 9, false);
  b.lamp("hut", [0, 2.2, 52], "#ffcc80", 0.6, 6, true).light.setEnabled(false);

  const kid = { skin: "#c8ccc6", cloth: "#d8c860", hair: "#060606", eyes: "#000000", height: 0.7 };
  for (const [n, z] of [["kid1", 14], ["kid2", 20], ["kid3", 27]] as Array<[string, number]>) {
    const f = b.figure(n, [0, 0, z], kid, false);
    f.rotation.y = 0; // 背を向けて立つ
  }
  const big = b.figure("tall", [0, 0, 50.5], { skin: "#b8bcb4", cloth: "#1a1a22", hair: "#050505", eyes: "#000000", height: 1.05, longHair: true }, false);
  big.rotation.y = 0;
  return { custom: { relabel: () => again.setEnabled(true) } };
};
