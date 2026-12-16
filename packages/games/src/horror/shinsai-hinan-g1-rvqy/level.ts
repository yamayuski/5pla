import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 避難所の体育館（x=-4〜4, z=0〜16）。毛布の列 moufu, 名簿の机 meibo, 備蓄の箱 bichiku, 給水所 kyuusui, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09888");
  const wall = b.mat("#b0a898");
  const ceil = b.mat("#504a40");
  b.room("sh", [0, 0, 8.0], 8, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("moufu", b.box("moufu", [1.6, 0.3, 2.0], [-2.5, 0.15, 4], b.mat("#608090")));
  b.register("meibo", b.box("meibo", [1.0, 0.9, 0.5], [2.5, 0.45, 6], b.mat("#a0a090")));
  b.register("bichiku", b.box("bichiku", [0.8, 0.6, 0.8], [-3.0, 0.3, 10], b.mat("#c0a060")));
  b.register("kyuusui", b.box("kyuusui", [0.6, 1.0, 0.6], [2.8, 0.5, 13], b.mat("#4080c0")));
  b.sign("sh-s", ["体育館", "避難者名簿　（入口で　ご記入ください）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#406040", fg: "#f0fff0" });
  b.lamp("sh", [0, 4.8, 4.8], "#e0e0d0", 0.09, 6, true);
  b.lamp("sh", [0, 4.8, 11.2], "#e0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 14.6], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
