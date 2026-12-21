import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 砂丘の管理小屋（x=-3〜3, z=0〜10）。ラクダの鞍 kura、餌箱 esabako、足跡の台帳 ashiato、砂時計 sunadokei、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#aa9a74");
  const ceil = b.mat("#685a3c");
  b.room("sa", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201a0e"), { locked: true, interactive: false });
  b.register("kura", b.box("kura", [0.8, 0.5, 0.6], [-2.2, 0.3, 3], b.mat("#a05030")));
  b.register("esabako", b.box("esabako", [1.0, 0.4, 0.5], [2.3, 0.2, 4.5], b.mat("#806040")));
  b.register("ashiato", b.box("ashiato", [0.4, 0.04, 0.3], [-2.5, 0.95, 6], b.mat("#e0d8c0")));
  b.register("sunadokei", b.box("sunadokei", [0.3, 0.5, 0.3], [2.4, 1.0, 8], b.mat("#d0b070")));
  b.sign("sa-s", ["管理小屋", "日没後　立入禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c08040", fg: "#ffffff" });
  b.lamp("sa", [0, 2.4, 3.0], "#f8e8b8", 0.09, 6, true);
  b.lamp("sa", [0, 2.4, 7.0], "#f8e8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tabibito", [0.6, 0, 8.4], { ...fig, cloth: "#c0a070", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tabibito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
