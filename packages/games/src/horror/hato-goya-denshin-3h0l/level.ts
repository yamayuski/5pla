import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 丘の上の古い鳩舎（x=-3〜3, z=0〜11）。止まり木 tomari, 足環帳 ashiwa, 餌箱 esa, 通信筒 tsuushin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6050");
  const wall = b.mat("#7a705c");
  const ceil = b.mat("#2a2418");
  b.room("hg", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("tomari", b.box("tomari", [2.0, 0.1, 0.3], [-2.3, 1.4, 3], b.mat("#806040")));
  b.register("ashiwa", b.box("ashiwa", [0.4, 0.05, 0.3], [2.4, 0.9, 4.8], b.mat("#d0c8a8")));
  b.register("esa", b.box("esa", [0.6, 0.3, 0.4], [-2.4, 0.15, 7], b.mat("#908060")));
  b.register("tsuushin", b.box("tsuushin", [0.1, 0.1, 0.3], [2.5, 1.2, 9], b.mat("#b0b0a8")));
  b.sign("hg-s", ["鳩舎", "本日の帰還　三十二羽"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403828", fg: "#f4ecd0" });
  b.lamp("hg", [0, 2.3, 3.3], "#e8dcb8", 0.09, 6, true);
  b.lamp("hg", [0, 2.3, 7.699999999999999], "#e8dcb8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hato-hito", [-1.6, 0, 8.8], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hato-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
