import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜の通学路（x=-4〜4, z=0〜36）。一本道。左右に塀と電柱、黄色い旗 flag-1〜flag-5（看板）、「こども110番」の家 house-110。
 * 歩道橋の影 bridge、人影 child（道の先）、stranger（背後）、ランドセル bag（看板）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#3a3c40");
  const sky = b.mat("#04060c");
  const wallM = b.mat("#6a6458");
  b.room("road", [0, 0, 18], 8, 36, 5, { floor: road, wall: b.mat("#0c1018"), ceiling: sky }, []);
  b.box("fence-l", [0.2, 1.8, 36], [-3.8, 0.9, 18], wallM);
  b.box("fence-r", [0.2, 1.8, 36], [3.8, 0.9, 18], wallM);
  for (let i = 0; i < 5; i++) {
    b.cylinder("pole-" + (i + 1), 5, 0.3, [-3.4, 2.5, 5 + i * 7], b.mat("#5a5a58"), { collide: false });
    b.sign("flag-" + (i + 1), [String(i + 1) + "本目"], [0.4, 0.4], [-3.0, 1.8, 5 + i * 7], Math.PI / 2, { bg: "#e8d838", fg: "#222" });
  }
  b.sign("house-110", ["こども110番", "夜間　不在"], [0.8, 0.5], [3.7, 1.5, 22], -Math.PI / 2, { bg: "#e8a8b8", fg: "#222" });
  b.sign("school", ["小学校　←　あと　五百メートル"], [1.4, 0.35], [0, 2.4, 35.9], Math.PI, { bg: "#d8e8f8", fg: "#222" });
  b.sign("bag", ["ランドセル", "（背中）"], [0.4, 0.3], [0, 1.3, 0.5], 0, { bg: "#6a2a2a", fg: "#e8c8c8" });
  b.sign("memo", ["夜の通学路を歩く", "あの頃のように"], [1.0, 0.4], [0, 1.8, 0.2], 0, { bg: "#f4f0d8", fg: "#222" });

  b.lamp("lamp", [0, 4.6, 6], "#ffe0a0", 0.6, 11, true);
  b.lamp("lamp", [0, 4.6, 18], "#ffe0a0", 0.6, 11, true);
  b.lamp("lamp", [0, 4.6, 30], "#ffe0a0", 0.6, 11, true);

  const fig = { skin: "#b8b4ac", cloth: "#3a4a6a", hair: "#060606", eyes: "#000000", height: 0.7 };
  const c = b.figure("child", [0, 0, 26], { ...fig }, false);
  c.rotation.y = 0;
  const s = b.figure("stranger", [0, 0, 4], { ...fig, height: 1.1, cloth: "#1a1a1a", longHair: true }, false);
  s.rotation.y = 0;
  return {};
};
