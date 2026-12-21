import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 盆踊りの櫓と控え小屋（x=-3〜3, z=0〜11）。提灯 chochin、太鼓 taiko、櫓の梯子 hashigo、浴衣 yukata、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c3028");
  const wall = b.mat("#5c4c3c");
  const ceil = b.mat("#28201a");
  b.room("bd", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0808"), { locked: true, interactive: false });
  b.register("chochin", b.box("chochin", [0.5, 0.5, 0.5], [-2.2, 1.8, 3], b.mat("#e04020")));
  b.register("taiko", b.box("taiko", [1.0, 0.8, 1.0], [2.0, 0.4, 4.5], b.mat("#a04020")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.4, 0.1], [-2.4, 1.2, 7], b.mat("#806040")));
  b.register("yukata", b.box("yukata", [0.6, 1.4, 0.1], [2.5, 1.0, 8], b.mat("#3040a0")));
  b.sign("bd-s", ["盆踊り", "本日　零時まで"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#e06030", fg: "#ffffff" });
  b.lamp("bd", [0, 2.8, 3.3], "#ff6030", 0.09, 6, true);
  b.lamp("bd", [0, 2.8, 7.699999999999999], "#ff6030", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("odoriko", [-1.4, 0, 9.4], { ...fig, cloth: "#c03040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("odoriko2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
