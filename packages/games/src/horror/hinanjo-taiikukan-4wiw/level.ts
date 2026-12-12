import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 避難所の体育館の入口（x=-3〜3, z=0〜14）。名簿 meibo2, 毛布の列 moufu, 給水タンク kyuusui, 防災ラジオ radio2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586060");
  const wall = b.mat("#707878");
  const ceil = b.mat("#2a3030");
  b.room("ht", [0, 0, 7.0], 6, 14, 4.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0c"), { locked: true, interactive: false });
  b.register("meibo2", b.box("meibo2", [0.4, 0.05, 0.3], [-2.4, 0.95, 3], b.mat("#d8d0b8")));
  b.register("moufu", b.box("moufu", [1.8, 0.2, 3.0], [1.6, 0.1, 6.5], b.mat("#a08060")));
  b.register("kyuusui", b.box("kyuusui", [0.6, 0.8, 0.6], [-2.4, 0.4, 9], b.mat("#2060a0")));
  b.register("radio2", b.box("radio2", [0.4, 0.3, 0.2], [2.6, 0.9, 11.5], b.mat("#303030")));
  b.sign("ht-s", ["体育館", "避難者　四十二名"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#405858", fg: "#f0fff0" });
  b.lamp("ht", [0, 4.0, 4.2], "#e8f0e0", 0.09, 6, true);
  b.lamp("ht", [0, 4.0, 9.799999999999999], "#e8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hinan-hito", [1.5, 0, 11.4], { ...fig, cloth: "#20282a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hinan-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
