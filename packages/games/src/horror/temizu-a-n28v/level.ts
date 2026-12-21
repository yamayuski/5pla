import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな神社の手水舎と参道（x=-2〜2, z=0〜10）。手水鉢 chozubachi, 柄杓 hishaku, 石灯籠 toro, 絵馬掛け ema, 鳥居 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9080");
  const wall = b.mat("#6a7060");
  const ceil = b.mat("#060a08");
  b.room("tz", [0, 0, 5.0], 4, 10, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000402"), { locked: true, interactive: false });
  b.register("chozubachi", b.box("chozubachi", [1.2, 0.8, 1.2], [-0.9, 0.4, 2.6], b.mat("#707870")));
  b.register("hishaku", b.box("hishaku", [0.1, 0.1, 0.8], [-0.9, 0.9, 2.6], b.mat("#a08050")));
  b.register("toro", b.box("toro", [0.6, 1.6, 0.6], [1.5, 0.8, 5.2], b.mat("#808880")));
  b.register("ema", b.box("ema", [1.6, 1.2, 0.2], [-1.7, 1.4, 7.6], b.mat("#9a7040")));
  b.sign("tz-s", ["手水舎", "水を汲む　二度　見返らぬこと"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#060a08", fg: "#c8e0d0" });
  b.lamp("tz", [0, 3.0, 3.0], "#c8e0d0", 0.09, 6, true);
  b.lamp("tz", [0, 3.0, 7.0], "#c8e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tz-hito", [0.0, 0, 8.4], { ...fig, cloth: "#010302", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tz-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
