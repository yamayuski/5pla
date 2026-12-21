import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 占いの館（x=-3〜3, z=0〜11）。水晶玉 suisho, タロット tarot, 暗幕 anmaku, 香炉 koro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a2a4a");
  const wall = b.mat("#6a406a");
  const ceil = b.mat("#2a1428");
  b.room("uy", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a060a"), { locked: true, interactive: false });
  b.register("suisho", b.box("suisho", [0.5, 0.5, 0.5], [0, 0.95, 4], b.mat("#a0a0e0")));
  b.register("tarot", b.box("tarot", [0.6, 0.05, 0.4], [1.0, 0.82, 4.5], b.mat("#d8c0a0")));
  b.register("anmaku", b.box("anmaku", [1.2, 2.0, 0.1], [-2.4, 1.0, 7.5], b.mat("#201020")));
  b.register("koro", b.box("koro", [0.3, 0.3, 0.3], [2.4, 0.15, 7], b.mat("#806040")));
  b.sign("uy-s", ["占いの館", "本日のご相談　受付終了"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#8a4aa0", fg: "#ffffff" });
  b.lamp("uy", [0, 2.4, 3.3], "#e0a0ff", 0.09, 6, true);
  b.lamp("uy", [0, 2.4, 7.699999999999999], "#e0a0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("uranaishi", [1.6, 0, 9.0], { ...fig, cloth: "#2a1a2e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("uranaishi2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
