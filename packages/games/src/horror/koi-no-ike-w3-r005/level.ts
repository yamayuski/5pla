import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧家の日本庭園（x=-3〜3, z=0〜13）。池の縁 ike, 石灯籠 tourou, 飛び石 ishi, 鹿威し shishi, 母屋の縁側 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6850");
  const wall = b.mat("#485840");
  const ceil = b.mat("#101820");
  b.room("ki", [0, 0, 6.5], 6, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020406"), { locked: true, interactive: false });
  b.register("ike", b.box("ike", [3.0, 0.1, 3.0], [0.0, 0.05, 6], b.mat("#203840")));
  b.register("tourou", b.box("tourou", [0.4, 1.2, 0.4], [-2.4, 0.6, 3], b.mat("#808078")));
  b.register("ishi", b.box("ishi", [0.5, 0.1, 0.5], [1.5, 0.05, 9], b.mat("#909088")));
  b.register("shishi", b.box("shishi", [0.2, 0.6, 0.2], [2.5, 0.3, 10.5], b.mat("#a09060")));
  b.sign("ki-s", ["庭", "池の鯉　　九匹　　（毎日　数えること）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#304830", fg: "#f0fff0" });
  b.lamp("ki", [0, 3.4, 3.9], "#a0ffb0", 0.09, 6, true);
  b.lamp("ki", [0, 3.4, 9.1], "#a0ffb0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ki-hito", [0.0, 0, 11.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ki-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
