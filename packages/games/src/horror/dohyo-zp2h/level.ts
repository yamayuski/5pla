import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜の登山道（x=-3〜3, z=0〜44）。両側は暗い木立（壁）、先を歩く登山者 hiker、数カ所に道標 post-1〜post-4。
 * 山小屋 hut-sign（突き当たり）、人影 hiker / hut（小屋の前）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const soil = b.mat("#3a3228");
  const trunk = b.mat("#1c1a16");
  const sky = b.mat("#030508");
  const wood = b.mat("#7a6240");
  b.room("trail", [0, 0, 22], 6, 44, 7, { floor: soil, wall: trunk, ceiling: sky }, []);
  for (let i = 0; i < 8; i++) {
    b.cylinder("tree-" + i, 6, 0.6, [i % 2 === 0 ? -2.4 : 2.4, 3, 4 + i * 5], trunk, { collide: false });
  }
  const km = ["麓まで　3.2km", "麓まで　3.6km", "麓まで　4.4km", "麓まで　5.9km"];
  km.forEach((t, i) => {
    b.cylinder("post-pole-" + (i + 1), 1.6, 0.12, [1.8, 0.8, 8 + i * 9], wood, { collide: false });
    b.sign("post-" + (i + 1), [t, "← 下山道"], [0.7, 0.4], [1.78, 1.5, 8 + i * 9], -Math.PI / 2, { bg: "#d8c898", fg: "#2a1a0a" });
  });
  b.sign("hut-sign", ["避難小屋", "（無人）"], [1.2, 0.5], [0, 2.0, 43.9], Math.PI, { bg: "#c8b890", fg: "#222" });
  b.sign("start", ["下山口まで　3.2km"], [1.2, 0.35], [0, 1.8, 0.2], 0, { bg: "#d8c898", fg: "#2a1a0a" });

  b.lamp("lamp", [0, 1.4, 1.5], "#ffe0a0", 0.6, 8, true);

  const fig = { skin: "#a8a49c", cloth: "#3a5a3a", hair: "#060606", eyes: "#000000", height: 1.0 };
  const h = b.figure("hiker", [0, 0, 14], { ...fig }, false);
  h.rotation.y = 0;
  const hut = b.figure("hut", [0, 0, 42.2], { ...fig, cloth: "#8a4a2a", longHair: true }, false);
  hut.rotation.y = Math.PI;
  return {};
};
