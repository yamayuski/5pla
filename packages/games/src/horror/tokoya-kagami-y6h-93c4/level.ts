import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町の床屋（x=-2.5〜2.5, z=0〜10）。三面鏡 kagami, 理容椅子 isu, 洗髪台 senpatsu, サインポール pole, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a5a");
  const wall = b.mat("#8a7a68");
  const ceil = b.mat("#3a3028");
  b.room("tk", [0, 0, 5.0], 5, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050505"), { locked: true, interactive: false });
  b.register("kagami", b.box("kagami", [1.6, 1.4, 0.1], [-1.6, 1.4, 2.5], b.mat("#a0b0b8")));
  b.register("isu", b.box("isu", [0.8, 1.0, 0.8], [1.4, 0.5, 4.5], b.mat("#702020")));
  b.register("senpatsu", b.box("senpatsu", [0.9, 0.9, 0.6], [-1.8, 0.45, 6.5], b.mat("#d0d0d0")));
  b.register("pole", b.box("pole", [0.3, 1.6, 0.3], [1.9, 0.8, 8.5], b.mat("#c03030")));
  b.sign("tk-s", ["理容室", "本日の　受付は　終了しました"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#503030", fg: "#f8e0d0" });
  b.lamp("tk", [0, 2.5999999999999996, 3.0], "#fff0d0", 0.09, 6, true);
  b.lamp("tk", [0, 2.5999999999999996, 7.0], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0a0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
