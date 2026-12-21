import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 整骨院（x=-5〜5, z=0〜12）。施術ベッド bed-a/b/c（register）、骨格模型 skeleton（register）、
 * 受付 desk、料金表 price、出口 exit-door。人影 patient は閉じたカーテンの前、therapist は奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c8c0");
  const wall = b.mat("#e8eae4");
  const ceil = b.mat("#f4f6f0");
  b.room("clinic", [0, 0, 6], 10, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a7a8a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    const nm = "bed-" + "abc"[i];
    b.register(nm, b.box(nm, [0.9, 0.6, 2.0], [-3.6, 0.3, 4 + i * 3], b.mat("#5a8a9a")));
    b.box("curtain-" + i, [0.05, 1.8, 2.4], [-2.9, 0.9, 4 + i * 3], b.mat("#a8c8d8"));
  }
  b.register("skeleton", b.cylinder("skeleton", 1.7, 0.4, [3.8, 0.85, 8], b.mat("#e8e4d0")));
  b.box("desk", [2.4, 1.0, 0.7], [2, 0.5, 1.8], b.mat("#8a7a5a"));
  b.sign("price", ["本日の施術", "自費　お一人様　一回"], [1.4, 0.5], [4.95, 1.8, 5], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("chart", ["カルテ", "本日 3 名 / 受付 2 名"], [0.9, 0.5], [2, 1.5, 1.4], Math.PI, { bg: "#f4f4f0", fg: "#222" });
  b.lamp("clinic", [0, 2.7, 4], "#f0fff4", 0.45, 9, true);
  b.lamp("clinic", [0, 2.7, 9], "#f0fff4", 0.4, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("patient", [-2.3, 0, 7], { ...fig, cloth: "#e8e8f0" }, false).rotation.y = Math.PI / 2;
  b.figure("therapist", [0, 0, 11.4], { ...fig, cloth: "#f0f4f4", height: 1.05 }, false).rotation.y = Math.PI;
  return {};
};
