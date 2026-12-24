import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の理容室（x=-3〜3, z=0〜11）。回転灯 sanpou, 鏡 kagami, 椅子 isu, タオル蒸し器 mushiki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0b0");
  const wall = b.mat("#706860");
  const ceil = b.mat("#0e0c0a");
  b.room("ks", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("sanpou", b.box("sanpou", [0.4, 1.2, 0.4], [-2.6, 1.0, 2.4], b.mat("#c02030")));
  b.register("kagami", b.box("kagami", [1.8, 1.2, 0.1], [2.9, 1.4, 4.6], b.mat("#a0b0b8")));
  b.register("isu", b.box("isu", [0.9, 1.0, 0.9], [-2.0, 0.5, 6.6], b.mat("#302020")));
  b.register("mushiki", b.box("mushiki", [0.6, 0.5, 0.5], [2.4, 0.9, 9.0], b.mat("#d0d0d0")));
  b.sign("ks-s", ["店内", "本日　貸切　予約　一名様"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0e0c0a", fg: "#ffe8d0" });
  b.lamp("ks", [0, 2.5999999999999996, 3.3], "#ffe8d0", 0.09, 6, true);
  b.lamp("ks", [0, 2.5999999999999996, 7.699999999999999], "#ffe8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 9.0], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
