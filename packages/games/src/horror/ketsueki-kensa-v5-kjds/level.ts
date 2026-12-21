import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院の検査室（x=-2.5〜2.5, z=0〜10）。保冷庫 hirei, 遠心分離機 enshin, 検体ラック rack, 顕微鏡 kenbi, 搬出扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8e0");
  const wall = b.mat("#e0e8f0");
  const ceil = b.mat("#7a8a98");
  b.room("kk", [0, 0, 5.0], 5, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020304"), { locked: true, interactive: false });
  b.register("hirei", b.box("hirei", [0.9, 1.8, 0.7], [-2.0, 0.9, 2.5], b.mat("#e8e8f0")));
  b.register("enshin", b.box("enshin", [0.7, 0.6, 0.7], [1.8, 0.9, 4], b.mat("#a0a8b0")));
  b.register("rack", b.box("rack", [1.2, 0.5, 0.4], [-1.8, 0.9, 6.5], b.mat("#80a0c0")));
  b.register("kenbi", b.box("kenbi", [0.4, 0.5, 0.3], [1.9, 0.9, 8], b.mat("#303030")));
  b.sign("kk-s", ["検査室", "夜間検体受付　（氏名は　読み上げないこと）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2050a0", fg: "#f0f8ff" });
  b.lamp("kk", [0, 2.5999999999999996, 3.0], "#f0fcff", 0.09, 6, true);
  b.lamp("kk", [0, 2.5999999999999996, 7.0], "#f0fcff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0a0408", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
