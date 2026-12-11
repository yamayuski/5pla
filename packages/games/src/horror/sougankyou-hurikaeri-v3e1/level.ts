import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山上の展望台（x=-3〜3, z=0〜12）。双眼鏡 soganq、柵 sakuT、案内パネル panelT、自販機 jihankiT、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303c4c");
  const wall = b.mat("#485868");
  const ceil = b.mat("#1c2634");
  b.room("sg2", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080e"), { locked: true, interactive: false });
  b.register("soganq", b.box("soganq", [0.3, 1.4, 0.5], [-2.0, 0.7, 3], b.mat("#505860")));
  b.register("sakuT", b.box("sakuT", [0.1, 1.0, 6.0], [2.9, 0.5, 6], b.mat("#808890")));
  b.register("panelT", b.box("panelT", [1.0, 0.7, 0.05], [-2.9, 1.6, 6.5], b.mat("#d8d0b0")));
  b.register("jihankiT", b.box("jihankiT", [0.7, 1.8, 0.6], [-2.4, 0.9, 10], b.mat("#2060a0")));
  b.sign("sg2-s", ["展望台", "夜景　百円"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406080", fg: "#ffffff" });
  b.lamp("sg2", [0, 3.8, 3.5999999999999996], "#a0c0f0", 0.09, 6, true);
  b.lamp("sg2", [0, 3.8, 8.399999999999999], "#a0c0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seki", [0.0, 0, 9.6], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seki2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
