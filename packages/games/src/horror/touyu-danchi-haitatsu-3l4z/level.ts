import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い団地の階段室（x=-2〜2, z=0〜12）。灯油缶 touyu、伝票 denpyo、郵便受け post3、階数表示 kaisu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a72");
  const wall = b.mat("#9a9a90");
  const ceil = b.mat("#585850");
  b.room("td", [0, 0, 6.0], 4, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#18181a"), { locked: true, interactive: false });
  b.register("touyu", b.box("touyu", [0.4, 0.5, 0.3], [-1.4, 0.25, 2.5], b.mat("#c03020")));
  b.register("denpyo", b.box("denpyo", [0.3, 0.04, 0.2], [1.4, 0.95, 4], b.mat("#f0e8c8")));
  b.register("post3", b.box("post3", [0.8, 1.0, 0.3], [1.5, 0.8, 7], b.mat("#808880")));
  b.register("kaisu", b.box("kaisu", [0.5, 0.3, 0.05], [-1.7, 2.0, 9], b.mat("#202020")));
  b.sign("td-s", ["団地", "B棟　階段"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#585850", fg: "#e8e8d0" });
  b.lamp("td", [0, 2.4, 3.5999999999999996], "#e8e8c8", 0.09, 6, true);
  b.lamp("td", [0, 2.4, 8.399999999999999], "#e8e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("obaasan", [1.0, 0, 9.0], { ...fig, cloth: "#5a5048", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("obaasan2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
