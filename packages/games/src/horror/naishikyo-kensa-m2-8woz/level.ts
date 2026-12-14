import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院の内視鏡検査室（x=-3〜3, z=0〜10）。モニター monita, 検査台 daiza, 薬品棚 kusuri, 洗浄機 senjoki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d8");
  const wall = b.mat("#e0e8e8");
  const ceil = b.mat("#8a9494");
  b.room("nk", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050606"), { locked: true, interactive: false });
  b.register("monita", b.box("monita", [1.0, 0.7, 0.1], [-1.5, 1.4, 3], b.mat("#101820")));
  b.register("daiza", b.box("daiza", [0.9, 0.6, 2.0], [1.5, 0.3, 5], b.mat("#a8b8b8")));
  b.register("kusuri", b.box("kusuri", [1.4, 1.8, 0.4], [-2.5, 0.9, 7.5], b.mat("#c0c8c8")));
  b.register("senjoki", b.box("senjoki", [0.8, 1.0, 0.6], [2.4, 0.5, 8.5], b.mat("#808c8c")));
  b.sign("nk-s", ["検査室", "検査中　（入室はご遠慮ください）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#406060", fg: "#e0fff8" });
  b.lamp("nk", [0, 2.5999999999999996, 3.0], "#e8fff8", 0.09, 6, true);
  b.lamp("nk", [0, 2.5999999999999996, 7.0], "#e8fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nk-hito", [0.0, 0, 9.0], { ...fig, cloth: "#0a0c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
