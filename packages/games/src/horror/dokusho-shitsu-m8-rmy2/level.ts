import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の和室（x=-3〜3, z=0〜10）。将棋盤 shougi, 座布団 zabuton, 床の間 tokonoma, 時計 tokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89870");
  const wall = b.mat("#b8a880");
  const ceil = b.mat("#4a3a20");
  b.room("dk", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("shougi", b.box("shougi", [0.5, 0.2, 0.5], [-1.0, 0.3, 3], b.mat("#c8a860")));
  b.register("zabuton", b.box("zabuton", [1.0, 0.1, 1.0], [1.0, 0.05, 5], b.mat("#506040")));
  b.register("tokonoma", b.box("tokonoma", [1.6, 1.8, 0.3], [-2.5, 0.9, 7], b.mat("#403020")));
  b.register("tokei", b.box("tokei", [0.4, 0.4, 0.05], [2.9, 2.0, 8], b.mat("#d8d0c0")));
  b.sign("dk-s", ["和室", "将棋教室　夜の　自主練習　（鍵は　各自で閉めること）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#403820", fg: "#f8ecc0" });
  b.lamp("dk", [0, 2.4, 3.0], "#f0e0b0", 0.09, 6, true);
  b.lamp("dk", [0, 2.4, 7.0], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dk-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0a0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
