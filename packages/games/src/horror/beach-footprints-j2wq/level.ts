import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 冬の夜の砂浜（x=-12〜12, z=-3〜38）。南（z 小）が防砂林の砂丘、北（z=38）が海。焚き火 fire（z=8、灯り group fire は update で揺らぐ）。
 * 海から焚き火へ向かう足跡 fp-1〜12（z=34 から 0.5 ずつ砂浜の奥へ、左右交互）。
 * 人影：walker（波打ち際）、behind（砂丘側、最後に背後へ）。フック：fireDie（火が消える）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const sand = b.mat("#7a7058");
  const sea = b.mat("#06101c", { alpha: 0.9, specular: 0.9 });
  const wet = b.mat("#3a3830");
  const wood = b.mat("#4a3020");
  const dark = b.mat("#1a1a18");

  b.box("beach", [24, 0.2, 41], [0, -0.1, 17.5], sand);
  b.box("wet-sand", [24, 0.02, 4], [0, 0.01, 34], wet, { collide: false });
  b.box("sea", [80, 0.1, 60], [0, -0.3, 70], sea, { collide: false }).isPickable = false;
  for (const [n, size, pos] of [
    ["edge-s", [26, 4, 0.2], [0, 2, -3]],
    ["edge-n", [26, 4, 0.2], [0, 2, 38.5]],
    ["edge-w", [0.2, 4, 42], [-12, 2, 17.5]],
    ["edge-e", [0.2, 4, 42], [12, 2, 17.5]],
  ] as const) {
    b.box(n, size, pos, dark).isVisible = false;
  }
  for (let i = 0; i < 7; i++) {
    b.box(`dune-${i}`, [4, 1.5 + (i % 3) * 0.6, 2], [-10 + i * 3.4, 0.6, -2], sand, { collide: false });
  }
  b.box("driftwood-a", [2.0, 0.3, 0.3], [-1.5, 0.15, 9], wood);
  b.box("driftwood-b", [0.3, 0.3, 2.0], [2.4, 0.15, 7], wood);
  b.box("embers", [0.8, 0.2, 0.8], [0, 0.1, 8], b.mat("#ff6a20", { emissive: "#a03810" }), { collide: false });
  const fireL = b.lamp("fire", [0, 0.8, 8], "#ff8a30", 1.2, 12, false);
  b.sign("note", ["立入注意", "夜間 波打ち際へ 近づかない"], [0.8, 0.45], [3.5, 0.8, 2.0], Math.PI, { bg: "#e8e0c0", fg: "#a01818", glow: 0.2 });
  b.box("note-post", [0.1, 0.8, 0.1], [3.5, 0.4, 2.05], wood, { collide: false });
  for (let i = 0; i < 12; i++) {
    const z = 33.5 - i * 2.1;
    const x = (i % 2 === 0 ? -0.18 : 0.18) + Math.sin(i) * 0.3;
    const p = b.box(`fp-${i + 1}`, [0.2, 0.03, 0.42], [x, 0.02, z], dark, { collide: false });
    p.setEnabled(false);
    p.isPickable = false;
    b.register(`fp-${i + 1}`, p);
  }
  const walker = b.figure("walker", [0, 0, 36], { skin: "#8a9a9a", cloth: "#14202a", hair: "#080c10", eyes: "#000000", longHair: true, height: 1.0 }, false);
  walker.rotation.y = Math.PI;
  const behind = b.figure("behind", [0, 0, -0.8], { skin: "#a8b4b4", cloth: "#14202a", hair: "#080c10", eyes: "#000000", longHair: true, height: 1.0 }, false);
  behind.rotation.y = 0;

  let alive = true;
  return {
    update: (g) => {
      fireL.light.intensity = alive ? 1.1 + Math.sin(g.elapsed * 17) * 0.15 + Math.sin(g.elapsed * 7.3) * 0.1 : 0;
    },
    custom: {
      fireDie: (g) => {
        alive = false;
        g.audio?.play("whisper", { x: 0, y: 0.3, z: 8 }, 0.6);
      },
    },
  };
};
