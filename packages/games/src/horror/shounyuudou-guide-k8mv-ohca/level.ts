import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 観光鍾乳洞の奥の広間（x=-3〜3, z=0〜14）。石筍 sekijun, 順路看板 junro, ヘルメット棚 helmet, 地底湖の柵 saku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4048");
  const wall = b.mat("#4a5058");
  const ceil = b.mat("#12161a");
  b.room("sn", [0, 0, 7.0], 6, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040608"), { locked: true, interactive: false });
  b.register("sekijun", b.box("sekijun", [0.5, 1.2, 0.5], [-2.0, 0.6, 3.5], b.mat("#808890")));
  b.register("junro", b.box("junro", [0.6, 0.5, 0.05], [2.9, 1.4, 6], b.mat("#e0e0d0")));
  b.register("helmet", b.box("helmet", [0.8, 0.4, 0.4], [-2.4, 1.2, 9], b.mat("#d0b030")));
  b.register("saku", b.box("saku", [1.4, 0.9, 0.08], [2.0, 0.45, 11], b.mat("#606870")));
  b.sign("sn-s", ["洞内案内所", "本日のツアー客　十二名"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#20282c", fg: "#d8f0ff" });
  b.lamp("sn", [0, 3.4, 4.2], "#a8c8e0", 0.09, 6, true);
  b.lamp("sn", [0, 3.4, 9.799999999999999], "#a8c8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dou-hito", [-1.8, 0, 11.6], { ...fig, cloth: "#0c1014", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dou-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
