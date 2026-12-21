import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ゴルフ練習場の打席棟（x=-3〜3, z=0〜10）。球数カウンタ counter, 打席のマット dama, ボール供給機 kyokyu, ネット窓 netto, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c3828");
  const wall = b.mat("#506448");
  const ceil = b.mat("#384830");
  b.room("gr", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#141c10"), { locked: true, interactive: false });
  b.register("counter", b.box("counter", [0.6, 0.3, 0.1], [-2.9, 1.6, 4], b.mat("#e03010")));
  b.register("dama", b.box("dama", [1.4, 0.05, 1.0], [0, 0.03, 5], b.mat("#20a030")));
  b.register("kyokyu", b.box("kyokyu", [0.6, 1.2, 0.6], [2.5, 0.6, 6.5], b.mat("#c8c8c0")));
  b.register("netto", b.box("netto", [4.0, 1.4, 0.05], [0, 1.6, 9.85], b.mat("#182818")));
  b.sign("gr-s", ["閉場　二十二時", "打ち残し　禁止"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#105020", fg: "#ffffff" });
  b.lamp("gr", [0, 2.4, 3], "#f0f0d0", 0.12, 6, true);
  b.lamp("gr", [0, 2.4, 7], "#e8e8c8", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("uchite", [2.2, 0, 8], { ...fig, cloth: "#202820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tamaotoko", [0, 0, 9.3], { ...fig, cloth: "#0c1008", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
