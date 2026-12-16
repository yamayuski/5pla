import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雑居ビルの非常階段（x=-1.5〜1.5, z=0〜14）。消火器 shouka, 階数表示 kaisuu, 誘導灯 yuudou, 防火扉 boukae, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7068");
  const wall = b.mat("#7a8078");
  const ceil = b.mat("#3a403a");
  b.room("hs", [0, 0, 7.0], 3, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("shouka", b.box("shouka", [0.3, 0.6, 0.3], [-1.2, 0.3, 3], b.mat("#d02020")));
  b.register("kaisuu", b.box("kaisuu", [0.4, 0.3, 0.05], [1.4, 1.8, 6], b.mat("#208040")));
  b.register("yuudou", b.box("yuudou", [0.5, 0.2, 0.05], [-1.4, 2.5, 9], b.mat("#20c060")));
  b.register("boukae", b.box("boukae", [1.2, 2.0, 0.1], [0.0, 1.0, 12], b.mat("#707070")));
  b.sign("hs-s", ["非常階段", "非常時以外　使用禁止　（夜間は施錠）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#206040", fg: "#d0ffe0" });
  b.lamp("hs", [0, 2.8, 4.2], "#c0ffd8", 0.09, 6, true);
  b.lamp("hs", [0, 2.8, 9.799999999999999], "#c0ffd8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hs-hito", [0.0, 0, 12.6], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hs-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
