import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の拝殿裏の控室（x=-3〜3, z=0〜11）。鬼の面 omen, 豆の升 masu, 台本 daihon, 控室の鏡 kagami, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605048");
  const wall = b.mat("#785c50");
  const ceil = b.mat("#2c2018");
  b.room("sn", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("omen", b.box("omen", [0.5, 0.6, 0.2], [-2.4, 1.3, 3], b.mat("#c03030")));
  b.register("masu", b.box("masu", [0.5, 0.2, 0.5], [2.5, 0.95, 4.5], b.mat("#a08050")));
  b.register("daihon", b.box("daihon", [0.4, 0.05, 0.3], [-2.5, 0.95, 7], b.mat("#d8d0b0")));
  b.register("kagami", b.box("kagami", [0.8, 1.2, 0.05], [2.8, 1.5, 9], b.mat("#a0b0b8")));
  b.sign("sn-s", ["控室", "節分　鬼役　待機"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#502820", fg: "#fff0e0" });
  b.lamp("sn", [0, 2.4, 3.3], "#ffb090", 0.09, 6, true);
  b.lamp("sn", [0, 2.4, 7.699999999999999], "#ffb090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("setsu-oni", [1.6, 0, 8.8], { ...fig, cloth: "#701010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("setsu-oni2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
