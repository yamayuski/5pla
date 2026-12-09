import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 自然史博物館の恐竜ホール（x=-6〜6, z=0〜24）。中央に全身骨格 dino（箱の組み合わせ）、頭部 skull が首の先。
 * 説明板 plate、骨格の頭 skull（registered）、人影 guard（展示ケースの陰）、ホール奥の非常口 exit-door。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8678");
  const wall = b.mat("#c8c4b0");
  const ceil = b.mat("#d8d4c0");
  const bone = b.mat("#d8d0b8");
  const glass = b.mat("#a0b8c0", { alpha: 0.2 });
  b.room("hall", [0, 0, 12], 12, 24, 5, { floor, wall, ceiling: ceil }, []);
  b.box("base", [3.6, 0.4, 10], [0, 0.2, 12], b.mat("#5a5040"));
  b.box("spine", [0.3, 0.3, 8], [0, 2.1, 12], bone);
  b.box("rib-1", [1.8, 0.3, 0.3], [0, 1.6, 10], bone, { collide: false });
  b.box("rib-2", [1.8, 0.3, 0.3], [0, 1.6, 12], bone, { collide: false });
  b.box("rib-3", [1.8, 0.3, 0.3], [0, 1.6, 14], bone, { collide: false });
  b.box("leg-l", [0.3, 1.6, 0.3], [-0.8, 1.0, 12], bone, { collide: false });
  b.box("leg-r", [0.3, 1.6, 0.3], [0.8, 1.0, 12], bone, { collide: false });
  b.box("neck", [0.25, 1.2, 0.25], [0, 2.8, 7.5], bone, { collide: false });
  const sk = b.box("skull", [0.5, 0.5, 1.3], [0, 3.4, 7.0], bone, { collide: false });
  b.register("skull", sk);
  b.box("tail", [0.25, 0.25, 4], [0, 1.6, 17.5], bone, { collide: false });
  for (let i = 0; i < 3; i++) {
    const c = b.box("case-" + i, [1.2, 1.6, 1.2], [-5 + (i % 2) * 0.4, 0.8, 5 + i * 6], glass);
    c.isPickable = false;
  }
  b.door("exit-door", [-0.5, 0, 23.9], 1.0, 2.2, 0, b.mat("#7a7a70"), { locked: true, interactive: false });

  b.sign("plate", ["ティラノサウルス（複製）", "頭部：前方を向く"], [1.2, 0.5], [-2.2, 1.0, 7.5], Math.PI / 2, { bg: "#e8e0c0", fg: "#222" });
  b.sign("hours", ["閉館　十七時", "夜間警備　一名"], [1.2, 0.4], [0, 2.4, 0.2], 0, { bg: "#d8d4c0", fg: "#222" });
  b.sign("exit", ["非常口"], [0.7, 0.25], [0, 2.8, 23.8], Math.PI, { bg: "#0c6a2c", fg: "#fff", glow: 0.7 });

  b.lamp("hall", [0, 4.6, 5], "#fff0d0", 0.7, 12, true);
  b.lamp("hall", [0, 4.6, 12], "#fff0d0", 0.7, 12, true);
  b.lamp("hall", [0, 4.6, 19], "#fff0d0", 0.7, 12, true);

  const fig = { skin: "#b8b4ac", cloth: "#2a3a5a", hair: "#080808", eyes: "#000000", height: 1.0 };
  const g = b.figure("guard", [-5, 0, 11], { ...fig }, false);
  g.rotation.y = Math.PI / 2;
  return {};
};
