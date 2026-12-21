import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** コインランドリー（x=-3〜3, z=0〜10）。乾燥機の列 kansou, 洗濯機 sentaku, 折りたたみ台 tatami, 両替機 ryougae, 自動ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d8");
  const wall = b.mat("#e0e8e8");
  const ceil = b.mat("#808888");
  b.room("sg", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030404"), { locked: true, interactive: false });
  b.register("kansou", b.box("kansou", [2.0, 1.6, 0.8], [-2.0, 0.8, 3], b.mat("#c0c8c8")));
  b.register("sentaku", b.box("sentaku", [2.0, 1.0, 0.8], [2.0, 0.5, 5], b.mat("#b0b8b8")));
  b.register("tatami", b.box("tatami", [1.6, 0.9, 0.8], [-1.5, 0.45, 7], b.mat("#d0d0c0")));
  b.register("ryougae", b.box("ryougae", [0.6, 1.4, 0.5], [2.6, 0.7, 8.5], b.mat("#6080a0")));
  b.sign("sg-s", ["店内", "二十四時間営業　（無人　防犯カメラ作動中）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#306878", fg: "#e0ffff" });
  b.lamp("sg", [0, 2.5999999999999996, 3.0], "#f0ffff", 0.09, 6, true);
  b.lamp("sg", [0, 2.5999999999999996, 7.0], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 8.6], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
