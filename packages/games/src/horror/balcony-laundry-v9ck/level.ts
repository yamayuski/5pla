import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 九階のマンションのベランダ（x=-3〜3, z=0〜1.8）と、掃き出し窓 slider（x=-2〜-1、z=0）の奥の居間（x=-3.5〜0.5, z=-4〜0）。
 * 物干しロープに白いシーツ sheet-1〜3（x=-1.2, 0.2, 1.4、薄いので奥の人影が透ける）。
 * 人影 sil-1〜3（シーツの向こう）と intruder（ベランダの東端）。灯り group room / balcony。フック：wind（シーツが大きく揺れる）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const concrete = b.mat("#6a6c6c");
  const wall = b.mat("#b8b4a4");
  const sheetMat = b.mat("#e8e8e4", { alpha: 0.5 });
  const rail = b.mat("#4a4e50");
  const wood = b.mat("#6a5038");

  b.box("balcony-floor", [6, 0.2, 1.8], [0, -0.1, 0.9], concrete);
  b.box("rail-wall", [6, 1.1, 0.1], [0, 0.55, 1.85], rail);
  b.box("rail-top", [6, 0.06, 0.12], [0, 1.1, 1.85], rail, { collide: false });
  b.box("side-w", [0.1, 2.4, 1.8], [-3.05, 1.2, 0.9], concrete);
  b.box("side-e", [0.1, 2.4, 1.8], [3.05, 1.2, 0.9], concrete);
  b.box("ceil", [6, 0.2, 1.8], [0, 2.5, 0.9], concrete, { collide: false });
  // 外の闇に浮かぶ隣の棟の窓あかり
  for (let i = 0; i < 6; i++) {
    b.box(`far-win-${i}`, [0.8, 0.6, 0.05], [-9 + i * 3.5, 1.5 + (i % 3) * 3, 14], b.mat("#d8c070", { emissive: "#706030" }), { collide: false });
  }
  b.wallWithGap("facade", "x", [0, 0, 0], 6, 2.4, [-1.5, 1.0, 2.0], wall);
  b.door("slider", [-2.0, 0, 0], 1.0, 2.0, 0, wood, { open: true, interactive: false });
  b.room("living", [-1.5, 0, -2], 4, 4, 2.4, { floor: wood, wall, ceiling: wall }, ["n"]);
  b.box("tv-room", [1.2, 0.5, 0.4], [-2.4, 0.25, -3.7], rail, { collide: false });
  b.box("pole-w", [0.06, 2.0, 0.06], [-2.8, 1.0, 0.9], rail, { collide: false });
  b.box("pole-e", [0.06, 2.0, 0.06], [2.8, 1.0, 0.9], rail, { collide: false });
  b.box("line", [5.6, 0.03, 0.03], [0, 1.95, 0.9], rail, { collide: false });
  for (const [i, x] of [[1, -1.2], [2, 0.2], [3, 1.4]] as const) {
    const s = b.box(`sheet-${i}`, [0.95, 1.3, 0.03], [x, 1.3, 0.9], sheetMat, { collide: false });
    b.register(`sheet-${i}`, s);
  }
  b.sign("note", ["洗濯物は 日没までに", "取り込むこと"], [0.5, 0.3], [-2.4, 1.4, 0.06], 0, { bg: "#f0ecd8", fg: "#301808", glow: 0.2 });
  b.lamp("room", [-1.5, 2.2, -2], "#ffe0b0", 0.6, 6, true);
  b.lamp("balcony", [0, 2.3, 0.9], "#fff0d0", 0.5, 5, true);

  const st = { skin: "#b8bcb8", cloth: "#202028", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 };
  for (const [n, x] of [["sil-1", -1.2], ["sil-2", 0.2], ["sil-3", 1.4]] as const) {
    const f = b.figure(n, [x, 0, 1.4], st, false);
    f.rotation.y = Math.PI;
  }
  const intruder = b.figure("intruder", [2.5, 0, 0.9], { ...st, cloth: "#d8d4cc" }, false);
  intruder.rotation.y = Math.PI / 2;

  let wind = 0;
  const sheets = [1, 2, 3].map((i) => b.scene.getMeshByName(`sheet-${i}`)!);
  return {
    update: (g, dt) => {
      const amp = wind > 0 ? 0.25 : 0.03;
      wind = Math.max(0, wind - dt);
      sheets.forEach((s, i) => {
        s.rotation.y = Math.sin(g.elapsed * (wind > 0 ? 7 : 1.5) + i) * amp;
      });
    },
    custom: {
      wind: (g) => {
        wind = 6;
        g.audio?.play("rumble", { x: 0, y: 1.5, z: 1 }, 0.8);
      },
    },
  };
};
