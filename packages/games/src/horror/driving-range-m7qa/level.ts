import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 閉店間際のゴルフ練習場（打席 x=-2〜2, z=0〜3 の屋根付き。前方 z=3〜64 が芝の打球エリア、x=-14〜14）。
 * 打席の中央に打つ位置 tee（調べて打つ）、ボールかご。奥に距離標示 yard-100 / yard-200（z=25, 45）と、最奥 z=62 のネット。
 * 照明塔 group flood（z=30, 48, 60）と打席灯 group bay。人影 shade は z=46（最初は非表示）。
 * フック：swing（打つ音と風切り音）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const turf = b.mat("#14281a");
  const mat = b.mat("#1a4a22", { specular: 0.1 });
  const concrete = b.mat("#4a4c4e");
  const net = b.mat("#101010", { alpha: 0.5 });
  const post = b.mat("#3a3c40");

  b.box("turf", [28, 0.2, 62], [0, -0.1, 33], turf);
  b.box("bay-floor", [4.4, 0.12, 3.4], [0, 0.0, 1.5], concrete, { collide: false });
  b.box("tee-mat", [1.2, 0.04, 1.0], [0, 0.07, 2.2], mat, { collide: false });
  b.box("bay-roof", [5, 0.15, 4], [0, 2.6, 1.5], post, { collide: false });
  for (const sx of [-1, 1]) {
    b.box(`bay-wall-${sx}`, [0.1, 2.6, 3.4], [sx * 2.2, 1.3, 1.5], post);
  }
  b.box("bay-back", [4.4, 2.6, 0.1], [0, 1.3, -0.2], post);
  for (const [n, size, pos] of [
    ["edge-w", [0.2, 4, 64], [-14, 2, 33]],
    ["edge-e", [0.2, 4, 64], [14, 2, 33]],
    ["edge-n", [28, 6, 0.2], [0, 3, 65]],
  ] as const) {
    b.box(n, size, pos, post).isVisible = false;
  }
  b.box("net", [28, 8, 0.05], [0, 4, 63], net, { collide: false });
  for (const sx of [-14, -7, 0, 7, 14]) {
    b.box(`net-post-${sx}`, [0.2, 9, 0.2], [sx, 4.5, 63], post, { collide: false });
  }
  const tee = b.box("tee", [0.5, 0.08, 0.5], [0, 0.12, 2.6], b.mat("#e8e8e0"), { collide: false });
  b.register("tee", tee);
  b.box("ball", [0.08, 0.08, 0.08], [0, 0.17, 2.6], b.mat("#ffffff", { emissive: "#808080" }), { collide: false });
  b.box("club", [0.04, 1.0, 0.12], [-0.7, 0.5, 2.1], b.mat("#8a8e90", { specular: 0.6 }), { collide: false });
  b.sign("yard-100", ["100"], [0.8, 0.6], [-6, 0.8, 25], Math.PI, { bg: "#e8e8e0", fg: "#103060", glow: 0.2 });
  b.sign("yard-200", ["200"], [0.8, 0.6], [6, 0.8, 45], Math.PI, { bg: "#e8e8e0", fg: "#a01818", glow: 0.2 });
  b.sign("bay-notice", ["本日の営業は 23:00 まで", "最後の一球まで ご利用ください"], [1.2, 0.5], [0, 1.9, 0.0], 0, { bg: "#f0ecd8", fg: "#301808", glow: 0.25 });
  b.lamp("bay", [0, 2.4, 1.5], "#fff0d0", 0.6, 6, true);
  for (const z of [30, 48, 60]) {
    b.box(`flood-pole-${z}`, [0.2, 9, 0.2], [-8, 4.5, z], post, { collide: false });
    b.lamp("flood", [-7.5, 8.5, z], "#f4f8ff", 1.1, 22, true);
  }
  const shade = b.figure("shade", [0, 0, 46], { skin: "#a8b0b0", cloth: "#202428", hair: "#060606", eyes: "#000000", longHair: false, height: 1.0 }, false);
  shade.rotation.y = Math.PI;
  return {
    custom: {
      swing: (g) => {
        g.audio?.play("rattle", { x: 0, y: 1.2, z: 2.4 }, 0.5);
        g.audio?.play("thud", { x: 0, y: 0.3, z: 2.6 }, 0.7);
      },
      ballBack: (g) => {
        g.audio?.play("thud", { x: 0, y: 1.5, z: 0.6 }, 1);
        g.audio?.play("stinger", { x: 0, y: 1.5, z: 0.6 }, 0.5);
      },
    },
  };
};
