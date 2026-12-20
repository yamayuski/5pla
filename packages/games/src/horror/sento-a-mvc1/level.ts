import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃業前の銭湯の脱衣所と番台（x=-3〜3, z=0〜12）。番台 bandai, 脱衣籠 kago, 体重計 hakari, 扇風機 senpuki, 裏口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a090");
  const wall = b.mat("#706858");
  const ceil = b.mat("#0a0a08");
  b.room("sn", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("bandai", b.box("bandai", [1.8, 1.2, 1.0], [-2.0, 0.6, 2.6], b.mat("#7a5a3a")));
  b.register("kago", b.box("kago", [1.6, 0.4, 0.6], [2.2, 0.2, 5.0], b.mat("#a08850")));
  b.register("hakari", b.box("hakari", [0.5, 1.0, 0.5], [-2.2, 0.5, 7.4], b.mat("#c0c0b0")));
  b.register("senpuki", b.box("senpuki", [0.4, 1.6, 0.4], [2.2, 0.8, 9.2], b.mat("#8a8a80")));
  b.sign("sn-s", ["脱衣所", "本日　限り　長年　の　ご愛顧　に　感謝"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0a08", fg: "#fff0c8" });
  b.lamp("sn", [0, 3.0, 3.5999999999999996], "#fff0c8", 0.09, 6, true);
  b.lamp("sn", [0, 3.0, 8.399999999999999], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
