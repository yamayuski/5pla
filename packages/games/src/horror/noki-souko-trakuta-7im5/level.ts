import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 農機倉庫（x=-3〜3, z=0〜12）。トラクター torakuta, 工具棚 kougu, 燃料缶 nenryo, 整備日誌 nisshi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a50");
  const wall = b.mat("#6a6a5e");
  const ceil = b.mat("#26261e");
  b.room("ns", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("torakuta", b.box("torakuta", [1.6, 1.4, 2.4], [-1.6, 0.7, 4], b.mat("#a03020")));
  b.register("kougu", b.box("kougu", [0.3, 1.6, 1.4], [2.8, 0.8, 5.5], b.mat("#606058")));
  b.register("nenryo", b.box("nenryo", [0.4, 0.5, 0.3], [-2.5, 0.25, 8], b.mat("#c04020")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.05, 0.3], [2.4, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("ns-s", ["農機倉庫", "点検中　エンジン停止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#383830", fg: "#f0e8c0" });
  b.lamp("ns", [0, 3.0, 3.5999999999999996], "#e8e0a0", 0.09, 6, true);
  b.lamp("ns", [0, 3.0, 8.399999999999999], "#e8e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("noki-kage", [1.6, 0, 9.4], { ...fig, cloth: "#161410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("noki-kage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
