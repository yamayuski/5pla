import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 溜池の釣り小屋（x=-3〜3, z=0〜12）。釣り竿 tsurizao, クーラー cooler, ランタン lantern2, 魚籠 biku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#384840");
  const wall = b.mat("#506058");
  const ceil = b.mat("#1c2820");
  b.room("ti", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050a08"), { locked: true, interactive: false });
  b.register("tsurizao", b.box("tsurizao", [0.1, 1.8, 0.1], [-2.6, 0.9, 3], b.mat("#604830")));
  b.register("cooler", b.box("cooler", [0.8, 0.5, 0.5], [2.4, 0.25, 4.5], b.mat("#3060a0")));
  b.register("lantern2", b.box("lantern2", [0.3, 0.4, 0.3], [-2.4, 0.2, 7.5], b.mat("#d0b060")));
  b.register("biku", b.box("biku", [0.4, 0.4, 0.4], [2.5, 0.2, 9], b.mat("#806040")));
  b.sign("ti-s", ["釣り小屋", "夜釣り　禁止　水難事故多発"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#204030", fg: "#e0fff0" });
  b.lamp("ti", [0, 2.4, 3.5999999999999996], "#b0e0c0", 0.09, 6, true);
  b.lamp("ti", [0, 2.4, 8.399999999999999], "#b0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ukabu-atama", [1.6, 0, 9.6], { ...fig, cloth: "#101a18", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ukabu-atama2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
