import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の教室（x=-3〜3, z=0〜10）。教卓 kyoutaku, 受験者の机 tsukue, 黒板の時間割 kokuban, 時計 tokei, 後方の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b898");
  const wall = b.mat("#d0c8a8");
  const ceil = b.mat("#5a5040");
  b.room("sk", [0, 0, 5.0], 6, 10, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("kyoutaku", b.box("kyoutaku", [1.2, 0.9, 0.6], [0, 0.45, 1.5], b.mat("#8a6a40")));
  b.register("tsukue", b.box("tsukue", [0.6, 0.7, 0.5], [0, 0.35, 6], b.mat("#a08050")));
  b.register("kokuban", b.box("kokuban", [2.5, 1.2, 0.1], [0, 1.8, 0.1], b.mat("#204030")));
  b.register("tokei", b.box("tokei", [0.4, 0.4, 0.1], [2.9, 2.6, 5], b.mat("#f0f0e0")));
  b.sign("sk-s", ["追試験", "試験中　途中退出不可　（終了　二十一時）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#202020", fg: "#f0f0e8" });
  b.lamp("sk", [0, 3.0, 3.0], "#fff8e0", 0.09, 6, true);
  b.lamp("sk", [0, 3.0, 7.0], "#fff8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 7.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
