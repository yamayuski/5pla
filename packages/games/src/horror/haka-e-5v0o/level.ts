import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 寺の墓地の一角（x=-3〜3, z=0〜14）。水桶 oke, 家の墓石 haka, 線香立て senko, 卒塔婆 toba, 山門への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5048");
  const wall = b.mat("#383c36");
  const ceil = b.mat("#161814");
  b.room("hk", [0, 0, 7.0], 6, 14, 6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("oke", b.box("oke", [0.4, 0.3, 0.4], [-1.2, 0.15, 3], b.mat("#6a5a44")));
  b.register("haka", b.box("haka", [1.0, 1.2, 0.5], [0.5, 0.6, 6], b.mat("#808078")));
  b.register("senko", b.box("senko", [0.3, 0.3, 0.3], [-1.6, 0.15, 8], b.mat("#505048")));
  b.register("toba", b.box("toba", [0.15, 2.0, 0.05], [2.0, 1.0, 10], b.mat("#c0b090")));
  b.sign("hk-s", ["墓地", "盆の水は　持ち帰るな"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#161814", fg: "#c8d8c0" });
  b.lamp("hk", [0, 5.8, 4.2], "#c8d8c0", 0.09, 6, true);
  b.lamp("hk", [0, 5.8, 9.799999999999999], "#c8d8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 12.2], { ...fig, cloth: "#080806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
