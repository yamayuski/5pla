import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションのエントランス脇の宅配ロッカー室（x=-3〜3, z=0〜12）。ロッカー locker2, 操作盤 panel, 傘立て kasa, 掲示板 keiji3, 玄関ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9090");
  const wall = b.mat("#9aa0a0");
  const ceil = b.mat("#4a5050");
  b.room("tl", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("locker2", b.box("locker2", [3.0, 2.0, 0.5], [0, 1.0, 10.8], b.mat("#506070")));
  b.register("panel", b.box("panel", [0.5, 0.6, 0.2], [-2.5, 1.3, 5], b.mat("#202830")));
  b.register("kasa", b.box("kasa", [0.4, 0.8, 0.4], [2.5, 0.4, 4], b.mat("#404060")));
  b.register("keiji3", b.box("keiji3", [1.0, 0.7, 0.05], [-2.9, 1.6, 8], b.mat("#c0b080")));
  b.sign("tl-s", ["ロッカー室", "お荷物のお預かり　（ご不在の方へ　三日間保管）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304060", fg: "#f0f8ff" });
  b.lamp("tl", [0, 2.5999999999999996, 3.5999999999999996], "#f0ffff", 0.09, 6, true);
  b.lamp("tl", [0, 2.5999999999999996, 8.399999999999999], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tl-hito", [0.0, 0, 10.0], { ...fig, cloth: "#05080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tl-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
