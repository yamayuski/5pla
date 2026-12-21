import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 釣り堀の管理小屋（x=-2.5〜2.5, z=0〜10）。釣果記録 chouka、生簀の窓 isu-mado、貸し竿の棚 saodana、バケツ bakketsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4c4c40");
  const wall = b.mat("#6c6c5c");
  const ceil = b.mat("#34342a");
  b.room("tb", [0, 0, 5.0], 5, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101008"), { locked: true, interactive: false });
  b.register("chouka", b.box("chouka", [0.5, 0.04, 0.4], [-1.8, 0.95, 3], b.mat("#e8e0c8")));
  b.register("isu-mado", b.box("isu-mado", [2.4, 1.0, 0.1], [0, 1.5, 9.8], b.mat("#203840")));
  b.register("saodana", b.box("saodana", [0.4, 1.6, 1.6], [2.3, 0.8, 5], b.mat("#6a5030")));
  b.register("bakketsu", b.box("bakketsu", [0.4, 0.4, 0.4], [-2.0, 0.2, 6.5], b.mat("#3070a0")));
  b.sign("tb-s", ["管理小屋", "本日の釣果　お持ち帰り可"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#3070a0", fg: "#ffffff" });
  b.lamp("tb", [0, 2.1999999999999997, 3.0], "#d8e0b8", 0.09, 6, true);
  b.lamp("tb", [0, 2.1999999999999997, 7.0], "#d8e0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuribito", [1.6, 0, 8.6], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tsuribito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
