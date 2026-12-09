import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * オフィスフロア（x=-6〜6, z=0〜14）。清掃用カート cart（register）、モップ bucket（register）、
 * 「清掃中」立て看板 wet-0〜2、デスク島 desk-0〜3、出口 exit-door。人影 worker は窓際、boss は奥の部長席。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a90");
  const wall = b.mat("#d0d4dc");
  const ceil = b.mat("#e4e8f0");
  b.room("office", [0, 0, 7], 12, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  for (let i = 0; i < 4; i++) {
    b.box("desk-" + i, [2.4, 0.74, 1.2], [i % 2 === 0 ? -3 : 3, 0.37, 5 + Math.floor(i / 2) * 4], b.mat("#b8b8c0"));
  }
  b.register("cart", b.box("cart", [0.8, 0.9, 0.5], [-1, 0.45, 2.2], b.mat("#2a5a8a")));
  b.register("bucket", b.cylinder("bucket", 0.4, 0.3, [1, 0.2, 3], b.mat("#e8c020")));
  for (let i = 0; i < 3; i++) {
    b.sign("wet-" + i, ["清掃中", "足元注意"], [0.4, 0.5], [-2 + i * 2.5, 0.5, 8 + i * 1.5], Math.PI, { bg: "#e8c020", fg: "#111" });
  }
  b.sign("rule", ["清掃チェック表", "未了 ✕　　済 ○"], [1.2, 0.5], [-5.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("office", [-3, 2.7, 4], "#f0f4ff", 0.4, 9, true);
  b.lamp("office", [3, 2.7, 10], "#f0f4ff", 0.4, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("worker", [5.2, 0, 8], { ...fig, cloth: "#2a5a8a" }, false).rotation.y = -Math.PI / 2;
  b.figure("boss", [0, 0, 13.2], { ...fig, cloth: "#1a1a22", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
