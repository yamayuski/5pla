import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 能楽堂の楽屋（x=-3〜3, z=0〜12）。面箱 menbako, 鏡台 kyoudai, 装束掛け shouzoku, 鼓 tsuzumi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403028");
  const wall = b.mat("#5a4438");
  const ceil = b.mat("#1c1210");
  b.room("nh", [0, 0, 6.0], 6, 12, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060403"), { locked: true, interactive: false });
  b.register("menbako", b.box("menbako", [0.8, 0.4, 0.6], [-2.3, 0.2, 3.5], b.mat("#583820")));
  b.register("kyoudai", b.box("kyoudai", [0.9, 1.4, 0.1], [2.9, 1.3, 5], b.mat("#704830")));
  b.register("shouzoku", b.box("shouzoku", [1.4, 1.8, 0.2], [-2.4, 0.9, 8], b.mat("#a03030")));
  b.register("tsuzumi", b.box("tsuzumi", [0.4, 0.4, 0.4], [2.4, 0.2, 9], b.mat("#403020")));
  b.sign("nh-s", ["楽屋", "本日の演目　終了"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a02828", fg: "#fff0e0" });
  b.lamp("nh", [0, 2.6999999999999997, 3.5999999999999996], "#ffe0c0", 0.09, 6, true);
  b.lamp("nh", [0, 2.6999999999999997, 8.399999999999999], "#ffe0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("onryo-n", [1.6, 0, 9.8], { ...fig, cloth: "#d8d0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("onryo-n2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
