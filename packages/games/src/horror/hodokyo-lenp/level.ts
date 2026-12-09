import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 国道をまたぐ歩道橋（x=-1.4〜1.4, z=0〜34）。両側は手すり（背の高い壁）、下を国道が通る。
 * 手すりの数字札 n-1〜n-6（東側）、n-4b（差し替え）、人影 umbrella（遠くの傘の人）、back（背後）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const deck = b.mat("#5a5c5e");
  const rail = b.mat("#6a7a7a");
  const sky = b.mat("#04060a");
  b.room("bridge", [0, 0, 17], 2.8, 34, 6, { floor: deck, wall: rail, ceiling: sky }, []);
  b.box("rail-e", [0.1, 1.2, 34], [1.35, 0.6, 17], rail);
  b.box("rail-w", [0.1, 1.2, 34], [-1.35, 0.6, 17], rail);
  b.box("rain-roof", [3, 0.1, 6], [0, 2.8, 4], b.mat("#3a3e40"), { collide: false });

  const nums = [1, 2, 3, 4, 5, 6];
  nums.forEach((k, i) => {
    b.sign("n-" + k, [String(k * 4)], [0.3, 0.3], [1.28, 1.0, 5 + i * 5], -Math.PI / 2, { bg: "#d8d8c0", fg: "#222" });
  });
  b.sign("n-4b", ["１４"], [0.3, 0.3], [1.28, 1.0, 20], -Math.PI / 2, { bg: "#d8d8c0", fg: "#822" }).setEnabled(false);
  b.sign("rule", ["歩道橋　全長　三十四歩", "走らないでください"], [1.4, 0.5], [0, 2.3, 0.4], 0, { bg: "#e8e4d0", fg: "#222" });
  b.sign("end", ["階段　↓"], [1.0, 0.3], [0, 2.0, 33.9], Math.PI, { bg: "#d8d4c0", fg: "#222" });

  b.lamp("a", [0, 3.4, 6], "#e8f0d0", 0.7, 9, true);
  b.lamp("b", [0, 3.4, 17], "#e8f0d0", 0.7, 9, true);
  b.lamp("c", [0, 3.4, 28], "#e8f0d0", 0.7, 9, true);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a34", hair: "#080808", eyes: "#000000", height: 1.0 };
  const u = b.figure("umbrella", [0, 0, 31], { ...fig, cloth: "#1a2030" }, false);
  u.rotation.y = Math.PI;
  b.figure("back", [0, 0, 1.0], { ...fig, longHair: true }, false);
  return {};
};
