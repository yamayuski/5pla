import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 営業所へ向かう回送の市営バス車内（x=-1.5〜1.5, z=0〜14の細長い車内）。運転席 unten, 降車ボタン botan, 吊り革 tsurikawa, 最後尾の席 saikoubi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707060");
  const wall = b.mat("#8a8a78");
  const ceil = b.mat("#2a2a24");
  b.room("ks", [0, 0, 7.0], 3, 14, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("unten", b.box("unten", [0.6, 0.9, 0.5], [0, 0.45, 13.2], b.mat("#303030")));
  b.register("botan", b.box("botan", [0.1, 0.1, 0.05], [1.4, 1.3, 8], b.mat("#d04040")));
  b.register("tsurikawa", b.box("tsurikawa", [0.05, 0.4, 0.05], [0, 1.7, 5.5], b.mat("#e0e0d0")));
  b.register("saikoubi", b.box("saikoubi", [2.4, 0.5, 0.6], [0, 0.25, 1.0], b.mat("#506070")));
  b.sign("ks-s", ["回送", "次は　営業所　（降りられません）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2a2a24", fg: "#e8ffd0" });
  b.lamp("ks", [0, 2.0, 4.2], "#e8f0d0", 0.09, 6, true);
  b.lamp("ks", [0, 2.0, 9.799999999999999], "#e8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 3.0], { ...fig, cloth: "#101410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
