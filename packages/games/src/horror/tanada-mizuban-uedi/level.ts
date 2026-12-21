import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 棚田の畦道（x=-4〜4, z=0〜24）。水口 mizu-a/b/c（register）、田の水面 paddy-0〜2（isPickable=false）、
 * 見張り小屋の灯 hut、出口 exit-door（入口の簡易戸）。人影 scoop は下の田、shade は畦の暗がり。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a30");
  const wall = b.mat("#1e2a1e");
  const ceil = b.mat("#0a1018");
  b.room("terrace", [0, 0, 12], 8, 24, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a3a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    const p = b.box("paddy-" + i, [5, 0.05, 6], [1.2, 0.04, 5 + i * 7], b.mat("#16202a"));
    p.isPickable = false;
  }
  const names = ["a", "b", "c"];
  for (let i = 0; i < 3; i++) {
    b.register("mizu-" + names[i], b.cylinder("mizu-" + names[i], 0.5, 0.3, [-3.3, 0.3, 3 + i * 7], b.mat("#5a6a6e")));
  }
  b.sign("tag", ["水利組合", "水番　夜間"], [1.0, 0.4], [-3.95, 1.6, 2], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("terrace", [-2, 3.8, 4], "#ffe8a0", 0.35, 9, true);
  b.lamp("terrace", [-2, 3.8, 12], "#ffe8a0", 0.3, 9, true);
  b.lamp("terrace", [-2, 3.8, 20], "#ffe8a0", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("scoop", [1.5, 0, 14], { ...fig, cloth: "#3a3a2a" }, false).rotation.y = Math.PI;
  b.figure("shade", [-2.5, 0, 21], { ...fig, cloth: "#101014", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
