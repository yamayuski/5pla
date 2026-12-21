import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の監視望楼（x=-3〜3, z=0〜11）。双眼鏡 soukan, 無線機 musen2, 見張り日誌 nisshi, 階段口 kaidan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3c34");
  const wall = b.mat("#585a4c");
  const ceil = b.mat("#1c1c18");
  b.room("sk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("soukan", b.box("soukan", [0.5, 0.3, 0.4], [-2.6, 1.1, 3], b.mat("#303030")));
  b.register("musen2", b.box("musen2", [0.6, 0.5, 0.4], [2.6, 1.0, 4.5], b.mat("#506040")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.05, 0.3], [-2.5, 0.95, 7], b.mat("#d8d0b0")));
  b.register("kaidan", b.box("kaidan", [1.0, 0.2, 1.0], [2.3, 0.1, 8.5], b.mat("#403830")));
  b.sign("sk-s", ["望楼", "異常なし　午前二時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#807040", fg: "#fff8d8" });
  b.lamp("sk", [0, 2.5999999999999996, 3.3], "#ffc880", 0.09, 6, true);
  b.lamp("sk", [0, 2.5999999999999996, 7.699999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tourou-mi", [1.6, 0, 8.5], { ...fig, cloth: "#583828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tourou-mi2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
