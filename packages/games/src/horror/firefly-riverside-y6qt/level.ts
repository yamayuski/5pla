import type { Mesh } from "@babylonjs/core/Meshes/mesh";
import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夏の夜の川沿いの土手道（道 x=-3〜3, z=0〜44、東の x=3〜12 が川）。道なりに蛍 fly-0〜13（update で漂う）と、先導する光 lead-orb（光源付き、
 * フック lead1〜lead4 で次の地点へ）。南端 z=1 に橋の入口 bridge-gate（slam で戻れなくなる）、
 * 突き当たり z=42 に古井戸 well と、後半に立つ woman。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const grass = b.mat("#141c12");
  const path = b.mat("#3a3830");
  const water = b.mat("#04080e", { alpha: 0.85, specular: 0.9 });
  const reed = b.mat("#2a3a22");
  const stone = b.mat("#5a5a58");
  const fly = b.mat("#d8ff80", { emissive: "#a0e040" });
  const orbMat = b.mat("#fff0a0", { emissive: "#e0c060" });

  b.box("grass", [24, 0.2, 46], [3, -0.1, 22], grass);
  b.box("path", [5, 0.02, 46], [0, 0.01, 22], path, { collide: false });
  b.box("river", [9, 0.1, 46], [8, -0.2, 22], water, { collide: false }).isPickable = false;
  for (const [n, size, pos] of [
    ["edge-s", [26, 4, 0.2], [0, 2, -1]],
    ["edge-n", [26, 4, 0.2], [0, 2, 45]],
    ["edge-w", [0.2, 4, 46], [-4, 2, 22]],
    ["edge-e", [0.2, 4, 46], [4.2, 2, 22]],
  ] as const) {
    b.box(n, size, pos, grass).isVisible = false;
  }
  for (let i = 0; i < 22; i++) {
    b.box(`reed-${i}`, [0.1, 1.4 + (i % 3) * 0.3, 0.1], [3.4 + (i % 2) * 0.4, 0.7, 2 + i * 2], reed, { collide: false });
    b.box(`bush-${i}`, [1.2, 1.0 + (i % 4) * 0.3, 1.2], [-3.4 - (i % 3) * 0.3, 0.6, 1 + i * 2], reed, { collide: false });
  }
  b.box("bridge-post-l", [0.2, 2, 0.2], [-1.5, 1, 1], b.mat("#4a3a2a"));
  b.box("bridge-post-r", [0.2, 2, 0.2], [1.5, 1, 1], b.mat("#4a3a2a"));
  b.door("bridge-gate", [-1.5, 0, 1], 3, 1.6, 0, b.mat("#4a3a2a"), { open: true, interactive: false });
  b.sign("notice", ["蛍の小道", "光を 追いかけないでください"], [0.8, 0.45], [-2.4, 1.1, 3], Math.PI, { bg: "#e8e0c0", fg: "#a01818", glow: 0.25 });
  b.box("notice-post", [0.1, 1.1, 0.1], [-2.4, 0.55, 3.05], b.mat("#3a2a1a"), { collide: false });
  // 井戸
  const well = b.cylinder("well", 0.8, 1.6, [0, 0.4, 42], stone, { collide: true });
  b.register("well", well);
  b.box("well-dark", [1.2, 0.02, 1.2], [0, 0.81, 42], b.mat("#000000"), { collide: false });

  const flies: Array<{ m: Mesh; bx: number; by: number; bz: number; p: number }> = [];
  for (let i = 0; i < 14; i++) {
    const m = b.box(`fly-${i}`, [0.04, 0.04, 0.04], [0, 1, 0], fly, { collide: false });
    m.isPickable = false;
    flies.push({ m, bx: (i % 2 ? 1.6 : -1.4) + (i % 3) * 0.4, by: 0.8 + (i % 4) * 0.35, bz: 4 + i * 3, p: i * 1.7 });
  }
  const orb = b.box("lead-orb", [0.14, 0.14, 0.14], [0.5, 1.2, 8], orbMat, { collide: false });
  orb.isPickable = false;
  const lamp = b.lamp("lead", [0.5, 1.2, 8], "#ffe890", 0.9, 9, false);
  const woman = b.figure("woman", [0, 0, 42.9], { skin: "#d8dcd4", cloth: "#e8e8e4", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  woman.rotation.y = Math.PI;

  let tz = 8;
  let tx = 0.5;
  let cz = 8;
  let cx = 0.5;
  return {
    update: (g, dt) => {
      flies.forEach((f, i) => {
        f.m.position.x = f.bx + Math.sin(g.elapsed * 0.7 + f.p) * 0.5;
        f.m.position.y = f.by + Math.sin(g.elapsed * 1.1 + f.p) * 0.2;
        f.m.position.z = f.bz + Math.cos(g.elapsed * 0.5 + f.p) * 0.8;
        f.m.setEnabled(Math.sin(g.elapsed * 1.5 + i) > -0.6);
      });
      cz += (tz - cz) * Math.min(1, dt * 0.7);
      cx += (tx - cx) * Math.min(1, dt * 0.7);
      orb.position.set(cx + Math.sin(g.elapsed * 2) * 0.1, 1.2 + Math.sin(g.elapsed * 3) * 0.08, cz);
      lamp.light.position.copyFrom(orb.position);
    },
    custom: {
      lead1: () => {
        tz = 18;
        tx = -0.5;
      },
      lead2: () => {
        tz = 28;
        tx = 0.8;
      },
      lead3: () => {
        tz = 37;
        tx = -0.3;
      },
      lead4: () => {
        tz = 41.5;
        tx = 0;
      },
    },
  };
};
