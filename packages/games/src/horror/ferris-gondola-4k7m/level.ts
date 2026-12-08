import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 観覧車のゴンドラ内（x=-1.3〜1.3, z=-1.2〜1.2）。床と下半分の壁は木、上半分は薄いガラスで外の闇が見える。
 * 北壁際に長椅子 bench（z=0.9）、東壁にインターホン intercom と定員表示 capacity。
 * 外には他のゴンドラ g1〜g4（それぞれ中に人影 p1〜p4、最初は非表示）、西の窓の外に窓の人影 windowman。
 * 椅子に座る seatman は最後に現れる。灯り group cab（室内）。フック：sway（ゴンドラの揺れ）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const wood = b.mat("#5a3a2a");
  const glass = b.mat("#0a1020", { alpha: 0.18, specular: 0.9 });
  const cabGlow = b.mat("#d8d0a0", { emissive: "#706a40" });
  const frame = b.mat("#2a2a30");

  b.box("floor", [2.6, 0.1, 2.4], [0, -0.05, 0], wood);
  b.box("roof", [2.8, 0.1, 2.6], [0, 2.2, 0], frame, { collide: false });
  for (const [n, size, pos] of [
    ["n", [2.6, 0.9, 0.08], [0, 0.45, 1.24]],
    ["s", [2.6, 0.9, 0.08], [0, 0.45, -1.24]],
    ["e", [0.08, 0.9, 2.4], [1.34, 0.45, 0]],
    ["w", [0.08, 0.9, 2.4], [-1.34, 0.45, 0]],
  ] as const) {
    b.box(`lo-${n}`, size, pos, wood);
  }
  for (const [n, size, pos] of [
    ["n", [2.6, 1.3, 0.04], [0, 1.55, 1.24]],
    ["s", [2.6, 1.3, 0.04], [0, 1.55, -1.24]],
    ["e", [0.04, 1.3, 2.4], [1.34, 1.55, 0]],
    ["w", [0.04, 1.3, 2.4], [-1.34, 1.55, 0]],
  ] as const) {
    b.box(`glass-${n}`, size, pos, glass, { collide: false }).isPickable = false;
  }
  const bench = b.box("bench", [1.8, 0.45, 0.5], [0, 0.22, 0.95], b.mat("#6a2a2a"));
  b.register("bench", bench);
  const inter = b.box("intercom", [0.18, 0.28, 0.1], [1.25, 1.2, -0.3], b.mat("#c8c8c0"));
  b.register("intercom", inter);
  b.sign("capacity", ["定員 4名", "ご乗車は 一周 15分"], [0.5, 0.3], [1.28, 1.5, 0.3], -Math.PI / 2, { bg: "#f0ecd8", fg: "#301808", glow: 0.25 });
  b.lamp("cab", [0, 2.0, 0], "#ffd890", 0.55, 4.5, true);

  // 他のゴンドラ（遠くの輪の上）と、その中の人影
  const spots: Array<[string, number, number]> = [
    ["g1", -7, 8],
    ["g2", 7, 8],
    ["g3", -9, -4],
    ["g4", 9, -4],
  ];
  const style = { skin: "#b4b8b0", cloth: "#202028", hair: "#060606", eyes: "#000000", longHair: true, height: 0.9 };
  for (const [i, [name, x, z]] of spots.entries()) {
    b.box(name, [2.2, 0.1, 2.0], [x, -0.05, z], frame, { collide: false });
    b.box(`${name}-glow`, [2.2, 0.06, 0.08], [x, 1.5, z + 1], cabGlow, { collide: false });
    b.box(`${name}-roof`, [2.4, 0.1, 2.2], [x, 2.2, z], frame, { collide: false });
    const f = b.figure(`p${i + 1}`, [x, 0, z], style, false);
    f.rotation.y = Math.atan2(-x, -z);
  }
  const win = b.figure("windowman", [-2.0, 0, 0], { ...style, skin: "#c0c4bc", height: 1.0 }, false);
  win.rotation.y = Math.PI / 2;
  const seat = b.figure("seatman", [0, 0.2, 0.95], { skin: "#c4c8c0", cloth: "#20202c", hair: "#060606", eyes: "#000000", longHair: true, height: 0.8 }, false);
  seat.rotation.y = Math.PI;

  let sway = 0;
  return {
    update: (g, dt) => {
      if (sway > 0) {
        sway = Math.max(0, sway - dt);
        g.camera.position.x += Math.sin(g.elapsed * 3) * 0.0007 * sway;
      }
    },
    custom: {
      sway: (g) => {
        sway = 6;
        g.audio?.play("rumble", { x: 0, y: 2, z: 0 }, 0.8);
      },
    },
  };
};
