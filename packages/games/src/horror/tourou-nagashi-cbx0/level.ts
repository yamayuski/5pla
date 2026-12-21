import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川岸の仮設テント（x=-3〜3, z=0〜12）。灯籠の山 tourou2, 名簿 meibo, 回収袋 fukuro2, 提灯 chouchin2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303c48");
  const wall = b.mat("#202c38");
  const ceil = b.mat("#141c24");
  b.room("tn", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("tourou2", b.box("tourou2", [1.0, 0.8, 1.0], [-2.0, 0.4, 3.5], b.mat("#c0b090")));
  b.register("meibo", b.box("meibo", [0.4, 0.05, 0.3], [2.5, 0.95, 5], b.mat("#d8d0b0")));
  b.register("fukuro2", b.box("fukuro2", [0.6, 0.6, 0.5], [-2.4, 0.3, 8], b.mat("#506050")));
  b.register("chouchin2", b.box("chouchin2", [0.3, 0.4, 0.3], [2.5, 1.8, 9.5], b.mat("#d06040")));
  b.sign("tn-s", ["テント", "灯籠流し　回収中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304060", fg: "#e8f0ff" });
  b.lamp("tn", [0, 2.8, 3.5999999999999996], "#ffc880", 0.09, 6, true);
  b.lamp("tn", [0, 2.8, 8.399999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kawa-onna", [1.6, 0, 9.6], { ...fig, cloth: "#c8c8d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kawa-onna2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
