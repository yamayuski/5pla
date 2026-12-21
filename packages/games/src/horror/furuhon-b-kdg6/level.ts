import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公園の古本市の屋台テント（x=-3〜3, z=0〜11）。均一棚 tana, 値札 nefuda, 箱 hako, レジ机 reji, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#80704a");
  const ceil = b.mat("#0e0a06");
  b.room("fh", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010000"), { locked: true, interactive: false });
  b.register("tana", b.box("tana", [2.0, 1.4, 0.5], [-2.0, 0.7, 2.6], b.mat("#7a5a38")));
  b.register("nefuda", b.box("nefuda", [0.3, 0.2, 0.05], [-2.0, 1.5, 2.3], b.mat("#f0e0a0")));
  b.register("hako", b.box("hako", [1.0, 0.6, 0.8], [1.8, 0.3, 5.2], b.mat("#9a8a60")));
  b.register("reji", b.box("reji", [1.4, 0.9, 0.7], [-1.8, 0.45, 8.2], b.mat("#6a5a40")));
  b.sign("fh-s", ["古本市", "最終日　全品　百円均一　閉場　十時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0e0a06", fg: "#ffe8b0" });
  b.lamp("fh", [0, 2.8, 3.3], "#ffe8b0", 0.09, 6, true);
  b.lamp("fh", [0, 2.8, 7.699999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fh-hito", [0.0, 0, 9.4], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fh-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
