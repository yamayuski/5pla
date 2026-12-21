import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** アパートの屋上の物干し場（x=-3〜3, z=0〜12）。物干し竿 sao, 洗濯物 sentaku2, 給水タンク tank, 非常階段 kaidan2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4048");
  const wall = b.mat("#2a3038");
  const ceil = b.mat("#1a2028");
  b.room("sy", [0, 0, 6.0], 8, 12, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("sao", b.box("sao", [3.0, 0.1, 0.1], [0.0, 2.0, 4], b.mat("#a0a0a0")));
  b.register("sentaku2", b.box("sentaku2", [0.8, 1.2, 0.1], [0.0, 1.4, 4], b.mat("#e0e0e0")));
  b.register("tank", b.box("tank", [1.6, 2.0, 1.6], [2.6, 1.0, 8], b.mat("#8a8a8a")));
  b.register("kaidan2", b.box("kaidan2", [1.0, 2.0, 0.1], [-2.0, 1.0, 11.2], b.mat("#6a6a6a")));
  b.sign("sy-s", ["屋上", "洗濯物　夜干し禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a7a8a", fg: "#ffffff" });
  b.lamp("sy", [0, 5.8, 3.5999999999999996], "#b0c0e0", 0.09, 6, true);
  b.lamp("sy", [0, 5.8, 8.399999999999999], "#b0c0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fujin", [1.6, 0, 9.8], { ...fig, cloth: "#d0d0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fujin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
