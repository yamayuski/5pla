import { TransformNode } from "@babylonjs/core/Meshes/transformNode";
import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 住宅街の小さな公園（x=-10〜10, z=-2〜26）。南端 z=0 にベンチ（スタート）、北端 z=24 に出口の門 park-gate。
 * z=10 にブランコ（swing-a x=-0.8 / swing-b x=0.8、支柱の高さ 2.2、座面は支点から 1.6 下）、(-6, 9) に滑り台 slide。
 * 防犯灯 group p1(z=4) / p2(z=14)。人影：kid（滑り台の下）と swing-fig（ブランコ b の座面）。
 * フック：swingGo / swingStop（ブランコ a の揺れ）、swingB（ブランコ b の揺れ）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const grass = b.mat("#1c2418");
  const sand = b.mat("#5a5240");
  const metal = b.mat("#4a5a6a", { specular: 0.5 });
  const paint = b.mat("#8a2a2a");
  const dark = b.mat("#060606");

  b.box("ground", [20, 0.2, 28], [0, -0.1, 12], grass);
  b.box("sand", [8, 0.04, 6], [0, 0.02, 10], sand, { collide: false });
  for (const [n, size, pos] of [
    ["edge-s", [21, 4, 0.2], [0, 2, -2]],
    ["edge-n", [21, 4, 0.2], [0, 2, 26]],
    ["edge-w", [0.2, 4, 28], [-10, 2, 12]],
    ["edge-e", [0.2, 4, 28], [10, 2, 12]],
  ] as const) {
    b.box(n, size, pos, dark).isVisible = false;
  }
  b.box("bench", [1.6, 0.45, 0.5], [0, 0.22, -0.5], b.mat("#5a3a22"), { collide: false });
  // ブランコの枠
  b.box("frame-l", [0.12, 2.3, 0.12], [-1.6, 1.15, 10], metal);
  b.box("frame-r", [0.12, 2.3, 0.12], [1.6, 1.15, 10], metal);
  b.box("frame-top", [3.4, 0.12, 0.12], [0, 2.3, 10], metal, { collide: false });
  const mkSwing = (name: string, x: number) => {
    const pivot = new TransformNode(name, b.scene);
    pivot.position.set(x, 2.2, 10);
    b.box(`${name}-chain-l`, [0.02, 1.6, 0.02], [-0.2, -0.8, 0], metal, { parent: pivot, collide: false });
    b.box(`${name}-chain-r`, [0.02, 1.6, 0.02], [0.2, -0.8, 0], metal, { parent: pivot, collide: false });
    b.box(`${name}-seat`, [0.5, 0.05, 0.3], [0, -1.6, 0], paint, { parent: pivot, collide: false });
    b.register(name, pivot);
    return pivot;
  };
  const a = mkSwing("swing-a", -0.8);
  const bsw = mkSwing("swing-b", 0.8);
  b.box("slide-ladder", [0.6, 1.6, 0.1], [-6, 0.8, 8.7], metal, { collide: false });
  b.box("slide-ramp", [0.6, 0.05, 2.4], [-6, 0.8, 7.2], paint, { collide: false, rotY: 0 }).rotation.x = 0.55;
  b.sign("park-rules", ["○○公園", "夕方 五時まで", "夜間 立入禁止"], [0.8, 0.5], [3, 1.4, 1], Math.PI, { bg: "#e8e0c0", fg: "#a01818", glow: 0.2 });
  b.box("rules-post", [0.1, 1.4, 0.1], [3, 0.7, 1.05], metal, { collide: false });
  b.box("gate-post-l", [0.2, 2, 0.2], [-1.6, 1, 24], metal);
  b.box("gate-post-r", [0.2, 2, 0.2], [1.6, 1, 24], metal);
  b.door("park-gate", [-1.5, 0, 24], 3, 1.6, 0, metal, { open: true, interactive: false });
  for (const [g, z, x] of [["p1", 4, -3], ["p2", 14, 3]] as const) {
    b.box(`pole-${g}`, [0.12, 3.2, 0.12], [x, 1.6, z], metal);
    b.lamp(g, [x, 3.1, z], "#f0f4ff", 0.9, 10, true);
  }
  const kid = b.figure("kid", [-6, 0, 6.2], { skin: "#b0b8b4", cloth: "#d8c8c0", hair: "#060606", eyes: "#000000", longHair: false, height: 0.65 }, false);
  kid.rotation.y = Math.PI;
  const fig = b.figure("swing-fig", [0.8, 0.62, 10], { skin: "#c0c4bc", cloth: "#2a2a30", hair: "#060606", eyes: "#000000", longHair: true, height: 0.85 }, false);
  fig.rotation.y = Math.PI;

  let swingA = 0;
  let swingB = 0;
  return {
    update: (g) => {
      a.rotation.x = swingA > 0 ? Math.sin(g.elapsed * 2.2) * 0.5 : 0;
      bsw.rotation.x = swingB > 0 ? Math.sin(g.elapsed * 1.8) * 0.35 : 0;
    },
    custom: {
      swingGo: (g) => {
        swingA = 1;
        g.audio?.play("creak", { x: -0.8, y: 2, z: 10 }, 0.8);
      },
      swingStop: (g) => {
        swingA = 0;
        g.audio?.play("thud", { x: -0.8, y: 1, z: 10 }, 0.6);
      },
      swingB: (g) => {
        swingB = 1;
        g.audio?.play("creak", { x: 0.8, y: 2, z: 10 }, 0.8);
      },
    },
  };
};
