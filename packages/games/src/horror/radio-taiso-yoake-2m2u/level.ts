import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町内公園の用具小屋（x=-3〜3, z=0〜11）。ラジカセ radio, スタンプ帳 stamp, 出席簿 shusseki, 朝礼台 chorei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7058");
  const wall = b.mat("#7a8068");
  const ceil = b.mat("#262c20");
  b.room("rt", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a06"), { locked: true, interactive: false });
  b.register("radio", b.box("radio", [0.5, 0.3, 0.2], [-2.0, 0.8, 3], b.mat("#303030")));
  b.register("stamp", b.box("stamp", [0.3, 0.05, 0.2], [2.3, 0.8, 4.8], b.mat("#e8e0c8")));
  b.register("shusseki", b.box("shusseki", [0.5, 0.05, 0.35], [-2.4, 0.8, 7], b.mat("#d8d0b0")));
  b.register("chorei", b.box("chorei", [1.0, 0.3, 0.8], [2.4, 0.15, 9], b.mat("#907050")));
  b.sign("rt-s", ["用具小屋", "ラジオ体操　毎朝六時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#384030", fg: "#f4f8e0" });
  b.lamp("rt", [0, 2.4, 3.3], "#f0f4d8", 0.09, 6, true);
  b.lamp("rt", [0, 2.4, 7.699999999999999], "#f0f4d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("taiso-hito", [1.6, 0, 8.4], { ...fig, cloth: "#14180e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("taiso-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
