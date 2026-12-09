import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 住宅街の交差点が続く一本道（x=-3〜3, z=0〜50）。交差点ごとに電柱 pole1〜pole4（interact）。
 * ナビの画面 navi0〜navi3（手元の看板、切り替え）。家の窓 w の灯り group window。人影 s1〜s3。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#2c2c30");
  const wall = b.mat("#8a8678");
  b.box("road", [6, 0.1, 54], [0, -0.05, 24], road);
  for (const sx of [-1, 1]) {
    b.box(`house-${sx}`, [4, 4, 54], [sx * 5, 2, 24], wall);
    b.box(`fence-${sx}`, [0.3, 1.2, 54], [sx * 3, 0.6, 24], b.mat("#4a4a48"));
  }
  b.box("end", [6, 4, 0.4], [0, 2, 52], wall);
  b.box("start", [6, 4, 0.4], [0, 2, -2], wall);
  const nv = (n: string, lines: string[], on: boolean) => { const s = b.sign(n, lines, [0.5, 0.3], [0.9, 1.1, 0.8], Math.PI, { bg: "#0a1018", fg: "#80d0ff", glow: 0.9 }); s.setEnabled(on); };
  nv("navi0", ["ナビ　徒歩 14分", "そのまま 直進"], true);
  nv("navi1", ["ナビ　徒歩 11分", "50m先　右です"], false);
  nv("navi2", ["ナビ　徒歩 7分", "ここを　左です"], false);
  nv("navi3", ["ナビ　徒歩 0分", "目的地 周辺です"], false);
  [8, 20, 32, 44].forEach((z, i) => {
    b.register(`pole${i + 1}`, b.cylinder(`pole${i + 1}`, 5, 0.3, [(i % 2 ? 1 : -1) * 2.7, 2.5, z], b.mat("#5a5a58")));
    b.sign(`pole-sign${i + 1}`, [["交差点", "三丁目", "三丁目", "あなたの家"][i] ?? "", "→"], [0.5, 0.3], [(i % 2 ? 1 : -1) * 2.5, 1.6, z], Math.PI, { bg: "#106030", fg: "#fff", glow: 0.5 });
    b.lamp("lane", [(i % 2 ? 1 : -1) * 2.0, 3.6, z], "#d8e0f0", 0.45, 9, true);
  });
  b.lamp("window", [-3.5, 2.6, 46], "#ffcc70", 0.9, 6, true).light.setEnabled(false);
  b.sign("last-door", ["表札", "（あなたの名前）"], [0.5, 0.3], [-2.95, 1.4, 46], Math.PI / 2, { bg: "#f4ecd0", fg: "#222", glow: 0.5 });
  const st = { skin: "#a4a8a4", cloth: "#2a2830", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  [[2.6, 16], [-2.5, 28], [2.4, 39]].forEach(([x, z], i) => {
    b.figure(`s${i + 1}`, [x ?? 0, 0, z ?? 0], st, false).rotation.y = (x ?? 0) > 0 ? -Math.PI / 2 : Math.PI / 2;
  });
  b.figure("door-fig", [-2.2, 0, 46.2], { ...st, cloth: "#d8d4c8", height: 1.1 }, false).rotation.y = Math.PI / 2 * -1;
  return {};
};
