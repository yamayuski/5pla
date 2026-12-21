import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学図書館の地下移動書庫（x=-2〜2, z=0〜11）。電動ハンドル handle2、返却台車 cart4、貸出カード card7、閲覧禁止の棚 kinsho、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605c54");
  const wall = b.mat("#807c70");
  const ceil = b.mat("#484440");
  b.room("ib", [0, 0, 5.5], 4, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1a18"), { locked: true, interactive: false });
  b.register("handle2", b.box("handle2", [0.4, 0.4, 0.2], [1.8, 1.2, 3], b.mat("#a03020")));
  b.register("cart4", b.box("cart4", [0.8, 0.9, 0.5], [-1.2, 0.45, 5], b.mat("#707068")));
  b.register("card7", b.box("card7", [0.3, 0.03, 0.2], [-1.6, 0.9, 6.5], b.mat("#e0d8b8")));
  b.register("kinsho", b.box("kinsho", [3.2, 2.0, 0.4], [0, 1.0, 10.5], b.mat("#403830")));
  b.sign("ib-s", ["閉架書庫", "移動書庫　使用中は動かさない"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#d8c070", fg: "#402010" });
  b.lamp("ib", [0, 2.1999999999999997, 3.3], "#e0d8c0", 0.09, 6, true);
  b.lamp("ib", [0, 2.1999999999999997, 7.699999999999999], "#e0d8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gakusei", [1.2, 0, 8.6], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gakusei2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
