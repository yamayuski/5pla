import type { Mesh } from "@babylonjs/core/Meshes/mesh";
import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 深夜のタクシーの車内（x=-0.9〜0.9, z=-1.4〜1.4、進行方向は +z）。後部座席（z=-0.9 付近）にプレイヤー、
 * 運転席（x=-0.4, z=0.7）に driver（座った人影）、助手席寄りの隣席 sidepax は後半に現れる。
 * 窓の外を流れる街灯 lamp-post-* は update で後方（-z）へ流れる（custom: slow / stopRoad で減速・停止）。
 * 料金メーター meter-a/b/c、ミラー mirror（運転手の目が映る）、灯り group cab。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a2a2c");
  const seat = b.mat("#4a3a30");
  const glass = b.mat("#06080e", { alpha: 0.2, specular: 0.9 });
  const body = b.mat("#202226");
  const lampGlow = b.mat("#ffd890", { emissive: "#c09040" });

  b.box("car-floor", [1.8, 0.1, 2.8], [0, -0.05, 0], floor);
  b.box("car-roof", [1.9, 0.1, 2.9], [0, 2.0, 0], body, { collide: false });
  for (const [n, size, pos] of [
    ["l", [0.08, 0.8, 2.8], [-0.94, 0.4, 0]],
    ["r", [0.08, 0.8, 2.8], [0.94, 0.4, 0]],
    ["f", [1.8, 1.8, 0.1], [0, 0.9, 1.45]],
    ["b", [1.8, 1.8, 0.1], [0, 0.9, -1.45]],
  ] as const) {
    b.box(`wall-${n}`, size, pos, body);
  }
  for (const sx of [-1, 1]) {
    b.box(`glass-${sx}`, [0.04, 1.1, 2.6], [sx * 0.94, 1.45, 0], glass, { collide: false }).isPickable = false;
  }
  b.box("windshield", [1.7, 0.9, 0.04], [0, 1.45, 1.43], glass, { collide: false }).isPickable = false;
  b.box("back-seat", [1.5, 0.45, 0.55], [0, 0.22, -0.95], seat);
  b.box("back-rest", [1.5, 0.7, 0.12], [0, 0.8, -1.25], seat, { collide: false });
  b.box("seat-driver", [0.55, 0.45, 0.5], [-0.4, 0.22, 0.5], seat, { collide: false });
  b.box("seat-pass", [0.55, 0.45, 0.5], [0.4, 0.22, 0.5], seat, { collide: false });
  b.box("divider", [1.7, 0.9, 0.04], [0, 0.45, 0.2], b.mat("#08080a"), { collide: true }).isVisible = false;
  b.sign("meter-a", ["料金  ¥ 730", "実車  走行中"], [0.5, 0.3], [0.0, 1.3, 1.3], Math.PI, { bg: "#080808", fg: "#ff6030", glow: 0.9 });
  const mb = b.sign("meter-b", ["料金  ¥ 7,300", "実車  走行中"], [0.5, 0.3], [0.0, 1.3, 1.29], Math.PI, { bg: "#080808", fg: "#ff6030", glow: 0.9 });
  const mc = b.sign("meter-c", ["料金  ¥ 73,000", "乗車 一名様 追加"], [0.5, 0.3], [0.0, 1.3, 1.28], Math.PI, { bg: "#200808", fg: "#ff2020", glow: 1.0 });
  mb.setEnabled(false);
  mc.setEnabled(false);
  b.sign("mirror", ["　"], [0.4, 0.14], [0.0, 1.75, 1.3], Math.PI, { bg: "#586468", fg: "#fff", glow: 0.35 });
  b.sign("rules", ["お客様へ", "運転手の顔を 見つめないでください"], [0.5, 0.3], [-0.88, 1.2, -0.7], -Math.PI / 2, { bg: "#f0ecd8", fg: "#301808", glow: 0.2 });
  b.lamp("cab", [0, 1.9, -0.3], "#ffd8a0", 0.35, 3.5, true);

  const posts: Mesh[] = [];
  for (let i = 0; i < 10; i++) {
    const sx = i % 2 ? 4 : -4;
    const p = b.box(`lamp-post-${i}`, [0.2, 3.2, 0.2], [sx, 1.6, -12 + i * 4], body, { collide: false });
    p.isPickable = false;
    b.box(`lamp-head-${i}`, [0.6, 0.15, 0.4], [sx * 0.9, 3.1, -12 + i * 4], lampGlow, { collide: false }).isPickable = false;
    posts.push(p);
  }
  const heads = posts.map((_, i) => b.scene.getMeshByName(`lamp-head-${i}`)!);
  const drv = b.figure("driver", [-0.4, 0.2, 0.55], { skin: "#bcc0b8", cloth: "#1c2a44", hair: "#060606", eyes: "#000000", longHair: false, height: 0.85 }, true);
  drv.rotation.y = 0;
  const side = b.figure("sidepax", [0.4, 0.2, -0.95], { skin: "#a8b0ac", cloth: "#d8d0c8", hair: "#060606", eyes: "#000000", longHair: true, height: 0.82 }, false);
  side.rotation.y = 0;
  let speed = 14;
  let spin = 0;
  return {
    update: (_g, dt) => {
      spin += speed * dt;
      posts.forEach((p, i) => {
        const z = -12 + ((((i * 4 - spin) % 40) + 40) % 40);
        p.position.z = z;
        const h = heads[i];
        if (h) h.position.z = z;
      });
    },
    custom: {
      fast: () => {
        speed = 30;
      },
      stopRoad: (g) => {
        speed = 0;
        g.audio?.play("thud", { x: 0, y: 0.5, z: 1 }, 0.7);
      },
    },
  };
};
