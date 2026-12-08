import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 家の床下（x=-3〜3, z=0〜26）。天井が低い（約1.9m）。束石と柱 post-1〜post-6 が並び、奥に点検口 hatch。
 * 点検札 tag（柱番号）、人影 crawler（背後の暗がり）、front（前方の暗がり）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const soil = b.mat("#4a3e30");
  const wood = b.mat("#6a5038");
  const stone = b.mat("#6a6a60");
  b.room("under", [0, 0, 13], 6, 26, 1.9, { floor: soil, wall: b.mat("#2a2018"), ceiling: wood }, []);
  for (let r = 0; r < 6; r++) {
    for (const x of [-1.8, 1.8]) {
      b.box("stone-" + r + "-" + (x < 0 ? "l" : "r"), [0.5, 0.25, 0.5], [x, 0.13, 3 + r * 4], stone);
      b.box("post-" + r + "-" + (x < 0 ? "l" : "r"), [0.22, 1.7, 0.22], [x, 1.0, 3 + r * 4], wood);
    }
  }
  b.box("pipe", [0.2, 0.2, 24], [0, 0.35, 13], b.mat("#5a5e60"), { collide: false });
  b.door("hatch", [-0.4, 0, 25.9], 0.8, 1.7, 0, b.mat("#8a7a60"), { locked: true, interactive: false });

  b.sign("tag-1", ["柱　一"], [0.3, 0.15], [-1.68, 1.2, 3], Math.PI / 2, { bg: "#e8e0c0", fg: "#222" });
  b.sign("tag-2", ["柱　二"], [0.3, 0.15], [-1.68, 1.2, 7], Math.PI / 2, { bg: "#e8e0c0", fg: "#222" });
  b.sign("tag-3", ["柱　四"], [0.3, 0.15], [-1.68, 1.2, 11], Math.PI / 2, { bg: "#e8e0c0", fg: "#222" });
  b.sign("tag-4", ["柱　七"], [0.3, 0.15], [-1.68, 1.2, 15], Math.PI / 2, { bg: "#e8e0c0", fg: "#222" });
  b.sign("hatch-sign", ["点検口", "←　ここから出る"], [0.8, 0.3], [0, 1.5, 25.85], Math.PI, { bg: "#e8e0c0", fg: "#222" });
  b.sign("start", ["床下　点検用紙", "柱の傷み　白アリの有無"], [0.9, 0.4], [0, 1.2, 0.2], 0, { bg: "#f4f0d8", fg: "#222" });

  b.lamp("lamp", [0, 1.4, 1.5], "#ffe8c0", 0.5, 8, true);

  const fig = { skin: "#b8b4ac", cloth: "#4a4034", hair: "#060606", eyes: "#000000", height: 0.9, longHair: true };
  const c = b.figure("crawler", [0, 0, 3], { ...fig }, false);
  c.rotation.y = 0;
  const f = b.figure("front", [0, 0, 22], { ...fig }, false);
  f.rotation.y = Math.PI;
  return {};
};
