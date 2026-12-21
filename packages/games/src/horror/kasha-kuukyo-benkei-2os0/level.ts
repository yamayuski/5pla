import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貨物ターミナルの倉庫（x=-4〜4, z=0〜14）。コンテナ cont、荷札の束 nifuda、フォークリフト fork、伝票端末 tanmatsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585e64");
  const wall = b.mat("#78808a");
  const ceil = b.mat("#363c42");
  b.room("kt", [0, 0, 7.0], 8, 14, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0e10"), { locked: true, interactive: false });
  b.register("cont", b.box("cont", [2.4, 2.4, 6.0], [2.4, 1.2, 7], b.mat("#a04030")));
  b.register("nifuda", b.box("nifuda", [0.4, 0.3, 0.05], [-3.0, 1.3, 3], b.mat("#e8e0c0")));
  b.register("fork", b.box("fork", [1.0, 1.4, 1.6], [-2.6, 0.7, 7], b.mat("#d0a020")));
  b.register("tanmatsu", b.box("tanmatsu", [0.4, 0.3, 0.1], [-3.0, 1.2, 10.5], b.mat("#202830")));
  b.sign("kt-s", ["ターミナル", "コンテナ　未開封"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#c07020", fg: "#ffffff" });
  b.lamp("kt", [0, 4.8, 4.2], "#ffe0a0", 0.09, 6, true);
  b.lamp("kt", [0, 4.8, 9.799999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoC", [1.4, 0, 11.4], { ...fig, cloth: "#c0a020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyoC2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
