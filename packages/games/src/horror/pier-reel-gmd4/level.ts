import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜の釣り桟橋。桟橋は x=-1.5〜1.5, z=0〜26 の一本道。手前（z=0〜4）に管理小屋、z=3 に柵戸 gate、
 * z=11 に置き竿 rod とバケツ bucket、街灯は near(z=6)・mid(z=13)・far(z=21)。突端 z=26 に浮標 buoy。
 * 水面は y=-0.8 の板。人影 drowned は突端側に出る。フック：lineTug（竿がしなる）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const plank = b.mat("#3b2f26");
  const post = b.mat("#2a221c");
  const water = b.mat("#04080e", { alpha: 0.9, specular: 0.9 });
  const metal = b.mat("#6a6e72", { specular: 0.5 });
  const hut = b.mat("#58503e");

  b.box("deck", [3, 0.2, 26], [0, -0.1, 13], plank);
  b.box("sea", [60, 0.1, 70], [0, -0.8, 20], water, { collide: false }).isPickable = false;
  for (const sx of [-1.5, 1.5]) {
    b.box(`rail-${sx}`, [0.08, 0.08, 26], [sx, 1.0, 13], post, { collide: false });
    b.box(`rail-wall-${sx}`, [0.1, 1.2, 26], [sx, 0.6, 13], post).isVisible = false;
    for (let z = 1; z <= 25; z += 4) {
      b.box(`pile-${sx}-${z}`, [0.14, 1.1, 0.14], [sx, 0.55, z], post, { collide: false });
    }
  }
  b.box("end-wall", [3, 2, 0.1], [0, 1, 26.3], post).isVisible = false;
  b.box("deck-end", [3, 0.12, 0.1], [0, 0.1, 26], post, { collide: false });
  // 管理小屋と戸
  b.box("hut-back", [3, 2.6, 0.2], [0, 1.3, -0.4], hut);
  b.box("hut-roof", [3.4, 0.2, 2.4], [0, 2.7, 0.8], hut, { collide: false });
  b.door("gate", [-1.5, 0, 3], 3.0, 1.2, 0, post, { open: true, interactive: false });
  b.sign("rules", ["釣り人へ", "夜間は 一人で釣らないこと", "水面に 手を出さないこと"], [1.4, 0.7], [0, 1.6, -0.28], 0, {
    bg: "#d8d4c0",
    fg: "#222",
    glow: 0.2,
  });
  // 竿とバケツ
  const rod = b.box("rod", [0.05, 0.05, 1.8], [0.9, 0.95, 11], b.mat("#222"), { collide: false });
  b.register("rod", rod);
  b.box("rod-stand", [0.08, 0.7, 0.08], [0.9, 0.35, 11.7], post, { collide: false });
  b.box("bucket", [0.35, 0.3, 0.35], [-0.7, 0.15, 11], metal);
  b.sign("bucket-tag", ["釣果  三匹"], [0.5, 0.2], [-0.7, 0.45, 10.8], 0, { bg: "#101418", fg: "#a0e0ff", glow: 0.6 });
  const tagB = b.sign("bucket-tag-b", ["釣果  四人"], [0.5, 0.2], [-0.7, 0.45, 10.79], 0, { bg: "#180808", fg: "#ff5050", glow: 0.8 });
  tagB.setEnabled(false);
  // 街灯
  for (const [g, z] of [["near", 6], ["mid", 13], ["far", 21]] as const) {
    b.box(`pole-${g}`, [0.1, 3, 0.1], [-1.35, 1.5, z], post);
    b.lamp(g, [-1.1, 3.0, z], "#ffe9b0", 0.9, 10, true);
  }
  b.box("buoy", [0.5, 0.9, 0.5], [0, 0.45, 25.5], b.mat("#b82020", { emissive: "#300808" }));
  const drowned = b.figure(
    "drowned",
    [0, 0, 24],
    { skin: "#8aa098", cloth: "#1a2026", hair: "#0a1010", eyes: "#000000", longHair: true, height: 1.0 },
    false,
  );
  drowned.rotation.y = Math.PI;
  const ghost = b.figure("ghost", [0, 0, 22], { skin: "#9ab0a8", cloth: "#202830", hair: "#080c0c", height: 0.95, longHair: true }, false);
  ghost.rotation.y = Math.PI;

  let tug = 0;
  return {
    update: (g, dt) => {
      if (tug > 0) {
        tug = Math.max(0, tug - dt);
        rod.rotation.x = Math.sin(g.elapsed * 18) * 0.12 * tug;
      } else {
        rod.rotation.x = 0;
      }
      void tagB;
    },
    custom: {
      lineTug: (g) => {
        tug = 2.5;
        tagB.setEnabled(true);
        g.audio?.play("rattle", { x: 0.9, y: 0.9, z: 11 }, 0.7);
      },
    },
  };
};
