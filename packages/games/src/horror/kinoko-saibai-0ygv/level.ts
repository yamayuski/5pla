import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** きのこ栽培室（x=-3〜3, z=0〜13）。菌床棚 kinshou、湿度計 shitsudo、加湿器 kashitsu、収穫台 shukaku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c3028");
  const wall = b.mat("#4a5444");
  const ceil = b.mat("#384034");
  b.room("kns", [0, 0, 6.5], 6, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181c14"), { locked: true, interactive: false });
  b.register("kinshou", b.box("kinshou", [0.6, 1.8, 3.0], [-2.6, 0.9, 5], b.mat("#8a7a58")));
  b.register("shitsudo", b.box("shitsudo", [0.3, 0.3, 0.1], [2.9, 1.5, 4], b.mat("#d0d0c0")));
  b.register("kashitsu", b.box("kashitsu", [0.7, 0.8, 0.7], [2.5, 0.4, 8], b.mat("#c8d0d0")));
  b.register("shukaku", b.box("shukaku", [1.4, 0.9, 0.9], [0, 0.45, 11.5], b.mat("#a0a090")));
  b.sign("kn-s", ["栽培室　三", "湿度　九十五％"], [0.8, 0.4], [0, 2.3, 12.9], Math.PI, { bg: "#101808", fg: "#c0f0a0" });
  b.lamp("kns", [0, 2.4, 4], "#c0e0b0", 0.12, 6, true);
  b.lamp("kns", [0, 2.4, 9.5], "#b8d8a8", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyo2", [2.0, 0, 9.5], { ...fig, cloth: "#303828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kinko", [0, 0, 12.2], { ...fig, cloth: "#c8c0a8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
