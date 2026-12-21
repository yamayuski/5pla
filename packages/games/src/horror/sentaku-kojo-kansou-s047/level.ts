import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院リネンの洗濯工場（x=-3〜3, z=0〜13）。乾燥機 kansouki, シーツの山 sheets, 名札箱 nafuda, 洗濯槽 sentaku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6068");
  const wall = b.mat("#6a7078");
  const ceil = b.mat("#20262a");
  b.room("sl", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060808"), { locked: true, interactive: false });
  b.register("kansouki", b.box("kansouki", [1.2, 1.4, 1.0], [-1.8, 0.7, 3.5], b.mat("#c8c8c8")));
  b.register("sheets", b.box("sheets", [1.0, 0.8, 0.8], [2.2, 0.4, 5.5], b.mat("#f0f0f0")));
  b.register("nafuda", b.box("nafuda", [0.4, 0.2, 0.3], [-2.4, 0.9, 9], b.mat("#c0c0b8")));
  b.register("sentaku", b.box("sentaku", [1.4, 1.4, 1.0], [2.0, 0.7, 10.8], b.mat("#a0b0b8")));
  b.sign("sl-s", ["洗濯工場", "本日の処理　二トン"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#2c3438", fg: "#e8f8ff" });
  b.lamp("sl", [0, 3.1999999999999997, 3.9], "#e0f0ff", 0.09, 6, true);
  b.lamp("sl", [0, 3.1999999999999997, 9.1], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sentaku-hito", [-1.7, 0, 10.8], { ...fig, cloth: "#0c1014", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sentaku-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
