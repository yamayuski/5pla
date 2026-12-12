import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ドライブインの店内（x=-3〜3, z=0〜12）。窓 mado4, レジ rejiba, 食券機 shokken2, ジュークボックス juke, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#705040");
  const wall = b.mat("#907060");
  const ceil = b.mat("#382418");
  b.room("dr", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100804"), { locked: true, interactive: false });
  b.register("mado4", b.box("mado4", [1.6, 1.0, 0.1], [-2.9, 1.5, 3], b.mat("#304050")));
  b.register("rejiba", b.box("rejiba", [1.0, 0.9, 0.5], [2.3, 0.45, 4.5], b.mat("#806040")));
  b.register("shokken2", b.box("shokken2", [0.5, 1.5, 0.4], [-2.5, 0.75, 8], b.mat("#506070")));
  b.register("juke", b.box("juke", [0.8, 1.2, 0.5], [2.4, 0.6, 9], b.mat("#c04040")));
  b.sign("dr-s", ["ドライブイン", "二十四時間営業"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#d08030", fg: "#fff8e0" });
  b.lamp("dr", [0, 2.8, 3.5999999999999996], "#ffa860", 0.09, 6, true);
  b.lamp("dr", [0, 2.8, 8.399999999999999], "#ffa860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untensha", [-1.7, 0, 9.4], { ...fig, cloth: "#383030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untensha2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
