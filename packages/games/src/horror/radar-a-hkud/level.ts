import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂の気象レーダー観測室（x=-3〜3, z=0〜12）。レーダー画面 gamen, 記録紙の巻 kiroku, 当直机 tsukue, 配電盤 haiden, 階段室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6870");
  const wall = b.mat("#46525a");
  const ceil = b.mat("#1c2226");
  b.room("rd", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("gamen", b.box("gamen", [1.6, 1.2, 0.5], [-1.8, 0.7, 3], b.mat("#102018")));
  b.register("kiroku", b.box("kiroku", [0.5, 1.2, 0.5], [2.6, 0.6, 5], b.mat("#a0a090")));
  b.register("tsukue", b.box("tsukue", [1.6, 0.8, 0.9], [-1.8, 0.4, 8], b.mat("#5a5a54")));
  b.register("haiden", b.box("haiden", [1.0, 1.8, 0.3], [2.4, 0.9, 10], b.mat("#3a4048")));
  b.sign("rd-s", ["観測室", "晴天時　反応なし　異常は　真上"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1c2226", fg: "#b8d8e8" });
  b.lamp("rd", [0, 2.8, 3.5999999999999996], "#b8d8e8", 0.09, 6, true);
  b.lamp("rd", [0, 2.8, 8.399999999999999], "#b8d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rd-hito", [0.0, 0, 10.6], { ...fig, cloth: "#050808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rd-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
