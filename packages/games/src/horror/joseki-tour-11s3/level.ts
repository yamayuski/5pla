import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 城跡の石垣沿い順路（x=-4〜4, z=0〜28）。石垣 wall、案内看板 sign-1〜3、井戸 well（register）、
 * 門跡の礎石 stone-0〜2、出口 exit-door。人影 samurai は石垣上、guide は先の曲がり角。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5240");
  const wall = b.mat("#6a665a");
  const ceil = b.mat("#06080e");
  b.room("ruins", [0, 0, 14], 8, 28, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a4a4a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.box("stone-" + i, [1.0, 0.4, 1.0], [i % 2 === 0 ? 2.4 : -2.4, 0.2, 6 + i * 8], b.mat("#8a8678"));
    b.sign("sign-" + (i + 1), ["ここは", ["大手門跡", "搦手門跡", "不開門跡"][i] ?? ""], [0.8, 0.5], [i % 2 === 0 ? 3.95 : -3.95, 1.6, 6 + i * 8], i % 2 === 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#e8dcb8", fg: "#222" });
  }
  b.register("well", b.cylinder("well", 0.9, 1.2, [0, 0.45, 16], b.mat("#4a4a44")));
  b.sign("warn", ["石垣に 登らないで"], [1.2, 0.3], [-3.95, 1.8, 3], Math.PI / 2, { bg: "#e8c020", fg: "#111" });
  b.lamp("ruins", [0, 4.8, 6], "#ffe0a0", 0.3, 9, true);
  b.lamp("ruins", [0, 4.8, 16], "#a0c0ff", 0.3, 9, true);
  b.lamp("ruins", [0, 4.8, 24], "#ffe0a0", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("samurai", [3.4, 0, 20], { ...fig, cloth: "#3a2a2a", height: 1.1 }, false).rotation.y = -Math.PI / 2;
  b.figure("guide", [0, 0, 25.5], { ...fig, cloth: "#c82020" }, false).rotation.y = Math.PI;
  return {};
};
