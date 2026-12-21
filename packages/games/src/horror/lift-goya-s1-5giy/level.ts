import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** リフト運転小屋（x=-2〜2, z=0〜7）。操作盤 sousa, 非常停止ボタン stop, 防寒着 bouhan, 運行日誌 nisshi, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#705848");
  const wall = b.mat("#806858");
  const ceil = b.mat("#382820");
  b.room("lf", [0, 0, 3.5], 4, 7, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("sousa", b.box("sousa", [1.0, 1.0, 0.4], [-1.2, 0.5, 2.0], b.mat("#404850")));
  b.register("stop", b.box("stop", [0.2, 0.2, 0.1], [1.7, 1.2, 3.0], b.mat("#c02020")));
  b.register("bouhan", b.box("bouhan", [0.5, 1.2, 0.3], [-1.7, 0.8, 4.5], b.mat("#306090")));
  b.register("nisshi", b.box("nisshi", [0.5, 0.1, 0.4], [1.5, 0.9, 5.5], b.mat("#e0e0d0")));
  b.sign("lf-s", ["リフト", "本日の運行　終了　（最終乗車　済）"], [0.9, 0.45], [0, 2.3, 6.9], Math.PI, { bg: "#304060", fg: "#f0f8ff" });
  b.lamp("lf", [0, 2.3, 2.1], "#e0f0ff", 0.09, 6, true);
  b.lamp("lf", [0, 2.3, 4.8999999999999995], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("lf-hito", [0.0, 0, 5.8], { ...fig, cloth: "#080810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("lf-hito2", [0, 0, 6.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
