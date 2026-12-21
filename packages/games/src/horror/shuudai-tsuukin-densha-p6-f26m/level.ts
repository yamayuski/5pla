import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の無人ホーム（x=-3〜3, z=0〜18の細長いホーム）。ベンチ bench, 電光掲示板 keiji, 自販機 jihan, 黄色い線 sen, 改札階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707878");
  const wall = b.mat("#808888");
  const ceil = b.mat("#2a2e32");
  b.room("sd", [0, 0, 9.0], 6, 18, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040506"), { locked: true, interactive: false });
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [-2.2, 0.25, 3], b.mat("#6a5a48")));
  b.register("keiji", b.box("keiji", [1.6, 0.4, 0.1], [0, 3.0, 9], b.mat("#101010")));
  b.register("jihan", b.box("jihan", [0.8, 1.8, 0.6], [2.4, 0.9, 6], b.mat("#c8d0d8")));
  b.register("sen", b.box("sen", [5.0, 0.01, 0.2], [0, 0.01, 12], b.mat("#e0c020")));
  b.sign("sd-s", ["無人ホーム", "まもなく　一番列車　が　まいります"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#505860", fg: "#e8ffff" });
  b.lamp("sd", [0, 3.4, 5.3999999999999995], "#e0f4ff", 0.09, 6, true);
  b.lamp("sd", [0, 3.4, 12.6], "#e0f4ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sd-hito", [-2.2, 0, 8.0], { ...fig, cloth: "#0a0c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sd-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
