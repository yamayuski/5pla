import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製鉄所の出銑場（x=-3〜3, z=0〜14）。溝 mizo, 炉の扉 kama, 制御室の窓 mado, 防熱服の掛け kake, 非常階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a30");
  const wall = b.mat("#5a4a40");
  const ceil = b.mat("#2a1a10");
  b.room("kr", [0, 0, 7.0], 6, 14, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("mizo", b.box("mizo", [0.6, 0.2, 8.0], [0, 0.1, 6], b.mat("#ff6010")));
  b.register("kama", b.box("kama", [2.0, 2.5, 0.8], [0, 1.25, 13], b.mat("#303030")));
  b.register("mado", b.box("mado", [1.2, 0.8, 0.1], [-2.9, 1.8, 5], b.mat("#80a0b0")));
  b.register("kake", b.box("kake", [1.0, 1.8, 0.3], [2.7, 0.9, 3], b.mat("#d0b040")));
  b.sign("kr-s", ["出銑場", "出銑中　立入禁止　（高温注意）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#e04010", fg: "#101010" });
  b.lamp("kr", [0, 4.8, 4.2], "#ff8030", 0.09, 6, true);
  b.lamp("kr", [0, 4.8, 9.799999999999999], "#ff8030", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 11.8], { ...fig, cloth: "#0a0402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
