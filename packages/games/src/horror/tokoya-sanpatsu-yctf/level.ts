import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 理容室（x=-3〜3, z=0〜10）。理容椅子 chair2、鏡 mir、バリカン clipper、サインポール pole、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3028");
  const wall = b.mat("#c8b098");
  const ceil = b.mat("#d8c8b0");
  b.room("tk", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#302018"), { locked: true, interactive: false });
  b.register("chair2", b.box("chair2", [0.8, 0.9, 0.9], [-1.5, 0.45, 5], b.mat("#a03028")));
  b.register("mir", b.box("mir", [2.0, 1.4, 0.05], [-1.5, 1.5, 9.9], b.mat("#a8b8c0")));
  b.register("clipper", b.box("clipper", [0.3, 0.1, 0.2], [2.5, 0.9, 6], b.mat("#202020")));
  b.register("pole", b.cylinder("pole", 0.2, 1.2, [2.6, 0.6, 9], b.mat("#e8e0e0")));
  b.sign("toko-s", ["本日　終了", "又のお越しを"], [0.8, 0.4], [-2.95, 2.0, 7], Math.PI / 2, { bg: "#201010", fg: "#f0d0b0" });
  b.lamp("tk", [0, 2.5, 3.5], "#fff0d8", 0.22, 7, true);
  b.lamp("tk", [0, 2.5, 7.5], "#ffe8c8", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku", [-1.5, 0, 6.2], { ...fig, cloth: "#383038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku2", [0, 0, 9.4], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
