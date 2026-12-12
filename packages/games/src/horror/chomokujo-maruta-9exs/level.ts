import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貯木場の管理小屋（x=-3〜3, z=0〜12）。検尺台 kenjaku, 丸太棚 maruta, 台帳 daicho2, 船着き札 fuda, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#486050");
  const wall = b.mat("#608070");
  const ceil = b.mat("#202c24");
  b.room("cm", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a08"), { locked: true, interactive: false });
  b.register("kenjaku", b.box("kenjaku", [1.2, 0.9, 0.5], [-2.2, 0.45, 3], b.mat("#806848")));
  b.register("maruta", b.box("maruta", [0.5, 1.4, 2.2], [2.6, 0.7, 5], b.mat("#6a5030")));
  b.register("daicho2", b.box("daicho2", [0.4, 0.05, 0.3], [-2.5, 0.95, 7], b.mat("#d8d0b0")));
  b.register("fuda", b.box("fuda", [0.3, 0.5, 0.1], [2.7, 1.4, 9], b.mat("#d0c090")));
  b.sign("cm-s", ["貯木場", "丸太　総数　三百一本"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304838", fg: "#e8fff0" });
  b.lamp("cm", [0, 2.5999999999999996, 3.5999999999999996], "#a0e0c0", 0.09, 6, true);
  b.lamp("cm", [0, 2.5999999999999996, 8.399999999999999], "#a0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shiroi-maruta", [1.6, 0, 9.4], { ...fig, cloth: "#d8d0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shiroi-maruta2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
