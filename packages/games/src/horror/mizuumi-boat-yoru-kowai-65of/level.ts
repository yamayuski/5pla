import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 湖の貸しボート乗り場（x=-4〜4, z=0〜14）。桟橋 sanbashi、貸しボートの列 boat、台帳 daichoB、救命胴衣 jacket、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3a48");
  const wall = b.mat("#405468");
  const ceil = b.mat("#16222c");
  b.room("bo", [0, 0, 7.0], 8, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080c"), { locked: true, interactive: false });
  b.register("sanbashi", b.box("sanbashi", [2.0, 0.2, 6.0], [0, 0.1, 6], b.mat("#604830")));
  b.register("boat", b.box("boat", [1.0, 0.4, 2.4], [-2.6, 0.2, 7], b.mat("#c0c0b0")));
  b.register("daichoB", b.box("daichoB", [0.4, 0.05, 0.3], [3.0, 0.95, 3], b.mat("#e0d8b8")));
  b.register("jacket", b.box("jacket", [0.5, 0.6, 0.3], [3.2, 1.2, 8], b.mat("#e06020")));
  b.sign("bo-s", ["貸しボート", "営業終了"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("bo", [0, 3.8, 4.2], "#c0e0ff", 0.09, 6, true);
  b.lamp("bo", [0, 3.8, 9.799999999999999], "#c0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyakuB", [0.0, 0, 11.8], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyakuB2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
