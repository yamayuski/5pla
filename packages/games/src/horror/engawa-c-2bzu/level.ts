import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い日本家屋の縁側と座敷（x=-3〜3, z=0〜12）。盆提灯 chochin, 座布団 zabuton, 仏壇 butsudan, 庭への障子 shoji, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a50");
  const wall = b.mat("#5a4a34");
  const ceil = b.mat("#2a2014");
  b.room("en", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("chochin", b.box("chochin", [0.4, 0.6, 0.4], [-2.2, 1.3, 3], b.mat("#c04030")));
  b.register("zabuton", b.box("zabuton", [0.8, 0.1, 0.8], [0.8, 0.05, 5], b.mat("#605040")));
  b.register("butsudan", b.box("butsudan", [1.0, 1.4, 0.6], [-2.0, 0.7, 8], b.mat("#2a1a10")));
  b.register("shoji", b.box("shoji", [1.4, 1.8, 0.1], [1.4, 0.9, 10.8], b.mat("#d8c8a8")));
  b.sign("en-s", ["縁側", "迎え火は　一本まで　それ以上は　呼ぶ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a2014", fg: "#f0c890" });
  b.lamp("en", [0, 2.5999999999999996, 3.5999999999999996], "#f0c890", 0.09, 6, true);
  b.lamp("en", [0, 2.5999999999999996, 8.399999999999999], "#f0c890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("en-hito", [0.0, 0, 10.4], { ...fig, cloth: "#080604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("en-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
