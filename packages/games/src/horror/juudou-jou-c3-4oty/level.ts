import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の柔道場（x=-4〜4, z=0〜12）。畳の列 tatami, 更衣棚 tana, 掛け軸 kakejiku, 道着の山 dougi, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89870");
  const wall = b.mat("#b8a880");
  const ceil = b.mat("#4a4028");
  b.room("jd", [0, 0, 6.0], 8, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("tatami", b.box("tatami", [2.4, 0.1, 2.4], [-2.2, 0.05, 3], b.mat("#8a9a58")));
  b.register("tana", b.box("tana", [0.6, 1.6, 1.6], [3.6, 0.8, 5], b.mat("#6a4a28")));
  b.register("kakejiku", b.box("kakejiku", [0.1, 1.2, 0.8], [-3.9, 1.7, 7], b.mat("#d8d0b0")));
  b.register("dougi", b.box("dougi", [1.0, 0.5, 0.8], [2.5, 0.25, 9.5], b.mat("#e8e8e8")));
  b.sign("jd-s", ["柔道場", "礼に始まり　礼に終わる"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403020", fg: "#f8f0d0" });
  b.lamp("jd", [0, 3.1999999999999997, 3.5999999999999996], "#fff0c0", 0.09, 6, true);
  b.lamp("jd", [0, 3.1999999999999997, 8.399999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jd-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jd-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
