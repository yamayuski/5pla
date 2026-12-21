import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃坑の坑口詰所（x=-2.5〜2.5, z=0〜11）。札掛け fudakake、安全灯 anzento、坑内電話 denwa5、坑口の鉄扉 tetsubira、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c2824");
  const wall = b.mat("#504840");
  const ceil = b.mat("#383430");
  b.room("kd", [0, 0, 5.5], 5, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#141210"), { locked: true, interactive: false });
  b.register("fudakake", b.box("fudakake", [1.4, 1.0, 0.08], [-2.4, 1.5, 4], b.mat("#6a5a40")));
  b.register("anzento", b.cylinder("anzento", 0.12, 0.3, [1.5, 1.0, 5.5], b.mat("#a89860")));
  b.register("denwa5", b.box("denwa5", [0.3, 0.4, 0.2], [-2.3, 1.3, 7], b.mat("#202020")));
  b.register("tetsubira", b.box("tetsubira", [2.0, 2.2, 0.1], [0, 1.1, 10.8], b.mat("#383838")));
  b.sign("kd-s", ["安全第一", "入坑札を　忘れるな"], [0.8, 0.4], [0, 2.1, 10.9], Math.PI, { bg: "#d8c030", fg: "#101010" });
  b.lamp("kd", [0, 2.3, 4], "#e8c070", 0.12, 5, true);
  b.lamp("kd", [0, 2.3, 8], "#e0b868", 0.1, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kofu", [1.6, 0, 8.5], { ...fig, cloth: "#302c28", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kofu2", [0, 0, 9.8], { ...fig, cloth: "#181410", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
