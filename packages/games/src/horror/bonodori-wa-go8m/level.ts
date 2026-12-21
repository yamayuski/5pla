import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 広場（x=-7〜7, z=0〜16）。櫓 yagura（register）、提灯 chochin-a/b/c（lamp）、太鼓 taiko（register）、
 * 輪の目印 ring（円筒の薄い床）、出口 exit-door。人影 dancer-a/b は輪、center は櫓の下。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a5a");
  const wall = b.mat("#2a2a24");
  const ceil = b.mat("#0a0c14");
  b.room("plaza", [0, 0, 8], 14, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 14, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a3a"), { locked: true, interactive: false });
  b.register("yagura", b.box("yagura", [2.4, 2.4, 2.4], [0, 1.2, 8], b.mat("#6a4a2a")));
  b.register("taiko", b.cylinder("taiko", 0.8, 0.9, [0, 2.8, 8], b.mat("#8a2a2a")));
  b.cylinder("ring", 0.03, 8, [0, 0.015, 8], b.mat("#6a5a3a")).isPickable = false;
  b.sign("rule", ["盆踊り大会", "本日　終了"], [1.4, 0.5], [-6.95, 1.8, 5], Math.PI / 2, { bg: "#f4f0d8", fg: "#c02020" });
  b.lamp("plaza", [-4, 4.8, 6], "#ff8040", 0.5, 10, true);
  b.lamp("plaza", [4, 4.8, 6], "#ff8040", 0.5, 10, true);
  b.lamp("plaza", [0, 4.8, 13], "#ff8040", 0.4, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dancer-a", [-4, 0, 8], { ...fig, cloth: "#c8a8c8" }, false).rotation.y = Math.PI / 2;
  b.figure("dancer-b", [4, 0, 9], { ...fig, cloth: "#a8c8e8" }, false).rotation.y = -Math.PI / 2;
  b.figure("center", [0, 0, 5.6], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
