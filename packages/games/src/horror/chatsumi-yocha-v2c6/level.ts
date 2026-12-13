import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の茶畑の作業小屋（x=-3〜3, z=0〜12）。茶の畝 unejiki, 摘み籠 tsumikago, 防霜ファン fan, 茶箱 chabako, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#405838");
  const wall = b.mat("#587050");
  const ceil = b.mat("#1c2818");
  b.room("ct", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040804"), { locked: true, interactive: false });
  b.register("unejiki", b.box("unejiki", [2.4, 0.9, 0.8], [-1.4, 0.45, 3.5], b.mat("#306030")));
  b.register("tsumikago", b.box("tsumikago", [0.6, 0.4, 0.6], [2.5, 0.2, 5], b.mat("#a08850")));
  b.register("fan", b.box("fan", [0.1, 3.0, 0.1], [-2.7, 1.5, 8], b.mat("#808080")));
  b.register("chabako", b.box("chabako", [0.8, 0.7, 0.6], [2.5, 0.35, 9.5], b.mat("#907050")));
  b.sign("ct-s", ["作業小屋", "新茶　初摘み　夜明け前"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#284828", fg: "#e8ffd8" });
  b.lamp("ct", [0, 2.5, 3.5999999999999996], "#c0f0b0", 0.09, 6, true);
  b.lamp("ct", [0, 2.5, 8.399999999999999], "#c0f0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chatsumi-hito", [1.6, 0, 9.8], { ...fig, cloth: "#202c1c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chatsumi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
