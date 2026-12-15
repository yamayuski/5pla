import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜行バスの車内通路（x=-1.5〜1.5, z=0〜14）。運転席 untenseki, 座席 zaseki, 補助席 hojo, 荷物棚 nimotsu, 後部非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#384050");
  const wall = b.mat("#485060");
  const ceil = b.mat("#202830");
  b.room("cb", [0, 0, 7.0], 3, 14, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020204"), { locked: true, interactive: false });
  b.register("untenseki", b.box("untenseki", [0.9, 1.0, 0.5], [0, 0.5, 1.5], b.mat("#202428")));
  b.register("zaseki", b.box("zaseki", [0.5, 1.0, 0.5], [-1.0, 0.5, 5], b.mat("#404878")));
  b.register("hojo", b.box("hojo", [0.4, 0.5, 0.4], [0.2, 0.25, 8], b.mat("#605040")));
  b.register("nimotsu", b.box("nimotsu", [0.6, 0.3, 2.0], [1.1, 1.8, 10], b.mat("#303038")));
  b.sign("cb-s", ["車内", "次は　サービスエリア　ご乗車の際は　お荷物にご注意を"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#304868", fg: "#e0f0ff" });
  b.lamp("cb", [0, 2.0, 4.2], "#a0b0d0", 0.09, 6, true);
  b.lamp("cb", [0, 2.0, 9.799999999999999], "#a0b0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cb-hito", [0.0, 0, 12.4], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cb-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
