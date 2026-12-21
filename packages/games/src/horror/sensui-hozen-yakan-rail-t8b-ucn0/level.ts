import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 終電後の線路脇（x=-3〜3, z=0〜18）。作業灯 touto, 信号機 shingouki, ポイント転てつ機 tenteki, 見張り小屋 koya, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505048");
  const wall = b.mat("#303840");
  const ceil = b.mat("#0c1018");
  b.room("hs", [0, 0, 9.0], 6, 18, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02040a"), { locked: true, interactive: false });
  b.register("touto", b.box("touto", [0.4, 2.0, 0.4], [-2.4, 1.0, 3], b.mat("#e0e0a0")));
  b.register("shingouki", b.box("shingouki", [0.3, 3.0, 0.3], [2.4, 1.5, 8], b.mat("#303030")));
  b.register("tenteki", b.box("tenteki", [0.8, 0.3, 0.6], [0, 0.15, 11], b.mat("#706040")));
  b.register("koya", b.box("koya", [1.4, 2.0, 1.4], [-2.4, 1.0, 14], b.mat("#505048")));
  b.sign("hs-s", ["線路脇", "終電後　作業中　立入禁止"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#303430", fg: "#fff0c0" });
  b.lamp("hs", [0, 4.8, 5.3999999999999995], "#ffd890", 0.09, 6, true);
  b.lamp("hs", [0, 4.8, 12.6], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hs-hito", [0.0, 0, 15.5], { ...fig, cloth: "#0a0c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hs-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
