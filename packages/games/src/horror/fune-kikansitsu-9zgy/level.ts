import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貨物船の機関室（x=-3〜3, z=0〜12）。主機関 shikikan、当直表 touchoku、計器盤 keiki、油さし abura、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a504a");
  const wall = b.mat("#686e68");
  const ceil = b.mat("#303430");
  b.room("fk", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0e0c"), { locked: true, interactive: false });
  b.register("shikikan", b.box("shikikan", [2.0, 1.8, 3.0], [-1.6, 0.9, 5], b.mat("#506050")));
  b.register("touchoku", b.box("touchoku", [0.5, 0.6, 0.04], [2.9, 1.5, 3], b.mat("#e0d8c0")));
  b.register("keiki", b.box("keiki", [0.8, 1.0, 0.4], [2.4, 0.5, 6], b.mat("#304040")));
  b.register("abura", b.box("abura", [0.3, 0.3, 0.3], [2.4, 0.15, 9], b.mat("#a08020")));
  b.sign("fk-s", ["機関室", "当直　一名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c08020", fg: "#201008" });
  b.lamp("fk", [0, 3.0, 3.5999999999999996], "#e0d0a0", 0.09, 6, true);
  b.lamp("fk", [0, 3.0, 8.399999999999999], "#e0d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kikanshi", [-0.4, 0, 10.4], { ...fig, cloth: "#304030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kikanshi2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
