import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 事務所の給湯室（x=-2〜2, z=0〜6）と、廊下（z=6〜20）。給湯室の奥にポット pot、流し sink、食器棚 shelf、マグカップ mug-1〜mug-5。
 * 廊下の突き当たりに会議室の扉 meeting-door、人影 colleague（給湯室の入口）、back（廊下）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a498");
  const wall = b.mat("#e0ddd0");
  const ceil = b.mat("#ecebe0");
  const steel = b.mat("#8a8e92");
  b.room("pantry", [0, 0, 3], 4, 6, 2.5, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("pn", "x", [0, 0, 6], 4, 2.5, [0, 0.9, 2.0], wall);
  b.door("pantry-door", [-0.45, 0, 6], 0.9, 2.0, 0, b.mat("#8a7a60"), { locked: false, interactive: false, open: true });
  b.room("corridor", [0, 0, 13], 3, 14, 2.5, { floor: b.mat("#6a6a68"), wall, ceiling: ceil }, ["n", "s"]);
  b.wallWithGap("cn", "x", [0, 0, 20], 3, 2.5, [0, 0.9, 2.1], wall);
  b.door("meeting-door", [-0.45, 0, 20], 0.9, 2.1, 0, b.mat("#7a6a50"), { locked: true, interactive: false });
  b.room("meeting", [0, 0, 24], 6, 8, 2.5, { floor: b.mat("#7a7a70"), wall, ceiling: ceil }, ["s"]);
  b.box("sink", [1.4, 0.9, 0.6], [-1.2, 0.45, 0.5], steel);
  b.box("shelf", [1.4, 1.8, 0.4], [1.2, 0.9, 0.4], b.mat("#c8c0a8"));
  const pot = b.box("pot", [0.4, 0.5, 0.4], [1.2, 1.1, 5.6], steel);
  b.register("pot", pot);
  for (let i = 0; i < 5; i++) {
    const m = b.box("mug-" + (i + 1), [0.12, 0.14, 0.12], [-1.55 + i * 0.28, 0.97, 0.5], b.mat("#e8e8e0"), { collide: false });
    b.register("mug-" + (i + 1), m);
    m.setEnabled(i < 1);
  }
  b.sign("pot-sign", ["電気ポット", "保温中"], [0.4, 0.2], [1.2, 1.4, 5.35], Math.PI, { bg: "#c8c8c0", fg: "#222" });
  b.sign("plug", ["コンセント", "抜けています"], [0.4, 0.2], [-1.99, 1.0, 3], Math.PI / 2, { bg: "#e8e0c8", fg: "#822" });
  b.sign("rule", ["使ったカップは各自洗うこと", "今日のカップ　１個"], [1.4, 0.45], [0, 1.9, 0.12], 0, { bg: "#f4f0d8", fg: "#222" });
  b.sign("meeting-sign", ["会議室　使用中"], [0.8, 0.25], [0, 2.3, 19.9], Math.PI, { bg: "#e8c840", fg: "#111" });

  b.lamp("pantry", [0, 2.3, 3], "#fff4d8", 0.5, 7, true);
  b.lamp("corr", [0, 2.3, 10], "#fff4d8", 0.4, 8, true);
  b.lamp("corr", [0, 2.3, 17], "#fff4d8", 0.4, 8, true);
  b.lamp("meet", [0, 2.3, 24], "#fff4d8", 0.4, 8, true).light.setEnabled(false);

  const fig = { skin: "#b8b4ac", cloth: "#3a3a46", hair: "#060606", eyes: "#000000", height: 1.0 };
  const c = b.figure("colleague", [0, 0, 7], { ...fig }, false);
  c.rotation.y = Math.PI;
  b.figure("back", [0, 0, 12], { ...fig, longHair: true }, false);
  return {};
};
