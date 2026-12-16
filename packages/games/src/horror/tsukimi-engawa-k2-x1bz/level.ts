import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い日本家屋の縁側（x=-2.5〜2.5, z=0〜11）。団子の三方 dango, すすき susuki, 縁の下の格子 koushi, 座布団 zabuton, 座敷の障子 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#9a8a68");
  const ceil = b.mat("#403418");
  b.room("tm", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020301"), { locked: true, interactive: false });
  b.register("dango", b.box("dango", [0.5, 0.3, 0.5], [-1.0, 0.5, 3], b.mat("#f0f0e0")));
  b.register("susuki", b.box("susuki", [0.3, 1.4, 0.3], [1.8, 0.7, 5], b.mat("#d0c090")));
  b.register("koushi", b.box("koushi", [1.6, 0.5, 0.1], [0.0, 0.25, 7.5], b.mat("#2a1a08")));
  b.register("zabuton", b.box("zabuton", [0.8, 0.1, 0.8], [-1.5, 0.05, 9], b.mat("#803020")));
  b.sign("tm-s", ["縁側", "お月見　団子は　十五個"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#4a3820", fg: "#ffeec0" });
  b.lamp("tm", [0, 2.4, 3.3], "#e8f0ff", 0.09, 6, true);
  b.lamp("tm", [0, 2.4, 7.699999999999999], "#e8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tm-hito", [0.0, 0, 9.6], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tm-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
