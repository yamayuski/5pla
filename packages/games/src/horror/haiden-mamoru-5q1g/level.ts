import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 配電盤室（x=-3〜3, z=0〜12）。主遮断器 shadan, 配電盤 haiden, 非常灯 hijo, 工具箱 kogu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586058");
  const wall = b.mat("#788078");
  const ceil = b.mat("#383e38");
  b.room("hd", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c100c"), { locked: true, interactive: false });
  b.register("shadan", b.box("shadan", [0.8, 1.4, 0.4], [-2.5, 0.7, 4], b.mat("#506050")));
  b.register("haiden", b.box("haiden", [1.6, 2.0, 0.5], [0, 1.0, 11], b.mat("#607060")));
  b.register("hijo", b.box("hijo", [0.3, 0.2, 0.2], [2.8, 2.6, 6], b.mat("#a03030")));
  b.register("kogu", b.box("kogu", [0.6, 0.4, 0.4], [2.3, 0.2, 3.5], b.mat("#a05020")));
  b.sign("hd-s", ["配電室", "遮断器操作中　感電注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c0a020", fg: "#201800" });
  b.lamp("hd", [0, 3.0, 3.5999999999999996], "#c8e8c8", 0.09, 6, true);
  b.lamp("hd", [0, 3.0, 8.399999999999999], "#c8e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin", [1.6, 0, 9.0], { ...fig, cloth: "#2c3030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyoin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
