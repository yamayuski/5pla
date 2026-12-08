import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ゲストハウスのドミトリー（x=-3〜3, z=0〜9）。二段ベッド bunk-1〜4（左右）、荷物ロッカー locker（register）、
 * 非常灯 exit-sign、出口 exit-door。人影 traveler-1/2 は上段、ladder は梯子の下。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#d8d0c0");
  const ceil = b.mat("#e8e4d8");
  b.room("dorm", [0, 0, 4.5], 6, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.0], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#5a6a7a"), { locked: true, interactive: false });
  for (let i = 0; i < 4; i++) {
    const left = i % 2 === 0;
    const z = 3 + Math.floor(i / 2) * 3.5;
    b.register("bunk-" + (i + 1), b.box("bunk-" + (i + 1), [1.0, 1.9, 2.0], [left ? -2.3 : 2.3, 0.95, z], b.mat("#6a5a4a")));
  }
  b.register("locker", b.box("locker", [1.2, 1.8, 0.5], [0, 0.9, 8.7], b.mat("#8a9aa0")));
  b.sign("exit-sign", ["非常口 →"], [0.6, 0.2], [0, 2.5, 0.2], Math.PI, { bg: "#1a8a3a", fg: "#fff", glow: 0.9 });
  b.sign("rule", ["消灯　二十三時", "ベッドは予約制　八名"], [1.2, 0.5], [0, 1.7, 8.95], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("dorm", [0, 2.6, 3], "#ffe8d0", 0.4, 8, true);
  b.lamp("dorm", [0, 2.6, 7], "#ffe8d0", 0.35, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("traveler-1", [-2.3, 0, 3], { ...fig, cloth: "#5a6a8a" }, false).rotation.y = Math.PI / 2;
  b.figure("traveler-2", [2.3, 0, 6.5], { ...fig, cloth: "#8a5a5a", longHair: true }, false).rotation.y = -Math.PI / 2;
  b.figure("ladder", [0, 0, 6], { ...fig, cloth: "#202020", height: 1.3 }, false).rotation.y = Math.PI;
  return {};
};
