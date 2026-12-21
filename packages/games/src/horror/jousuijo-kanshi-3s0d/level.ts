import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 浄水場の監視室と沈殿池通路（x=-3〜3, z=0〜12）。水質モニター suishitsu、沈殿池の窓 chinden、薬品棚 yakuhin、サンプル瓶 bin2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4044");
  const wall = b.mat("#7a8890");
  const ceil = b.mat("#586068");
  b.room("js", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#283034"), { locked: true, interactive: false });
  b.register("suishitsu", b.box("suishitsu", [1.2, 0.8, 0.3], [-2.8, 1.5, 4], b.mat("#101820")));
  b.register("chinden", b.box("chinden", [0.05, 1.2, 2.0], [2.95, 1.4, 6], b.mat("#304858")));
  b.register("yakuhin", b.box("yakuhin", [1.4, 1.8, 0.5], [-2.6, 0.9, 8.5], b.mat("#8a9088")));
  b.register("bin2", b.cylinder("bin2", 0.15, 0.3, [1.5, 1.05, 11.5], b.mat("#b0c8d0")));
  b.sign("js-s", ["水質　異常なし", "水温　三十六度"], [0.8, 0.4], [0, 2.4, 11.9], Math.PI, { bg: "#081820", fg: "#80e0ff" });
  b.lamp("js", [0, 2.6, 4], "#d8f0ff", 0.22, 7, true);
  b.lamp("js", [0, 2.6, 9], "#d0e8f8", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin2", [2.0, 0, 9], { ...fig, cloth: "#304048", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizuko", [0, 0, 11.0], { ...fig, cloth: "#406068", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
