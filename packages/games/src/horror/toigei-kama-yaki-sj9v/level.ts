import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の共同陶芸窯の窯場（x=-3〜3, z=0〜12）。窯 kama, のぞき穴 nozoki, 薪 maki, 湯呑 yunomi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a38");
  const wall = b.mat("#7a5a46");
  const ceil = b.mat("#2c1c14");
  b.room("kg", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0604"), { locked: true, interactive: false });
  b.register("kama", b.box("kama", [1.6, 1.6, 1.2], [-1.8, 0.8, 3.5], b.mat("#8a5a40")));
  b.register("nozoki", b.box("nozoki", [0.2, 0.2, 0.1], [-1.8, 1.0, 2.85], b.mat("#ff9040")));
  b.register("maki", b.box("maki", [0.9, 0.6, 0.5], [2.5, 0.3, 6], b.mat("#705030")));
  b.register("yunomi", b.box("yunomi", [0.2, 0.2, 0.2], [-2.6, 0.9, 8.5], b.mat("#c0b090")));
  b.sign("kg-s", ["窯場", "本焼き　二十四時間　火を絶やさない"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a2c20", fg: "#ffd8b0" });
  b.lamp("kg", [0, 2.8, 3.5999999999999996], "#ff8840", 0.09, 6, true);
  b.lamp("kg", [0, 2.8, 8.399999999999999], "#ff8840", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kama-yaki", [1.6, 0, 9.4], { ...fig, cloth: "#1c0c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kama-yaki2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
