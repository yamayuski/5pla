import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 市民プール（x=-7〜7, z=0〜22）。入口は南（z=0）、監視台 tower（x=5, z=11）。水面 water の上に人影。
 * whistle（笛）、ring-board（浮き輪の数）、人影 s1〜s3（水面）、lifeguard（監視台の人）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const tile = b.mat("#b8d0d8");
  const wall = b.mat("#d8e4e8");
  const ceil = b.mat("#e8f0f2");
  const water = b.mat("#2a7a9a", { alpha: 0.55 });
  const rope = b.mat("#e86a3c");

  b.room("pool", [0, 0, 11], 14, 22, 5, { floor: tile, wall, ceiling: ceil }, []);
  b.door("entrance", [-0.6, 0, 0.1], 1.2, 2.1, 0, b.mat("#7a8a90"), { locked: false, interactive: false });
  const w = b.box("water", [8, 0.4, 16], [-1.5, 0.15, 12], water, { collide: true });
  w.isPickable = false;
  b.register("water", w);
  for (let i = 0; i < 3; i++) {
    b.box("lane-" + i, [0.05, 0.08, 16], [-3.5 + i * 2, 0.4, 12], rope, { collide: false });
  }
  b.box("tower", [0.8, 1.6, 0.8], [5, 0.8, 11], b.mat("#e8e8e0"));
  b.box("tower-seat", [1.0, 0.1, 1.0], [5, 1.65, 11], b.mat("#c8c8c0"), { collide: false });
  b.box("bench", [2.4, 0.45, 0.5], [-5.5, 0.23, 3], b.mat("#8aa0a8"));

  b.sign("whistle", ["笛", "監視員用"], [0.4, 0.3], [4.55, 1.3, 11], Math.PI / 2, { bg: "#e8e0a0", fg: "#222" });
  b.sign("ring-board", ["浮き輪　３", "本日の使用　なし"], [1.2, 0.5], [0, 2.0, 21.9], Math.PI, { bg: "#f4f4e8", fg: "#222" });
  b.sign("depth", ["水深　一・二ｍ"], [1.4, 0.3], [-6.95, 1.5, 12], Math.PI / 2, { bg: "#2a5a7a", fg: "#fff" });
  b.sign("rules", ["飛び込み禁止", "監視員の指示に従うこと"], [1.4, 0.5], [0, 1.6, 0.3], 0, { bg: "#f0e8c0", fg: "#222" });

  b.lamp("pool", [-3, 4.6, 6], "#e8f4ff", 0.8, 14, true);
  b.lamp("pool", [3, 4.6, 16], "#e8f4ff", 0.8, 14, true);
  b.lamp("under", [-1.5, 0.1, 12], "#6ad8ff", 0.5, 9, true).light.setEnabled(false);

  const fig = { skin: "#9aa8a8", cloth: "#2a4a5a", hair: "#06080a", eyes: "#000000", height: 1.0, longHair: true };
  const s1 = b.figure("s1", [-3.5, 0.35, 9], { ...fig }, false);
  s1.rotation.y = Math.PI;
  const s2 = b.figure("s2", [-1.5, 0.35, 14], { ...fig }, false);
  s2.rotation.y = Math.PI;
  const s3 = b.figure("s3", [-0.5, 0.35, 18], { ...fig }, false);
  s3.rotation.y = Math.PI;
  const lg = b.figure("lifeguard", [5, 1.7, 11], { ...fig, cloth: "#c8382c" }, false);
  lg.rotation.y = -Math.PI / 2;
  return {};
};
