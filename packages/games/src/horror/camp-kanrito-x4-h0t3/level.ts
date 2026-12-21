import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山のキャンプ場の管理棟（x=-3〜3, z=0〜12）。無線機 musen, 宿泊名簿 meibo, 鍵箱 kagibako, ランタン lantern, 玄関扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a50");
  const ceil = b.mat("#3a2a18");
  b.room("cn", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("musen", b.box("musen", [0.6, 0.5, 0.4], [-2.2, 1.0, 3], b.mat("#303830")));
  b.register("meibo", b.box("meibo", [0.8, 0.1, 0.6], [0, 0.9, 5], b.mat("#d0c8a0")));
  b.register("kagibako", b.box("kagibako", [0.7, 0.9, 0.3], [2.6, 1.3, 7], b.mat("#606858")));
  b.register("lantern", b.box("lantern", [0.3, 0.4, 0.3], [-2.4, 0.9, 9], b.mat("#c08030")));
  b.sign("cn-s", ["管理棟", "本日の受付は終了　（ただいま　全サイト　使用中）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#306030", fg: "#f0f8e0" });
  b.lamp("cn", [0, 2.8, 3.5999999999999996], "#ffd890", 0.09, 6, true);
  b.lamp("cn", [0, 2.8, 8.399999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cn-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
