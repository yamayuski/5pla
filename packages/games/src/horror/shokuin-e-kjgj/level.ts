import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 中学校の職員室と廊下（x=-3〜3, z=0〜11）。教員の机 tsukue, 指導要録 yoroku, 印刷機 insatsu, 掲示 keiji, 渡り廊下 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a898");
  const wall = b.mat("#888878");
  const ceil = b.mat("#0e0e0a");
  b.room("sy", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("tsukue", b.box("tsukue", [1.6, 0.8, 0.8], [-1.8, 0.4, 2.4], b.mat("#8a7050")));
  b.register("yoroku", b.box("yoroku", [0.4, 0.3, 0.3], [-1.8, 0.95, 2.4], b.mat("#305080")));
  b.register("insatsu", b.box("insatsu", [1.0, 1.0, 0.8], [2.2, 0.5, 5.4], b.mat("#b0b0b0")));
  b.register("keiji", b.box("keiji", [1.6, 1.0, 0.1], [-2.8, 1.5, 8.0], b.mat("#a0a890")));
  b.sign("sy-s", ["職員室", "校務　施錠確認　最終　退室者　記入"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0e0e0a", fg: "#f0f0d0" });
  b.lamp("sy", [0, 2.8, 3.3], "#f0f0d0", 0.09, 6, true);
  b.lamp("sy", [0, 2.8, 7.699999999999999], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sy-hito", [0.0, 0, 9.4], { ...fig, cloth: "#020200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sy-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
