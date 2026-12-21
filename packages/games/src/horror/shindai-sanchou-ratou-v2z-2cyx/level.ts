import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂展望台（x=-3〜3, z=0〜12）。方位盤 houi, 双眼鏡 sougankyo, 山頂標識 hyoushiki, 防寒の毛布 moufu, 出口（下山口） exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a2a32");
  const wall = b.mat("#383840");
  const ceil = b.mat("#08080e");
  b.room("sd", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020208"), { locked: true, interactive: false });
  b.register("houi", b.box("houi", [1.0, 0.2, 1.0], [0, 0.1, 6], b.mat("#707078")));
  b.register("sougankyo", b.box("sougankyo", [0.4, 1.2, 0.3], [2.4, 0.6, 3], b.mat("#303038")));
  b.register("hyoushiki", b.box("hyoushiki", [0.3, 1.4, 0.1], [-2.4, 0.7, 9], b.mat("#c8b890")));
  b.register("moufu", b.box("moufu", [0.8, 0.1, 0.6], [-2.4, 0.1, 3], b.mat("#c04040")));
  b.sign("sd-s", ["山頂", "日の出　五時四十分　（まだ）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#18181e", fg: "#c8d0ff" });
  b.lamp("sd", [0, 3.8, 3.5999999999999996], "#a0b0ff", 0.09, 6, true);
  b.lamp("sd", [0, 3.8, 8.399999999999999], "#a0b0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sd-hito", [0.0, 0, 9.5], { ...fig, cloth: "#08080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sd-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
