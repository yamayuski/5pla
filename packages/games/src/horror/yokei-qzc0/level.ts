import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 養鶏場の長い鶏舎（x=-3〜3, z=0〜30）。両側に鶏のケージ棚（cage）、中央が通路。奥に事務所の扉 office-door。
 * 卵カウンター counter、換気扇 fan（音源）、人影 farmer（通路の奥）、back（背後）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a58");
  const wall = b.mat("#8a8a78");
  const ceil = b.mat("#5a5a4e");
  const cage = b.mat("#8a9090");
  const straw = b.mat("#b89c58");
  b.room("barn", [0, 0, 15], 6, 30, 3, { floor, wall, ceiling: ceil }, []);
  for (let i = 0; i < 6; i++) {
    b.box("cage-l-" + i, [1.2, 1.8, 3.2], [-2.2, 0.9, 3 + i * 4.6], cage);
    b.box("cage-r-" + i, [1.2, 1.8, 3.2], [2.2, 0.9, 3 + i * 4.6], cage);
    b.box("straw-l-" + i, [1.0, 0.1, 3.0], [-2.2, 1.85, 3 + i * 4.6], straw, { collide: false });
  }
  b.door("office-door", [-0.5, 0, 29.9], 1.0, 2.1, 0, b.mat("#6a5a40"), { locked: true, interactive: false });
  const fan = b.box("fan", [0.6, 0.6, 0.1], [0, 2.6, 0.2], cage, { collide: false });
  b.register("fan", fan);

  b.sign("counter", ["本日の産卵数", "０　個"], [0.8, 0.5], [-0.8, 1.6, 0.2], 0, { bg: "#f8f4e0", fg: "#222" });
  b.sign("tag", ["第三鶏舎", "飼育羽数　１０００羽"], [1.0, 0.4], [0, 2.2, 29.85], Math.PI, { bg: "#e8e0c0", fg: "#222" });
  b.sign("note", ["見回り　一人で　夜間　禁止"], [1.2, 0.3], [1.5, 1.8, 14], -Math.PI / 2, { bg: "#e8c840", fg: "#111" });

  b.lamp("barn", [0, 2.7, 6], "#ffe0a0", 0.5, 9, true);
  b.lamp("barn", [0, 2.7, 15], "#ffe0a0", 0.5, 9, true);
  b.lamp("barn", [0, 2.7, 24], "#ffe0a0", 0.5, 9, true);

  const fig = { skin: "#b8b4ac", cloth: "#4a4a3a", hair: "#080808", eyes: "#000000", height: 1.0 };
  const f = b.figure("farmer", [0, 0, 22], { ...fig }, false);
  f.rotation.y = 0;
  const bk = b.figure("back", [0, 0, 2.0], { ...fig, longHair: true }, false);
  void bk;
  return {};
};
