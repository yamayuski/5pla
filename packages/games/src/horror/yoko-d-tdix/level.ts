import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人コイン洗車場の自動洗車レーン（x=-2〜2, z=0〜11）。料金機 ryokin, ブラシ burashi, 洗剤の缶 senzai, 注意の看板 chui, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707878");
  const wall = b.mat("#505858");
  const ceil = b.mat("#101414");
  b.room("yk", [0, 0, 5.5], 4, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("ryokin", b.box("ryokin", [0.5, 1.2, 0.4], [-1.7, 0.6, 2.2], b.mat("#305a80")));
  b.register("burashi", b.box("burashi", [0.6, 2.2, 0.6], [1.5, 1.1, 4.4], b.mat("#c03080")));
  b.register("senzai", b.box("senzai", [0.6, 0.8, 0.6], [-1.6, 0.4, 6.4], b.mat("#e0e0e0")));
  b.register("chui", b.box("chui", [0.8, 0.5, 0.1], [1.9, 1.6, 8.6], b.mat("#e8c020")));
  b.sign("yk-s", ["洗車レーン", "洗車中は　車外に　出ないでください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#101414", fg: "#e0f0ff" });
  b.lamp("yk", [0, 3.0, 3.3], "#e0f0ff", 0.09, 6, true);
  b.lamp("yk", [0, 3.0, 7.699999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yk-hito", [0.0, 0, 9.4], { ...fig, cloth: "#030505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
