import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 銀行の無人ATMコーナー（x=-3〜3, z=0〜9）。ATM atm, 通帳記帳機 kichou, 非常灯 hijou, 案内板 annai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#7a8088");
  const ceil = b.mat("#262a30");
  b.room("am", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080c"), { locked: true, interactive: false });
  b.register("atm", b.box("atm", [0.7, 1.6, 0.6], [-2.0, 0.8, 3], b.mat("#506070")));
  b.register("kichou", b.box("kichou", [0.6, 1.0, 0.5], [2.3, 0.5, 4.5], b.mat("#808890")));
  b.register("hijou", b.box("hijou", [0.4, 0.15, 0.1], [0.0, 2.4, 4.5], b.mat("#30e060")));
  b.register("annai", b.box("annai", [0.8, 0.5, 0.05], [-2.9, 1.6, 6.5], b.mat("#d8d8d0")));
  b.sign("am-s", ["ATMコーナー", "ご利用時間　二十四時間"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#2c3840", fg: "#e8f8f0" });
  b.lamp("am", [0, 2.4, 2.6999999999999997], "#c0e0d0", 0.09, 6, true);
  b.lamp("am", [0, 2.4, 6.3], "#c0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("atm-hito", [1.6, 0, 6.8], { ...fig, cloth: "#0e1214", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("atm-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
