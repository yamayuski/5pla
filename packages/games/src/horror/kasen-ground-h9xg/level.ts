import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 河川敷の野球グラウンド（x=-10〜10, z=0〜30）。バックネット裏（z=0〜3）からスタート、外野は z=30 側。
 * 照明塔 tower-a/b/c（group）、スイッチ switch-a/b/c、人影 p1〜p3（外野）、キャッチャー catcher。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const dirt = b.mat("#6a5a40");
  const grass = b.mat("#2c4a2c");
  const sky = b.mat("#06080e");
  const steel = b.mat("#5a5e60");
  const plain = { floor: dirt, wall: b.mat("#10141a"), ceiling: sky };

  b.room("field", [0, 0, 15], 20, 30, 9, plain, []);
  b.box("grass-out", [20, 0.02, 14], [0, 0.01, 23], grass, { collide: false });
  b.box("backnet", [8, 3.5, 0.1], [0, 1.75, 1.0], b.mat("#304030", { alpha: 0.4 }), { collide: false });
  ["home", "first", "second", "third"].forEach((n, i) => {
    const pos: Array<[number, number]> = [[0, 4], [6, 10], [0, 16], [-6, 10]];
    const p = pos[i] ?? [0, 0];
    b.box("base-" + n, [0.5, 0.06, 0.5], [p[0] ?? 0, 0.04, p[1] ?? 0], b.mat("#e8e8e0"), { collide: false });
  });
  b.cylinder("pole-a", 8, 0.3, [-8, 4, 8], steel);
  b.cylinder("pole-b", 8, 0.3, [8, 4, 17], steel);
  b.cylinder("pole-c", 8, 0.3, [-8, 4, 25], steel);

  b.sign("switch-a", ["照明A　入", "手動"], [0.5, 0.3], [-7.6, 1.5, 8], Math.PI / 2, { bg: "#f0f0e0", fg: "#222" });
  b.sign("switch-b", ["照明B　入", "手動"], [0.5, 0.3], [7.6, 1.5, 17], -Math.PI / 2, { bg: "#f0f0e0", fg: "#222" });
  b.sign("switch-c", ["照明C　入", "手動"], [0.5, 0.3], [-7.6, 1.5, 25], Math.PI / 2, { bg: "#f0f0e0", fg: "#222" });
  b.sign("scoreboard", ["守備　９名", "夜間使用　無人"], [2, 0.7], [0, 2.4, 29.9], Math.PI, { bg: "#102010", fg: "#e0f0c0", glow: 0.5 });
  b.sign("rule", ["使用後は照明を切ること"], [1.6, 0.3], [0, 2.2, 0.9], 0, { bg: "#e8e4d0", fg: "#222" });

  b.lamp("tower-a", [-8, 7.8, 8], "#fff4d0", 0.9, 16, true).light.setEnabled(false);
  b.lamp("tower-b", [8, 7.8, 17], "#fff4d0", 0.9, 16, true).light.setEnabled(false);
  b.lamp("tower-c", [-8, 7.8, 25], "#fff4d0", 0.9, 16, true).light.setEnabled(false);

  const fig = { skin: "#b8b4ac", cloth: "#d8d8d0", hair: "#080808", eyes: "#000000", height: 1.0 };
  const rot = (n: string, x: number, z: number) => {
    const f = b.figure(n, [x, 0, z], { ...fig }, false);
    f.rotation.y = Math.PI;
  };
  rot("p1", -5, 20);
  rot("p2", 4, 23);
  rot("p3", 0, 27);
  const cat = b.figure("catcher", [0, 0, 2.2], { ...fig, cloth: "#1a1a1e" }, false);
  cat.rotation.y = Math.PI;
  return {};
};
