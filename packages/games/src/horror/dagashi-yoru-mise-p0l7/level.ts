import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駄菓子屋の店と奥の間（x=-3〜3, z=0〜12）。ガチャ gacha、お菓子の棚 okashi、レジ台 reji2、奥の襖 fusuma、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a28");
  const wall = b.mat("#b8a078");
  const ceil = b.mat("#a08860");
  b.room("dg", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#382818"), { locked: true, interactive: false });
  b.register("gacha", b.cylinder("gacha", 0.3, 0.8, [-2.4, 0.8, 3.5], b.mat("#c84040")));
  b.register("okashi", b.box("okashi", [1.8, 1.2, 0.5], [2.4, 0.6, 5.5], b.mat("#d0a860")));
  b.register("reji2", b.box("reji2", [1.0, 0.9, 0.6], [-2.0, 0.45, 8], b.mat("#584028")));
  b.register("fusuma", b.box("fusuma", [1.4, 2.0, 0.08], [0, 1.0, 11.9], b.mat("#e0d8b8")));
  b.sign("dg-s", ["駄菓子", "一個　十円"], [0.8, 0.4], [2.95, 2.1, 8.5], -Math.PI / 2, { bg: "#c83030", fg: "#fff8d0" });
  b.lamp("dg", [0, 2.4, 4], "#ffd890", 0.16, 6, true);
  b.lamp("dg", [0, 2.4, 9], "#ffc880", 0.14, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo2", [1.8, 0, 8.5], { ...fig, cloth: "#c0a888", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("baasan", [0, 0, 11.0], { ...fig, cloth: "#d8d0c8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
