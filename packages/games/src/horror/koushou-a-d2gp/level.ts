import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公証役場の執務室（x=-3〜3, z=0〜12）。受付カウンター uketsuke, 書類棚 shorui, 公証人の机 tsukue, 職印の箱 inkan, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8878");
  const wall = b.mat("#706858");
  const ceil = b.mat("#3a3830");
  b.room("ks", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [2.4, 1.0, 0.6], [-1.2, 0.5, 2.6], b.mat("#6a5a44")));
  b.register("shorui", b.box("shorui", [0.5, 2.0, 2.0], [2.6, 1.0, 5], b.mat("#7a6a50")));
  b.register("tsukue", b.box("tsukue", [1.6, 0.8, 0.9], [-1.8, 0.4, 7.5], b.mat("#5a4a38")));
  b.register("inkan", b.box("inkan", [0.3, 0.15, 0.3], [1.2, 0.9, 9.5], b.mat("#a02020")));
  b.sign("ks-s", ["公証役場", "署名は　ご本人に　限ります"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a3830", fg: "#f0e8c0" });
  b.lamp("ks", [0, 2.8, 3.5999999999999996], "#f0e8c0", 0.09, 6, true);
  b.lamp("ks", [0, 2.8, 8.399999999999999], "#f0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
