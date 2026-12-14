import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の講習室（x=-3.5〜3.5, z=0〜11）。スクリーン screen, 受付の机 uketsuke, 座席 seki, 時計 tokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8b8b0");
  const wall = b.mat("#c8c8c0");
  const ceil = b.mat("#707068");
  b.room("mk", [0, 0, 5.5], 7, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("screen", b.box("screen", [3.0, 1.8, 0.1], [0, 2.0, 10.8], b.mat("#1c2028")));
  b.register("uketsuke", b.box("uketsuke", [1.6, 0.9, 0.6], [-2.4, 0.45, 1.8], b.mat("#a89878")));
  b.register("seki", b.box("seki", [0.5, 0.9, 0.5], [1.2, 0.45, 5.5], b.mat("#505860")));
  b.register("tokei", b.box("tokei", [0.4, 0.4, 0.05], [3.3, 2.4, 6], b.mat("#d0d0c8")));
  b.sign("mk-s", ["講習室", "更新時講習　（上映中は　退席できません）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#585a58", fg: "#f0f0f0" });
  b.lamp("mk", [0, 2.8, 3.3], "#e8f0ff", 0.09, 6, true);
  b.lamp("mk", [0, 2.8, 7.699999999999999], "#e8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk-hito", [2.4, 0, 9.0], { ...fig, cloth: "#0a0a0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
