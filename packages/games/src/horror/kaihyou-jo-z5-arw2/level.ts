import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 体育館の開票所（x=-4〜4, z=0〜12）。開票台 kaihyou, 票箱 hyoubako, 得票板 tokuhyou, 時計 tokei, 通用口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a888");
  const wall = b.mat("#c8b898");
  const ceil = b.mat("#6a5a40");
  b.room("kh", [0, 0, 6.0], 8, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("kaihyou", b.box("kaihyou", [2.0, 0.9, 0.9], [-2.5, 0.45, 3], b.mat("#c0c0b0")));
  b.register("hyoubako", b.box("hyoubako", [0.8, 0.8, 0.8], [2.5, 0.4, 5], b.mat("#707070")));
  b.register("tokuhyou", b.box("tokuhyou", [2.4, 1.6, 0.1], [0, 2.0, 10.5], b.mat("#f0f0f0")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.1], [3.9, 3.0, 7], b.mat("#e0e0d0")));
  b.sign("kh-s", ["開票所", "開票作業中　私語を慎むこと　（立入禁止）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#102040", fg: "#e8e8f0" });
  b.lamp("kh", [0, 3.8, 3.5999999999999996], "#fff0d0", 0.09, 6, true);
  b.lamp("kh", [0, 3.8, 8.399999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kh-hito", [0.0, 0, 10.3], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kh-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
