import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 天文台の観測室（x=-3〜3, z=0〜11）。望遠鏡の操作卓 sousadai、観測ログ log3、モニター monitor4、ドームの開閉スイッチ dome、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c3038");
  const wall = b.mat("#404850");
  const ceil = b.mat("#1c2028");
  b.room("it", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1014"), { locked: true, interactive: false });
  b.register("sousadai", b.box("sousadai", [1.4, 0.9, 0.7], [0, 0.45, 4], b.mat("#383c44")));
  b.register("log3", b.box("log3", [0.5, 0.04, 0.4], [-2.4, 0.9, 6], b.mat("#e0d8c0")));
  b.register("monitor4", b.box("monitor4", [1.0, 0.6, 0.1], [2.9, 1.5, 6], b.mat("#102030")));
  b.register("dome", b.box("dome", [0.3, 0.4, 0.15], [2.9, 1.4, 9], b.mat("#c04020")));
  b.sign("it-s", ["観測室", "白色灯は　点灯禁止"], [0.9, 0.5], [0, 2.3, 10.9], Math.PI, { bg: "#a01010", fg: "#ffe0e0" });
  b.lamp("it", [0, 2.8, 4], "#a0c0e0", 0.06, 7, true);
  b.lamp("it", [0, 2.8, 8], "#98b8d8", 0.05, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kansokusha", [-2.2, 0, 9], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kansokusha2", [0, 0, 10.0], { ...fig, cloth: "#0c1018", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
