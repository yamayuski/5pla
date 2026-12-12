import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 橋脚内部の通路（x=-2〜2 狭い, z=0〜16 風）。点検ハッチ hatch, 配管 haikan, 点検簿 tenken4, 排水口 haisuiko, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484848");
  const wall = b.mat("#585858");
  const ceil = b.mat("#202020");
  b.room("ky2", [0, 0, 8.0], 6, 16, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("hatch", b.box("hatch", [1.0, 0.1, 1.0], [-2.0, 0.05, 4], b.mat("#606060")));
  b.register("haikan", b.box("haikan", [0.3, 0.3, 5.0], [2.7, 2.0, 8], b.mat("#505858")));
  b.register("tenken4", b.box("tenken4", [0.4, 0.05, 0.3], [-2.5, 0.95, 9], b.mat("#d8d0b0")));
  b.register("haisuiko", b.box("haisuiko", [0.6, 0.05, 0.6], [2.2, 0.02, 12], b.mat("#101010")));
  b.sign("ky2-s", ["橋脚内部", "立入　点検員のみ"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#383838", fg: "#f8f8e8" });
  b.lamp("ky2", [0, 2.4, 4.8], "#e0e0d0", 0.09, 6, true);
  b.lamp("ky2", [0, 2.4, 11.2], "#e0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyoukyaku-kage", [1.5, 0, 13.0], { ...fig, cloth: "#0c0c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyoukyaku-kage2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
