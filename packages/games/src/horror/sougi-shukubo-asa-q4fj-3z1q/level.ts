import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山寺の宿坊の廊下と本堂（x=-3〜3, z=0〜13）。布団 futon, 木魚 mokugyo, 鐘 kane, 位牌 ihai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3c30");
  const wall = b.mat("#5a4a3a");
  const ceil = b.mat("#1c140c");
  b.room("sb", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060402"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.0, 0.15, 1.8], [-2.0, 0.08, 3.5], b.mat("#a0a0a8")));
  b.register("mokugyo", b.box("mokugyo", [0.4, 0.3, 0.4], [2.3, 0.5, 5.5], b.mat("#a05030")));
  b.register("kane", b.box("kane", [0.5, 0.7, 0.5], [-2.3, 1.2, 9], b.mat("#907030")));
  b.register("ihai", b.box("ihai", [0.4, 0.6, 0.1], [2.6, 1.0, 10.8], b.mat("#202020")));
  b.sign("sb-s", ["宿坊の廊下", "起床　午前四時"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#2c2018", fg: "#ffe8c8" });
  b.lamp("sb", [0, 3.0, 3.9], "#ffd8a0", 0.09, 6, true);
  b.lamp("sb", [0, 3.0, 9.1], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shukubo-hito", [-1.7, 0, 10.6], { ...fig, cloth: "#100c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shukubo-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
