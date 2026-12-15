import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海水浴場の監視塔内の小部屋（x=-2〜2, z=0〜9）。双眼鏡 sougankyo, 無線機 musenki, 救命浮き輪 ukiwa, 日誌 nisshi, 階段扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09478");
  const wall = b.mat("#b0a488");
  const ceil = b.mat("#605848");
  b.room("kn", [0, 0, 4.5], 4, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020406"), { locked: true, interactive: false });
  b.register("sougankyo", b.box("sougankyo", [0.4, 0.3, 0.3], [-1.4, 1.1, 2.5], b.mat("#303438")));
  b.register("musenki", b.box("musenki", [0.5, 0.3, 0.3], [1.4, 1.0, 4], b.mat("#505850")));
  b.register("ukiwa", b.box("ukiwa", [0.6, 0.6, 0.15], [-1.8, 1.2, 6], b.mat("#d04030")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.05, 0.3], [1.2, 0.9, 7.5], b.mat("#c8b890")));
  b.sign("kn-s", ["監視塔", "遊泳終了　十八時　遊泳者の　残留なし"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#306080", fg: "#e8f4ff" });
  b.lamp("kn", [0, 2.1999999999999997, 2.6999999999999997], "#c8e0ff", 0.09, 6, true);
  b.lamp("kn", [0, 2.1999999999999997, 6.3], "#c8e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kn-hito", [0.0, 0, 7.8], { ...fig, cloth: "#06080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kn-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
