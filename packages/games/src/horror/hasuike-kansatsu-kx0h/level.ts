import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 蓮池の観察小屋（x=-3〜3, z=0〜11）。双眼鏡 sougan, 観察ノート note2, 池の窓 mado, 蓮の写真 hasu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506850");
  const wall = b.mat("#688068");
  const ceil = b.mat("#243024");
  b.room("hs", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a06"), { locked: true, interactive: false });
  b.register("sougan", b.box("sougan", [0.4, 0.3, 0.3], [-2.4, 1.1, 3], b.mat("#303030")));
  b.register("note2", b.box("note2", [0.4, 0.05, 0.3], [2.5, 0.95, 5], b.mat("#d8d0b0")));
  b.register("mado", b.box("mado", [1.6, 1.0, 0.05], [0.0, 1.4, 10.4], b.mat("#304038")));
  b.register("hasu", b.box("hasu", [0.4, 0.3, 0.03], [-2.7, 1.5, 8], b.mat("#f0c0d0")));
  b.sign("hs-s", ["観察小屋", "蓮　開花　二十輪　夜明け前"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#405840", fg: "#f0ffe8" });
  b.lamp("hs", [0, 2.3, 3.3], "#f0c0e0", 0.09, 6, true);
  b.lamp("hs", [0, 2.3, 7.699999999999999], "#f0c0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hasu-onna", [1.6, 0, 8.8], { ...fig, cloth: "#f0e8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hasu-onna2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
