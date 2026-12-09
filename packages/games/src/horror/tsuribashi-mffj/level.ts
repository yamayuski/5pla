import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 谷の吊り橋（x=-1.2〜1.2, z=0〜40）。両側にロープの手すり（背の高い壁）。板 plank-1〜plank-5（番号札）。
 * 橋の入口 sign-start、橋の真ん中 sign-mid、向こう岸 sign-end、人影 w1〜w2（橋の先）、under（橋の下、隙間から）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const plank = b.mat("#6a4a2a");
  const rope = b.mat("#8a7a58");
  const sky = b.mat("#030508");
  b.room("bridge", [0, 0, 20], 2.4, 40, 5, { floor: plank, wall: rope, ceiling: sky }, []);
  b.box("rope-l", [0.06, 0.06, 40], [-1.15, 1.1, 20], rope, { collide: false });
  b.box("rope-r", [0.06, 0.06, 40], [1.15, 1.1, 20], rope, { collide: false });
  b.box("abyss", [12, 0.1, 44], [0, -2.0, 20], b.mat("#04060a"), { collide: false });
  for (let i = 0; i < 5; i++) {
    b.sign("plank-" + (i + 1), [String((i + 1) * 8)], [0.25, 0.25], [0, 0.02, 4 + i * 8], 0, { bg: "#d8c8a0", fg: "#222" });
  }
  b.sign("sign-start", ["吊り橋", "一度に　三人まで"], [1.2, 0.45], [0, 2.0, 0.2], 0, { bg: "#e8e0c8", fg: "#222" });
  b.sign("sign-mid", ["谷底　五十メートル"], [1.2, 0.3], [-1.15, 1.8, 20], Math.PI / 2, { bg: "#e8e0c8", fg: "#222" });
  b.sign("sign-end", ["向こう岸　←　渡り終わり"], [1.4, 0.3], [0, 2.0, 39.8], Math.PI, { bg: "#e8e0c8", fg: "#222" });

  b.lamp("a", [0, 2.5, 5], "#ffe0a0", 0.5, 9, true);
  b.lamp("b", [0, 2.5, 20], "#ffe0a0", 0.5, 9, true);
  b.lamp("c", [0, 2.5, 35], "#ffe0a0", 0.5, 9, true);

  const fig = { skin: "#b0aca4", cloth: "#2a2a34", hair: "#060606", eyes: "#000000", height: 1.0 };
  const w = b.figure("w1", [0, 0, 34], { ...fig }, false);
  w.rotation.y = Math.PI;
  const w2 = b.figure("w2", [0, 0, 6], { ...fig, longHair: true }, false);
  w2.rotation.y = 0;
  b.figure("under", [0, -1.4, 20], { ...fig, height: 0.9 }, false);
  return {};
};
