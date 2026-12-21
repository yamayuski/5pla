import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山あいの集落の路地（x=-3〜3, z=0〜18）。軒先の傘立て kasa, 回覧板 kairan, 土嚢 donou, 古い自転車 jitensha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3038");
  const wall = b.mat("#181e24");
  const ceil = b.mat("#202428");
  b.room("ds", [0, 0, 9.0], 6, 18, 3.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020304"), { locked: true, interactive: false });
  b.register("kasa", b.box("kasa", [0.4, 0.8, 0.4], [-2.4, 0.4, 4], b.mat("#404850")));
  b.register("kairan", b.box("kairan", [0.5, 0.4, 0.1], [2.5, 1.1, 7], b.mat("#c0a060")));
  b.register("donou", b.box("donou", [1.2, 0.5, 0.6], [-1.5, 0.25, 10], b.mat("#9a8a6a")));
  b.register("jitensha", b.box("jitensha", [0.6, 0.9, 1.6], [2.0, 0.45, 13], b.mat("#506070")));
  b.sign("ds-s", ["集落", "避難指示　全員退避済み"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#c04020", fg: "#ffffff" });
  b.lamp("ds", [0, 3.3, 5.3999999999999995], "#a0b8d0", 0.09, 6, true);
  b.lamp("ds", [0, 3.3, 12.6], "#a0b8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ds-hito", [0.0, 0, 16.2], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ds-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
