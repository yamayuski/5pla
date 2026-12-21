import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 花火工場の火薬庫前室（x=-3〜3, z=0〜12）。花火玉の棚 tamadana, 導火線の束 doukasen, 施錠記録 sejou, 消火バケツ bucket, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585048");
  const wall = b.mat("#706858");
  const ceil = b.mat("#2c2820");
  b.room("hk", [0, 0, 6.0], 6, 12, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("tamadana", b.box("tamadana", [0.6, 1.4, 2.4], [-2.6, 0.7, 4], b.mat("#806040")));
  b.register("doukasen", b.box("doukasen", [0.5, 0.3, 0.5], [2.4, 0.15, 4.5], b.mat("#a09070")));
  b.register("sejou", b.box("sejou", [0.4, 0.05, 0.3], [-2.4, 0.95, 8.5], b.mat("#d8d0b0")));
  b.register("bucket", b.box("bucket", [0.4, 0.4, 0.4], [2.4, 0.2, 9.5], b.mat("#c03030")));
  b.sign("hk-s", ["前室", "火気厳禁　残数　三十二"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#604030", fg: "#fff0d0" });
  b.lamp("hk", [0, 2.6999999999999997, 3.5999999999999996], "#ffd090", 0.09, 6, true);
  b.lamp("hk", [0, 2.6999999999999997, 8.399999999999999], "#ffd090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hanabishi", [1.5, 0, 9.4], { ...fig, cloth: "#1c1814", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hanabishi2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
