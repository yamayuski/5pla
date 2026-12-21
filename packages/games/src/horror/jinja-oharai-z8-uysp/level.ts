import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 国道沿いのコンビニ店内（x=-3〜3, z=0〜12）。レジ reji, 弁当の棚 bentou, 雑誌コーナー zasshi, 冷蔵ケース reizou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8d8d0");
  const wall = b.mat("#e8e8e0");
  const ceil = b.mat("#8a8a84");
  b.room("jo", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("reji", b.box("reji", [1.6, 1.0, 0.6], [-2.0, 0.5, 2.5], b.mat("#a0a0a0")));
  b.register("bentou", b.box("bentou", [0.5, 1.6, 2.0], [2.6, 0.8, 5], b.mat("#c8d0c0")));
  b.register("zasshi", b.box("zasshi", [1.4, 1.2, 0.3], [-2.6, 0.6, 8], b.mat("#c0a880")));
  b.register("reizou", b.box("reizou", [2.0, 1.8, 0.6], [1.0, 0.9, 11.5], b.mat("#e0f0f8")));
  b.sign("jo-s", ["店内", "二十四時間営業　（深夜は　お一人で　対応中）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a5048", fg: "#f0fff8" });
  b.lamp("jo", [0, 2.5999999999999996, 3.5999999999999996], "#f0fff8", 0.09, 6, true);
  b.lamp("jo", [0, 2.5999999999999996, 8.399999999999999], "#f0fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jo-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0c0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jo-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
