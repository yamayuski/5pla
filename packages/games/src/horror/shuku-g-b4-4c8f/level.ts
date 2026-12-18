import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人ガソリンスタンドのキャノピー下（x=-3〜3, z=0〜13）。給油機 kyuuyuki, 洗車機 senshaki, 事務所の窓 mado, 看板 kanban, 事務所の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707068");
  const wall = b.mat("#808078");
  const ceil = b.mat("#2c2c28");
  b.room("sg", [0, 0, 6.5], 6, 13, 3.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("kyuuyuki", b.box("kyuuyuki", [0.5, 1.5, 0.4], [-1.8, 0.75, 3], b.mat("#c04020")));
  b.register("senshaki", b.box("senshaki", [1.4, 2.4, 2.0], [2.2, 1.2, 6], b.mat("#506070")));
  b.register("mado", b.box("mado", [1.6, 1.0, 0.1], [-1.4, 1.4, 9], b.mat("#303840")));
  b.register("kanban", b.box("kanban", [0.2, 2.2, 0.8], [2.5, 1.1, 10.5], b.mat("#d0a020")));
  b.sign("sg-s", ["スタンド", "無人営業　給油は　お客様ご自身で"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#303020", fg: "#f0f0c8" });
  b.lamp("sg", [0, 3.3, 3.9], "#e8f0c8", 0.09, 6, true);
  b.lamp("sg", [0, 3.3, 9.1], "#e8f0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 11.6], { ...fig, cloth: "#050504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
