import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 無人のオフィスフロア（x=-6〜6, z=0〜18）。エレベーターは南の壁（z=0）。
 * foot-1〜foot-4（床の足跡・foot-2〜4は最初は非表示）、check（清掃チェック表）、人影 cleaner（もう一人の清掃員）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8088");
  const wall = b.mat("#d8dad8");
  const ceil = b.mat("#eceeee");
  const desk = b.mat("#a89a82");
  const dark = b.mat("#2c3036");
  const stain = b.mat("#2a2018", { alpha: 0.85 });

  b.room("office", [0, 0, 9], 12, 18, 2.8, { floor, wall, ceiling: ceil }, []);
  b.door("elevator", [-0.6, 0, 0.1], 1.2, 2.1, 0, b.mat("#9aa0a8"), { locked: false, interactive: false });
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 2; c++) {
      const x = c === 0 ? -3.2 : 3.2;
      const z = 5 + r * 4.2;
      b.box("desk-" + r + "-" + c, [2.4, 0.75, 1.0], [x, 0.38, z], desk);
      b.box("pc-" + r + "-" + c, [0.5, 0.4, 0.05], [x, 0.95, z + 0.2], dark, { collide: false });
    }
  }
  b.box("cart", [0.8, 1.0, 0.5], [-5.2, 0.5, 1.2], b.mat("#c8b030"));
  const spots: Array<[number, number]> = [[-1.2, 4], [1.0, 8], [-0.8, 12], [0.6, 15.5]];
  spots.forEach(([x, z], i) => {
    const m = b.box("foot-" + (i + 1), [0.35, 0.02, 0.9], [x ?? 0, 0.015, z ?? 0], stain, { collide: false });
    b.register("foot-" + (i + 1), m);
    m.setEnabled(i === 0);
  });

  b.sign("check", ["清掃チェック表", "足跡　０／０　　施錠　済"], [1.4, 0.6], [0, 1.8, 17.95], 0, { bg: "#f4f0e0", fg: "#222" });
  b.sign("window", ["夜景", "（ブラインド）"], [3, 1.2], [-5.95, 1.7, 9], Math.PI / 2, { bg: "#0a0e18", fg: "#2a3040", glow: 0.3 });
  b.sign("exit", ["非常口"], [0.7, 0.25], [5.9, 2.4, 17], -Math.PI / 2, { bg: "#0c6a2c", fg: "#fff", glow: 0.7 });

  b.lamp("floor", [-3, 2.6, 4], "#eef4ff", 0.55, 9, true);
  b.lamp("floor", [3, 2.6, 9], "#eef4ff", 0.55, 9, true);
  b.lamp("back", [0, 2.6, 15], "#eef4ff", 0.55, 9, true);

  const fig = { skin: "#b8b4ac", cloth: "#3a5a8a", hair: "#080808", eyes: "#000000", height: 1.0 };
  const cl = b.figure("cleaner", [0, 0, 16.5], { ...fig }, false);
  cl.rotation.y = Math.PI;
  return {};
};
