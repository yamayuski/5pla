import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 無人精米所（x=-3〜3, z=0〜10）。精米機 mill（register）、コイン投入口 coin（register）、米袋の山 bags（register）、
 * 田んぼ側の窓 window、出口 exit-door。人影 farmer は窓の外、shadow は精米機の裏。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9a90");
  const wall = b.mat("#c8c8b8");
  const ceil = b.mat("#b8b8a8");
  b.room("seimai", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a6a5a"), { locked: true, interactive: false });
  b.register("mill", b.box("mill", [1.4, 1.8, 1.0], [0, 0.9, 8], b.mat("#8aa0a8")));
  b.register("coin", b.box("coin", [0.3, 0.2, 0.1], [0.5, 1.4, 7.45], b.mat("#d0c060")));
  b.register("bags", b.box("bags", [1.4, 0.9, 1.0], [-2.2, 0.45, 5], b.mat("#d8cc98")));
  b.sign("price", ["30kg", "200円"], [0.5, 0.4], [-0.4, 1.4, 7.45], Math.PI, { bg: "#202020", fg: "#f0f040", glow: 0.5 });
  b.sign("rule", ["精米後の米は", "持ち帰ること"], [1.0, 0.5], [2.95, 1.6, 4], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("seimai", [0, 2.5, 4], "#fff4d0", 0.3, 8, true);
  b.lamp("seimai", [0, 2.5, 8], "#ffecc0", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("farmer", [2.0, 0, 2.2], { ...fig, cloth: "#5a6a4a", height: 1.0 }, false).rotation.y = -Math.PI / 2;
  b.figure("shadow", [0, 0, 9.4], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
