import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 年末の台所と座敷（x=-3〜3, z=0〜11）。重箱 juubako, 台所 daidokoro, 年越しそば椀 soba, 柱時計 tokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5040");
  const wall = b.mat("#7a6048");
  const ceil = b.mat("#2c2018");
  b.room("os", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("juubako", b.box("juubako", [1.0, 0.5, 1.0], [-1.5, 0.25, 3.5], b.mat("#a02020")));
  b.register("daidokoro", b.box("daidokoro", [1.4, 0.9, 0.6], [2.4, 0.45, 4], b.mat("#806850")));
  b.register("soba", b.box("soba", [0.3, 0.15, 0.3], [-2.5, 0.85, 7], b.mat("#e0e0d8")));
  b.register("tokei", b.box("tokei", [0.4, 1.0, 0.2], [2.8, 1.6, 8.5], b.mat("#503820")));
  b.sign("os-s", ["台所", "大晦日　準備中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#483020", fg: "#ffe8c8" });
  b.lamp("os", [0, 2.4, 3.3], "#ffc890", 0.09, 6, true);
  b.lamp("os", [0, 2.4, 7.699999999999999], "#ffc890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oseki-hito", [1.6, 0, 9.0], { ...fig, cloth: "#2a2018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oseki-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
