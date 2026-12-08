import type { Mesh } from "@babylonjs/core/Meshes/mesh";
import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 閉館後のプラネタリウムのドーム（半径約6m の円形の部屋を、一辺 12m の箱＋ドームの星で近似）。
 * 中央に投影機 projector（調べて投影を始める）、周囲に客席 seat-0〜9（円周上）。星は星座の三群 star-a-*（散らばった星）、
 * star-b-*（北斗七星に似た並び）、star-c-*（人の顔の形：目二つと口）で、いずれも天井付近の発光する小箱。最初は非表示。
 * 客席の人影 aud1〜4（最初は非表示）、投影機の前に立つ operator（最後に現れる）。出口の戸 dome-door（z=-6 の壁）。灯り group dome。
 * フック：starsA / starsB / starsC（星座を表示）、starsBlink（顔の星が点滅）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#1a1a20");
  const wall = b.mat("#101018");
  const seatMat = b.mat("#3a2a4a");
  const star = b.mat("#fff8d0", { emissive: "#fff0a0" });
  const red = b.mat("#ff6060", { emissive: "#ff4040" });

  b.room("dome", [0, 0, 0], 12, 12, 5, { floor, wall, ceiling: wall }, ["s"]);
  b.wallWithGap("south", "x", [0, 0, -6], 12, 5, [0, 1.2, 2.2], wall);
  b.door("dome-door", [-0.6, 0, -6], 1.2, 2.2, 0, b.mat("#2a2a34"), { open: true, interactive: false });
  const proj = b.box("projector", [0.8, 1.0, 0.8], [0, 0.5, 0], b.mat("#8a8a90", { specular: 0.5 }));
  b.register("projector", proj);
  b.box("projector-head", [0.5, 0.5, 0.5], [0, 1.2, 0], b.mat("#c8c8d0", { specular: 0.6 }), { collide: false });
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    b.box(`seat-${i}`, [0.7, 0.45, 0.7], [Math.cos(a) * 3.8, 0.22, Math.sin(a) * 3.8], seatMat, { collide: false });
  }
  b.sign("poster", ["本日の投影", "「夏の大三角と 見えない星」"], [1.2, 0.6], [-3, 1.6, -5.88], Math.PI, { bg: "#101830", fg: "#ffe8a0", glow: 0.4 });
  b.sign("rules", ["投影中の ご案内", "星座に 名前をつけないでください"], [1.0, 0.5], [3, 1.6, -5.88], Math.PI, { bg: "#f0ecd8", fg: "#301808", glow: 0.3 });
  b.lamp("dome", [0, 4.5, 0], "#ffe8c0", 0.6, 10, true);

  const mk = (prefix: string, pts: Array<[number, number]>, mat: typeof star) => {
    const list: Mesh[] = [];
    pts.forEach(([az, el], i) => {
      const r = 5.5;
      const x = r * Math.cos(el) * Math.cos(az);
      const z = r * Math.cos(el) * Math.sin(az);
      const y = 2.2 + r * Math.sin(el) * 0.6 + 0.8;
      const m = b.box(`${prefix}-${i}`, [0.1, 0.1, 0.1], [x, Math.min(y, 4.7), z], mat, { collide: false });
      m.isPickable = false;
      m.setEnabled(false);
      list.push(m);
    });
    return list;
  };
  const scat: Array<[number, number]> = Array.from({ length: 24 }, (_, i) => [i * 2.4, 0.4 + ((i * 37) % 10) / 10]);
  const dipper: Array<[number, number]> = [[0.2, 1.0], [0.4, 1.05], [0.6, 1.0], [0.8, 1.08], [0.9, 1.2], [1.1, 1.3], [1.25, 1.18]];
  const face: Array<[number, number]> = [[4.5, 1.1], [4.9, 1.1], [4.55, 0.8], [4.65, 0.78], [4.75, 0.78], [4.85, 0.8]];
  const A = mk("star-a", scat, star);
  const B = mk("star-b", dipper, star);
  const C = mk("star-c", face, red);
  const aud: Array<[string, number]> = [["aud1", 1], ["aud2", 3], ["aud3", 6], ["aud4", 8]];
  for (const [n, i] of aud) {
    const a = (i / 10) * Math.PI * 2;
    const f = b.figure(n, [Math.cos(a) * 3.8, 0.2, Math.sin(a) * 3.8], { skin: "#a8aca8", cloth: "#202028", hair: "#060606", eyes: "#000000", longHair: i % 2 === 0, height: 0.82 }, false);
    f.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a));
  }
  const op = b.figure("operator", [0, 0, 1.2], { skin: "#c4c8c0", cloth: "#d8d8e0", hair: "#e8e8e8", eyes: "#000000", longHair: true, height: 1.05 }, false);
  op.rotation.y = Math.PI;

  let blink = 0;
  return {
    update: (g, dt) => {
      if (blink > 0) {
        blink = Math.max(0, blink - dt);
        const on = Math.floor(g.elapsed * 4) % 2 === 0;
        C.forEach((m, i) => m.setEnabled(i < 2 ? on : true));
      }
    },
    custom: {
      starsA: () => A.forEach((m) => m.setEnabled(true)),
      starsB: () => B.forEach((m) => m.setEnabled(true)),
      starsC: () => C.forEach((m) => m.setEnabled(true)),
      starsBlink: () => {
        blink = 6;
      },
    },
  };
};
