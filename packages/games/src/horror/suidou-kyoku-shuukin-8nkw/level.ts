import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い団地の地下メーター室（x=-3〜3, z=0〜13）。水道メーター meter, 検針票 kenshin, バルブ valve, 配管 haikan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a58");
  const wall = b.mat("#5a6a68");
  const ceil = b.mat("#1a2422");
  b.room("sd", [0, 0, 6.5], 6, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040808"), { locked: true, interactive: false });
  b.register("meter", b.box("meter", [0.4, 0.4, 0.15], [-2.9, 1.4, 3.5], b.mat("#c0d0d0")));
  b.register("kenshin", b.box("kenshin", [0.3, 0.04, 0.2], [2.3, 0.9, 5.5], b.mat("#e0e0d0")));
  b.register("valve", b.box("valve", [0.4, 0.4, 0.15], [-2.3, 0.9, 9], b.mat("#c03030")));
  b.register("haikan", b.box("haikan", [0.2, 0.2, 5.0], [2.7, 1.8, 10], b.mat("#808c88")));
  b.sign("sd-s", ["メーター室", "検針完了　未"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#243230", fg: "#d8fff0" });
  b.lamp("sd", [0, 2.4, 3.9], "#c0f0e0", 0.09, 6, true);
  b.lamp("sd", [0, 2.4, 9.1], "#c0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("suidou-hito", [1.7, 0, 10.4], { ...fig, cloth: "#0c1412", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("suidou-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
