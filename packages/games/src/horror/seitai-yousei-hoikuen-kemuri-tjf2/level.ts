import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 斎場の裏の控室と炉前（x=-3〜3, z=0〜12）。予約表 yoyaku, 炉の扉 robira, 座布団 zabuton, 線香立て senkou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4848");
  const wall = b.mat("#5a5858");
  const ceil = b.mat("#1c1a1a");
  b.room("sy", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("yoyaku", b.box("yoyaku", [0.5, 0.4, 0.04], [-2.9, 1.5, 3], b.mat("#e0d8c8")));
  b.register("robira", b.box("robira", [1.2, 1.2, 0.2], [1.8, 0.8, 5], b.mat("#505050")));
  b.register("zabuton", b.box("zabuton", [0.5, 0.1, 0.5], [-2.2, 0.05, 8.5], b.mat("#605860")));
  b.register("senkou", b.box("senkou", [0.3, 0.3, 0.3], [2.4, 0.9, 10.2], b.mat("#807870")));
  b.sign("sy-s", ["控室", "本日の予約　なし"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c2828", fg: "#f0e8e0" });
  b.lamp("sy", [0, 2.8, 3.5999999999999996], "#e8e0d8", 0.09, 6, true);
  b.lamp("sy", [0, 2.8, 8.399999999999999], "#e8e0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yakiba-hito", [-1.7, 0, 9.6], { ...fig, cloth: "#0c0a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yakiba-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
