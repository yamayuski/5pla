import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * マンションのロビー（x=-3〜3, z=0〜10）。宅配ボックス box-1〜3（奥壁）、郵便受け mail、
 * エレベーター lift（階数表示 floors）、出口の自動ドア exit-door。人影 resident は lift の前、courier は box の前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8680");
  const wall = b.mat("#d4d0c4");
  const ceil = b.mat("#e4e0d4");
  b.room("lobby", [0, 0, 5], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.register("box-" + (i + 1), b.box("box-" + (i + 1), [0.9, 1.4, 0.5], [-1.2 + i * 1.2, 0.7, 9.7], b.mat("#6a7a8a")));
  }
  b.register("mail", b.box("mail", [1.6, 1.0, 0.3], [-2.8, 1.2, 4], b.mat("#aaa89c"), { collide: false }));
  b.sign("floors", ["３　▲"], [0.4, 0.3], [2.9, 2.2, 5], -Math.PI / 2, { bg: "#101010", fg: "#ff4a2a", glow: 0.9 });
  b.sign("pass", ["暗証番号　四〇二", "ご自分の部屋番号をご入力ください"], [1.4, 0.5], [0, 2.3, 9.9], Math.PI, { bg: "#f0f0e8", fg: "#222" });
  b.sign("notice", ["本日の宅配　三個", "お受け取りは本人のみ"], [1.0, 0.4], [-2.95, 1.6, 7], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("lobby", [0, 2.6, 3], "#f4f8ff", 0.5, 8, true);
  b.lamp("lobby", [0, 2.6, 7], "#f4f8ff", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("resident", [2.4, 0, 5], { ...fig, cloth: "#403838", longHair: true }, false).rotation.y = -Math.PI / 2;
  b.figure("courier", [0, 0, 8.5], { ...fig, cloth: "#c8a020", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
