import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜明け前の竹藪と番小屋（x=-3〜3, z=0〜12）。鍬 kuwa, 筍籠 kago, 掘り穴 ana, 竹の根 take, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4c30");
  const wall = b.mat("#4a5a3a");
  const ceil = b.mat("#161c10");
  b.room("tk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040604"), { locked: true, interactive: false });
  b.register("kuwa", b.box("kuwa", [0.2, 1.2, 0.3], [-2.4, 0.6, 3], b.mat("#807860")));
  b.register("kago", b.box("kago", [0.6, 0.5, 0.6], [2.3, 0.25, 5], b.mat("#a08850")));
  b.register("ana", b.box("ana", [1.0, 0.1, 1.0], [-2.0, 0.05, 7.5], b.mat("#201810")));
  b.register("take", b.box("take", [0.2, 2.6, 0.2], [2.7, 1.3, 9.5], b.mat("#608050")));
  b.sign("tk-s", ["番小屋", "本日の収穫　筍十八本"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#28341c", fg: "#e8ffd0" });
  b.lamp("tk", [0, 2.8, 3.5999999999999996], "#c8e8b0", 0.09, 6, true);
  b.lamp("tk", [0, 2.8, 8.399999999999999], "#c8e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("take-hito", [1.8, 0, 9.4], { ...fig, cloth: "#0c140a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("take-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
