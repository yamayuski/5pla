import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜行の路線バス車内（x=-1.6〜1.6, z=0〜12）。降車ボタン botan, 運転席 untenseki, 吊り革 tsurikawa, 後部座席 koubu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#4a4a40");
  const ceil = b.mat("#3a3a30");
  b.room("bu", [0, 0, 6.0], 3.2, 12, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3.2, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("botan", b.box("botan", [0.2, 0.2, 0.2], [1.4, 1.4, 4], b.mat("#e03020")));
  b.register("untenseki", b.box("untenseki", [0.8, 1.2, 0.8], [-0.6, 0.6, 0.8], b.mat("#2a2a2a")));
  b.register("tsurikawa", b.box("tsurikawa", [0.1, 0.3, 2.0], [0.0, 1.9, 6], b.mat("#c8c0a0")));
  b.register("koubu", b.box("koubu", [2.6, 0.6, 0.8], [0.0, 0.3, 10.8], b.mat("#4a5a6a")));
  b.sign("bu-s", ["バス車内", "次は　終点"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a4a2a", fg: "#f0f0c0" });
  b.lamp("bu", [0, 2.1999999999999997, 3.5999999999999996], "#c8d8a0", 0.09, 6, true);
  b.lamp("bu", [0, 2.1999999999999997, 8.399999999999999], "#c8d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("noriai", [0, 0, 9.2], { ...fig, cloth: "#1a1a1a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("noriai2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
