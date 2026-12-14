import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 建設中ビルのクレーン運転室と足場（x=-3〜3, z=0〜12）。操縦桿 lever, 無線機 radio, 工程表 koutei, 魔法瓶 mahou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a58");
  const wall = b.mat("#6a6a68");
  const ceil = b.mat("#20201e");
  b.room("tc", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("lever", b.box("lever", [0.2, 0.5, 0.2], [-2.0, 0.6, 3], b.mat("#404040")));
  b.register("radio", b.box("radio", [0.3, 0.5, 0.2], [2.4, 1.0, 5], b.mat("#707068")));
  b.register("koutei", b.box("koutei", [0.8, 0.6, 0.05], [-2.9, 1.6, 8], b.mat("#e8e0c0")));
  b.register("mahou", b.box("mahou", [0.2, 0.4, 0.2], [2.4, 0.9, 9.8], b.mat("#c0a040")));
  b.sign("tc-s", ["運転室", "作業員　点呼　十二名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#38382c", fg: "#fff4c8" });
  b.lamp("tc", [0, 2.4, 3.5999999999999996], "#ffe098", 0.09, 6, true);
  b.lamp("tc", [0, 2.4, 8.399999999999999], "#ffe098", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tower-hito", [1.6, 0, 9.4], { ...fig, cloth: "#14120a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tower-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
