import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 工場の守衛室と通用口。守衛室（x=-3〜3, z=0〜6）、通用口ゲート（z=6〜14）、構内（z=14〜20）。
 * 心得 rule-1〜rule-5（看板）、ゲート gate-door、構内の人影 g1（遠方）、visitor（ゲート前）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#c8c4b0");
  const ceil = b.mat("#d8d4c0");
  const dark = b.mat("#3a3a38");
  b.room("post", [0, 0, 3], 6, 6, 2.6, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("pn", "x", [0, 0, 6], 6, 2.6, [0, 0.9, 2.0], wall);
  b.door("post-door", [-0.45, 0, 6], 0.9, 2.0, 0, dark, { locked: false, interactive: false, open: true });
  b.room("gate", [0, 0, 10], 6, 8, 2.6, { floor: b.mat("#6a6a64"), wall: b.mat("#8a8a80"), ceiling: ceil }, ["n", "s"]);
  b.wallWithGap("gn", "x", [0, 0, 14], 6, 2.6, [0, 1.2, 2.2], wall);
  b.door("gate-door", [-0.6, 0, 14], 1.2, 2.2, 0, dark, { locked: true, interactive: false });
  b.room("yard", [0, 0, 17], 6, 6, 2.6, { floor: b.mat("#4a4a44"), wall: b.mat("#2a2a28"), ceiling: b.mat("#10141a") }, ["s"]);
  b.box("desk", [1.8, 0.75, 0.7], [-1.6, 0.38, 1.2], b.mat("#8a6a40"));

  b.sign("rule-1", ["一、巡回は二時間おきに行うこと"], [1.4, 0.3], [-2.95, 1.9, 2], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("rule-2", ["二、来訪者には、必ず身分証を求めること"], [1.4, 0.3], [-2.95, 1.55, 2], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("rule-3", ["三、午前二時以降の足音には、返事をしないこと"], [1.6, 0.3], [-2.95, 1.2, 2], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("rule-4", ["四、ゲートは、内側から開けないこと"], [1.4, 0.3], [-2.95, 0.85, 2], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("rule-5", ["五、"], [1.4, 0.3], [-2.95, 0.5, 2], Math.PI / 2, { bg: "#f4f0d8", fg: "#822" });
  b.sign("log", ["入館記録", "本日　０　名"], [0.8, 0.4], [1.2, 1.4, 5.95], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.sign("gate-sign", ["通用口", "夜間　施錠"], [0.8, 0.3], [0, 2.4, 13.9], Math.PI, { bg: "#e8e0c8", fg: "#222" });

  b.lamp("post", [0, 2.4, 3], "#ffe8c0", 0.5, 7, true);
  b.lamp("gate", [0, 2.4, 10], "#ffe8c0", 0.4, 7, true);
  b.lamp("yard", [0, 2.3, 17], "#d0e0ff", 0.4, 7, true).light.setEnabled(false);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a34", hair: "#060606", eyes: "#000000", height: 1.0 };
  const g = b.figure("g1", [0, 0, 18.5], { ...fig }, false);
  g.rotation.y = Math.PI;
  const v = b.figure("visitor", [0, 0, 15.2], { ...fig, cloth: "#c8c8c0", longHair: true }, false);
  v.rotation.y = Math.PI;
  return {};
};
