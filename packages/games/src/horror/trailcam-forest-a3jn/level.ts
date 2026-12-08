import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 獣害調査の山林の作業道（道 x=-3〜3, z=0〜50、両側は杉林）。南端 z=2 に林道ゲート forest-gate。
 * z=12・26・40 に自動撮影カメラの木柱 cam-1〜3（調べる）と、その液晶 screen-N（screen-N-b は確認後の写真）。
 * 人影 stalker は z=46 に立つ。灯りは持参のライトのみ（group trail は z=2 の作業灯）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const dirt = b.mat("#2a2418");
  const bark = b.mat("#2e2218");
  const leaf = b.mat("#101a10");
  const post = b.mat("#4a3a28");

  b.box("trail", [7, 0.2, 52], [0, -0.1, 25], dirt);
  b.box("forest-floor-l", [20, 0.2, 52], [-13.5, -0.1, 25], b.mat("#121a10"));
  b.box("forest-floor-r", [20, 0.2, 52], [13.5, -0.1, 25], b.mat("#121a10"));
  for (const [n, size, pos] of [
    ["edge-w", [0.3, 4, 52], [-3.6, 2, 25]],
    ["edge-e", [0.3, 4, 52], [3.6, 2, 25]],
    ["edge-s", [8, 4, 0.3], [0, 2, -1]],
    ["edge-n", [8, 4, 0.3], [0, 2, 51]],
  ] as const) {
    b.box(n, size, pos, leaf).isVisible = false;
  }
  for (let i = 0; i < 30; i++) {
    const sx = i % 2 ? 1 : -1;
    const x = sx * (4.2 + ((i * 7) % 5) * 0.9);
    b.cylinder(`tree-${i}`, 9, 0.7, [x, 4.5, 1 + i * 1.7], bark, { collide: false });
    b.box(`crown-${i}`, [3, 2.5, 3], [x, 9, 1 + i * 1.7], leaf, { collide: false });
  }
  b.box("gate-post-l", [0.2, 1.6, 0.2], [-2.0, 0.8, 2], post);
  b.box("gate-post-r", [0.2, 1.6, 0.2], [2.0, 0.8, 2], post);
  b.door("forest-gate", [-2, 0, 2], 4, 1.4, 0, post, { open: true, interactive: false });
  b.sign("warning", ["作業道", "日没後の入林を禁ず"], [0.8, 0.45], [-1.2, 1.2, 1.9], Math.PI, { bg: "#e8e0c0", fg: "#a01818", glow: 0.2 });
  b.lamp("trail", [0, 2.6, 3], "#ffe8c0", 0.7, 8, true);
  for (const [i, z] of [[1, 12], [2, 26], [3, 40]] as const) {
    const p = b.box(`cam-${i}`, [0.3, 0.25, 0.2], [1.6, 1.3, z], b.mat("#1c2a1c"));
    b.register(`cam-${i}`, p);
    b.box(`cam-pole-${i}`, [0.14, 1.5, 0.14], [1.7, 0.75, z + 0.05], post, { collide: false });
    b.sign(`screen-${i}`, [`CAM${i}  03:1${i}`, "鹿 一頭"], [0.45, 0.25], [1.45, 1.0, z - 0.05], Math.PI / 2, { bg: "#0a140a", fg: "#80ff90", glow: 0.7 });
    const sb = b.sign(`screen-${i}-b`, [`CAM${i}  03:1${i}`, ["人影  距離 約30m", "人影  距離 約12m", "人影  距離 約 3m"][i - 1] ?? ""], [0.45, 0.25], [1.44, 1.0, z - 0.05], Math.PI / 2, { bg: "#1a0a08", fg: "#ff5040", glow: 0.9 });
    sb.setEnabled(false);
  }
  const stalker = b.figure("stalker", [0, 0, 46], { skin: "#a8b4a8", cloth: "#2a3a2a", hair: "#060606", eyes: "#000000", longHair: true, height: 1.05 }, false);
  stalker.rotation.y = Math.PI;
  return {};
};
