import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製材所の作業場（x=-3〜3, z=0〜11）。丸太の山 maruta、帯鋸 obinoko、木屑の山 kikuzu、操作盤 sousa5、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a5a30");
  const wall = b.mat("#9a7a4a");
  const ceil = b.mat("#5a4220");
  b.room("mh", [0, 0, 5.5], 6, 11, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1408"), { locked: true, interactive: false });
  b.register("maruta", b.box("maruta", [2.0, 1.0, 0.8], [-2.0, 0.5, 3], b.mat("#704820")));
  b.register("obinoko", b.box("obinoko", [0.8, 1.6, 0.6], [2.2, 0.8, 5], b.mat("#a0a0a0")));
  b.register("kikuzu", b.box("kikuzu", [1.4, 0.6, 1.4], [-2.0, 0.3, 7.5], b.mat("#d0b070")));
  b.register("sousa5", b.box("sousa5", [0.6, 1.2, 0.4], [2.5, 0.6, 8.5], b.mat("#c04020")));
  b.sign("mh-s", ["製材所", "稼働中　立入禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#d04020", fg: "#ffffff" });
  b.lamp("mh", [0, 3.1999999999999997, 3.3], "#f0d890", 0.09, 6, true);
  b.lamp("mh", [0, 3.1999999999999997, 7.699999999999999], "#f0d890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyo7", [0.2, 0, 9.4], { ...fig, cloth: "#a08040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyo8", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
