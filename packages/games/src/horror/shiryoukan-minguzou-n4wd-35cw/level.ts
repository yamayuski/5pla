import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町営資料館の民具収蔵庫（x=-3〜3, z=0〜12）。糸車 itoguruma, 唐箕 touchi, 展示札 satsu, 木箱 hako, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5040");
  const wall = b.mat("#6a604c");
  const ceil = b.mat("#201c10");
  b.room("sm", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("itoguruma", b.box("itoguruma", [0.7, 1.0, 0.5], [-2.0, 0.5, 3], b.mat("#806040")));
  b.register("touchi", b.box("touchi", [1.0, 1.2, 0.7], [2.2, 0.6, 5.5], b.mat("#907048")));
  b.register("satsu", b.box("satsu", [0.4, 0.3, 0.05], [-2.5, 1.2, 8], b.mat("#e8e0c8")));
  b.register("hako", b.box("hako", [0.8, 0.6, 0.6], [2.2, 0.3, 10], b.mat("#604830")));
  b.sign("sm-s", ["収蔵庫", "収蔵品　三千六十点"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#38301c", fg: "#fff4d0" });
  b.lamp("sm", [0, 2.8, 3.5999999999999996], "#e8d8b0", 0.09, 6, true);
  b.lamp("sm", [0, 2.8, 8.399999999999999], "#e8d8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("minzoku-hito", [1.8, 0, 10.2], { ...fig, cloth: "#14100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("minzoku-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
