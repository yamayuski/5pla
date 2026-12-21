import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の和室（x=-3〜3, z=0〜11）。かるた札 fuda, 読み札の箱 hako3, 座布団 zabuton, 屏風 byobu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a8a68");
  const wall = b.mat("#c8b890");
  const ceil = b.mat("#6a5a3c");
  b.room("kr", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1608"), { locked: true, interactive: false });
  b.register("fuda", b.box("fuda", [1.6, 0.05, 1.2], [-1.2, 0.03, 4], b.mat("#d8d0a8")));
  b.register("hako3", b.box("hako3", [0.5, 0.3, 0.4], [2.3, 0.15, 3.5], b.mat("#4a3020")));
  b.register("zabuton", b.box("zabuton", [0.6, 0.1, 0.6], [-2.2, 0.05, 7], b.mat("#703030")));
  b.register("byobu", b.box("byobu", [1.8, 1.6, 0.1], [2.0, 0.8, 8.5], b.mat("#a08850")));
  b.sign("kr-s", ["和室", "使用後は札を箱へ戻すこと"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#6a4a2a", fg: "#fff8e0" });
  b.lamp("kr", [0, 2.5999999999999996, 3.3], "#ffe8b0", 0.09, 6, true);
  b.lamp("kr", [0, 2.5999999999999996, 7.699999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yomite", [1.4, 0, 9.4], { ...fig, cloth: "#403848", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yomite2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
