import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工場地下のボイラー室（x=-3〜3, z=0〜12）。ボイラー boiler, 圧力計 atsuryoku, バルブ barubu, 石炭箱 sekitan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5048");
  const wall = b.mat("#6a6058");
  const ceil = b.mat("#2a2420");
  b.room("bk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030202"), { locked: true, interactive: false });
  b.register("boiler", b.box("boiler", [1.8, 1.8, 1.4], [-1.8, 0.9, 3.5], b.mat("#383030")));
  b.register("atsuryoku", b.box("atsuryoku", [0.4, 0.4, 0.1], [2.9, 1.5, 5], b.mat("#d0c8b0")));
  b.register("barubu", b.box("barubu", [0.4, 0.4, 0.4], [1.5, 0.8, 7.5], b.mat("#a08040")));
  b.register("sekitan", b.box("sekitan", [1.0, 0.6, 1.0], [-2.2, 0.3, 9.5], b.mat("#181818")));
  b.sign("bk-s", ["ボイラー室", "缶の火を　絶やさないこと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#402818", fg: "#ffc080" });
  b.lamp("bk", [0, 2.8, 3.5999999999999996], "#ffb060", 0.09, 6, true);
  b.lamp("bk", [0, 2.8, 8.399999999999999], "#ffb060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bk-hito", [0.0, 0, 10.8], { ...fig, cloth: "#0a0604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
