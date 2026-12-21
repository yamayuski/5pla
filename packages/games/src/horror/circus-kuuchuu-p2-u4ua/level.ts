import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** サーカスのテント内（x=-4〜4, z=0〜14）。ネット net, 団員の道具箱 dougu, 観客席の列 seki, 太鼓 taiko, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a3030");
  const wall = b.mat("#a04040");
  const ceil = b.mat("#4a2020");
  b.room("cc", [0, 0, 7.0], 8, 14, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030203"), { locked: true, interactive: false });
  b.register("net", b.box("net", [3.0, 0.2, 3.0], [0, 0.8, 5], b.mat("#c8c8c0")));
  b.register("dougu", b.box("dougu", [1.0, 0.6, 0.7], [-3.0, 0.3, 3], b.mat("#4a3a20")));
  b.register("seki", b.box("seki", [4.0, 0.8, 1.0], [0, 0.4, 11], b.mat("#702020")));
  b.register("taiko", b.box("taiko", [0.7, 0.7, 0.7], [3.2, 0.35, 9], b.mat("#a08040")));
  b.sign("cc-s", ["テント", "公演終了　撤収作業中　（ブランコ下　立入禁止）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#f0d040", fg: "#301010" });
  b.lamp("cc", [0, 5.8, 4.2], "#ffb0a0", 0.09, 6, true);
  b.lamp("cc", [0, 5.8, 9.799999999999999], "#ffb0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cc-hito", [0.0, 0, 12.6], { ...fig, cloth: "#0a0404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cc-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
