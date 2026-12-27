import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 一人暮らしのワンルームと玄関（x=-2〜2, z=0〜10）。留守電 rusuden, 冷蔵庫 reizoko, ベッド bed, カーテン curtain, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c0b8");
  const wall = b.mat("#585850");
  const ceil = b.mat("#080a0c");
  b.room("rk", [0, 0, 5.0], 4, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("rusuden", b.box("rusuden", [0.4, 0.2, 0.3], [-1.6, 0.9, 1.5], b.mat("#202020")));
  b.register("reizoko", b.box("reizoko", [0.7, 1.6, 0.7], [1.6, 0.8, 3.5], b.mat("#d0d0d0")));
  b.register("bed", b.box("bed", [1.0, 0.5, 2.0], [-1.4, 0.25, 6.5], b.mat("#405070")));
  b.register("curtain", b.box("curtain", [1.6, 2.0, 0.1], [0.8, 1.0, 9.6], b.mat("#703030")));
  b.sign("rk-s", ["留守電", "再生中　三件目"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#080a0c", fg: "#d0e8ff" });
  b.lamp("rk", [0, 2.1999999999999997, 3.0], "#d0e8ff", 0.09, 6, true);
  b.lamp("rk", [0, 2.1999999999999997, 7.0], "#d0e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rk-hito", [0.0, 0, 8.0], { ...fig, cloth: "#040404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
