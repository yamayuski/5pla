import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の和室（x=-3〜3, z=0〜10）。座布団の列 zabuton, 茶器 chaki, 議事録 gijiroku, 掛け軸 kakejiku, 玄関の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09070");
  const wall = b.mat("#c0b090");
  const ceil = b.mat("#605030");
  b.room("km", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("zabuton", b.box("zabuton", [1.6, 0.1, 0.6], [-1.0, 0.08, 3.0], b.mat("#704030")));
  b.register("chaki", b.box("chaki", [0.5, 0.3, 0.4], [1.0, 0.2, 5.0], b.mat("#c0c0a0")));
  b.register("gijiroku", b.box("gijiroku", [0.4, 0.1, 0.3], [-1.8, 0.1, 7.0], b.mat("#e0e0d0")));
  b.register("kakejiku", b.box("kakejiku", [0.7, 1.4, 0.05], [2.9, 1.5, 8.0], b.mat("#c0b090")));
  b.sign("km-s", ["町内会", "本日の出席　十二名　（欠席なし）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#503020", fg: "#f0e0c0" });
  b.lamp("km", [0, 2.4, 3.0], "#ffe0b0", 0.09, 6, true);
  b.lamp("km", [0, 2.4, 7.0], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [0.0, 0, 8.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
