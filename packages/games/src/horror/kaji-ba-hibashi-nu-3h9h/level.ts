import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山里の鍛冶場（x=-3〜3, z=0〜11）。火床 hodo, 金床 kanadoko, 水槽 mizubune, 刀 katana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4c44");
  const wall = b.mat("#6a5c54");
  const ceil = b.mat("#241c18");
  b.room("kj", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0604"), { locked: true, interactive: false });
  b.register("hodo", b.box("hodo", [1.4, 0.8, 1.0], [-1.8, 0.4, 3], b.mat("#605048")));
  b.register("kanadoko", b.box("kanadoko", [0.5, 0.5, 0.4], [2.4, 0.25, 4.8], b.mat("#404048")));
  b.register("mizubune", b.box("mizubune", [0.9, 0.5, 0.4], [-2.4, 0.25, 7.5], b.mat("#305060")));
  b.register("katana", b.box("katana", [0.1, 0.04, 1.0], [2.5, 0.95, 9], b.mat("#c8d0d8")));
  b.sign("kj-s", ["鍛冶場", "一振り　夜明けまで"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#3a2c20", fg: "#ffe8c8" });
  b.lamp("kj", [0, 2.8, 3.3], "#ff9040", 0.09, 6, true);
  b.lamp("kj", [0, 2.8, 7.699999999999999], "#ff9040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaji-oni", [1.6, 0, 8.8], { ...fig, cloth: "#140c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaji-oni2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
