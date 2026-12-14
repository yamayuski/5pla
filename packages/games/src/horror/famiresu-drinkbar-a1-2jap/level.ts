import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 深夜のファミレス（x=-4〜4, z=0〜14）。ドリンクバー drink, テーブル席 seat, 呼び出しボタン button, レジ reji, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b8a0");
  const wall = b.mat("#d8c8b0");
  const ceil = b.mat("#706050");
  b.room("fr", [0, 0, 7.0], 8, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("drink", b.box("drink", [2.0, 1.2, 0.6], [-3.0, 0.6, 3], b.mat("#d0d0d0")));
  b.register("seat", b.box("seat", [1.6, 0.8, 0.8], [1.5, 0.4, 6], b.mat("#a06040")));
  b.register("button", b.box("button", [0.1, 0.05, 0.1], [1.5, 0.82, 6.2], b.mat("#e0e0e0")));
  b.register("reji", b.box("reji", [1.0, 1.0, 0.6], [-2.5, 0.5, 11], b.mat("#505860")));
  b.sign("fr-s", ["ファミレス", "ご注文は　お済みですか？　（深夜営業）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#a08868", fg: "#fff4d8" });
  b.lamp("fr", [0, 3.0, 4.2], "#fff0d0", 0.09, 6, true);
  b.lamp("fr", [0, 3.0, 9.799999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fr-hito", [3.0, 0, 11.5], { ...fig, cloth: "#0c0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fr-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
