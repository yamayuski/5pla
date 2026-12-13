import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夏の古い座敷（x=-3〜3, z=0〜11）。蚊帳 kaya, 蚊遣り豚 kayari, 団扇 uchiwa, 床の間 toko, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a4a");
  const ceil = b.mat("#241c10");
  b.room("ky", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("kaya", b.box("kaya", [1.6, 1.6, 2.0], [-1.0, 0.8, 3.8], b.mat("#d8e0d0")));
  b.register("kayari", b.box("kayari", [0.3, 0.25, 0.3], [2.4, 0.15, 4.8], b.mat("#608060")));
  b.register("uchiwa", b.box("uchiwa", [0.3, 0.3, 0.03], [-2.5, 0.9, 7.8], b.mat("#c0a060")));
  b.register("toko", b.box("toko", [1.0, 1.8, 0.2], [2.1, 0.9, 9.6], b.mat("#403020")));
  b.sign("ky-s", ["座敷", "蚊帳　六畳　一張"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#382c18", fg: "#fff0d0" });
  b.lamp("ky", [0, 2.5999999999999996, 3.3], "#ffe8b8", 0.09, 6, true);
  b.lamp("ky", [0, 2.5999999999999996, 7.699999999999999], "#ffe8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaya-hito", [1.7, 0, 8.8], { ...fig, cloth: "#10120c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaya-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
