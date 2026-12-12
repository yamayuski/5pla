import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前交番の内部（x=-3〜3, z=0〜10）。事務机 tsukue, 遺失物の棚 ishitsu, 掲示板 keiji, 電話 denwa2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9080");
  const wall = b.mat("#a8b0a0");
  const ceil = b.mat("#686e60");
  b.room("kb", [0, 0, 5.0], 5, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101410"), { locked: true, interactive: false });
  b.register("tsukue", b.box("tsukue", [1.2, 0.8, 0.6], [-1.6, 0.4, 3.5], b.mat("#7a6a50")));
  b.register("ishitsu", b.box("ishitsu", [0.4, 1.6, 1.4], [2.2, 0.8, 3.5], b.mat("#6a6a60")));
  b.register("keiji", b.box("keiji", [1.0, 0.8, 0.1], [-2.2, 1.5, 7], b.mat("#c8c0a0")));
  b.register("denwa2", b.box("denwa2", [0.3, 0.2, 0.3], [1.8, 0.9, 7.5], b.mat("#303030")));
  b.sign("kb-s", ["交番", "お困りの方は　お声がけを"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a4a8a", fg: "#ffffff" });
  b.lamp("kb", [0, 2.5, 3.0], "#f0fff0", 0.09, 6, true);
  b.lamp("kb", [0, 2.5, 7.0], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shin", [1.4, 0, 8.4], { ...fig, cloth: "#202838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shin2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
