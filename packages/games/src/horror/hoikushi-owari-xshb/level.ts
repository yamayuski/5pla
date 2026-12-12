import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の保育園の遊戯室（x=-3〜3, z=0〜12）。名札掛け nafuda, 積み木棚 tsumiki, お昼寝布団 futon, 連絡帳 renraku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8a8");
  const wall = b.mat("#a08860");
  const ceil = b.mat("#c8b890");
  b.room("hk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("nafuda", b.box("nafuda", [1.6, 0.6, 0.1], [-2.2, 1.2, 3.5], b.mat("#e8c860")));
  b.register("tsumiki", b.box("tsumiki", [0.6, 1.0, 1.4], [2.6, 0.5, 4.5], b.mat("#c05040")));
  b.register("futon", b.box("futon", [1.2, 0.2, 1.8], [-2.0, 0.1, 7.5], b.mat("#e0b8c8")));
  b.register("renraku", b.box("renraku", [0.4, 0.05, 0.3], [2.4, 0.95, 9], b.mat("#f0e8d0")));
  b.sign("hk-s", ["遊戯室", "延長保育　〜十九時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#f0b040", fg: "#402010" });
  b.lamp("hk", [0, 2.8, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("hk", [0, 2.8, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sensei", [1.6, 0, 9.8], { ...fig, cloth: "#6a5a50", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sensei2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
