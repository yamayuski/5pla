import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 献血ルーム。待合室（x=-4〜4, z=0〜10）と奥の採血ブース（z=10〜16）。
 * ticket（番号札発券機）、board（呼出番号）、booth-sign（採血ブース）、人影 w1〜w3、看護師 nurse。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c2b4");
  const wall = b.mat("#ece8e0");
  const ceil = b.mat("#f4f2ec");
  const seat = b.mat("#b4443c");
  const bed = b.mat("#8fa6b4");
  const plain = { floor, wall, ceiling: ceil };

  b.room("wait", [0, 0, 5], 8, 10, 2.8, plain, ["n", "s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#7a8088"), { locked: true, interactive: false });
  b.wallWithGap("mid", "x", [0, 0, 10], 8, 2.8, [2.2, 0.9, 2.1], wall);
  b.door("booth-door", [1.75, 0, 10], 0.9, 2.1, 0, b.mat("#dcd6c8"), { locked: true, interactive: false });
  b.room("booth", [0, 0, 13], 8, 6, 2.8, { floor: b.mat("#a8b2b6"), wall: b.mat("#d8e0e2"), ceiling: ceil }, ["s"]);

  for (let i = 0; i < 4; i++) {
    b.box("seat-" + i, [3.2, 0.45, 0.5], [-2.2, 0.25, 2.2 + i * 1.8], seat, { collide: false });
  }
  b.box("counter", [3.4, 1.0, 0.7], [2.2, 0.5, 6.5], b.mat("#e0dcd0"));
  b.box("bed-1", [0.8, 0.55, 2.0], [-2.5, 0.3, 13.5], bed);
  b.box("bed-2", [0.8, 0.55, 2.0], [0, 0.3, 13.5], bed);
  b.box("bed-3", [0.8, 0.55, 2.0], [2.5, 0.3, 13.5], bed);

  b.sign("ticket", ["番号札", "お取りください"], [0.7, 0.4], [3.4, 1.3, 1.2], -Math.PI / 2, { bg: "#2c5e8a", fg: "#fff" });
  b.sign("board", ["ただいまの呼出", "０８番"], [2.4, 0.9], [0, 2.1, 9.95], 0, { bg: "#101010", fg: "#ff5a3c", glow: 0.9 });
  b.sign("poster", ["ご協力ありがとうございます", "本日の受付人数　０名"], [1.6, 0.6], [-3.95, 1.6, 6], Math.PI / 2, { bg: "#f4f0e8", fg: "#333" });
  b.sign("booth-sign", ["採血ブース", "→ 四番"], [0.8, 0.3], [2.2, 2.35, 9.9], Math.PI, { bg: "#e8e8e0", fg: "#222" });
  b.sign("last", ["本日の受付は終了しました"], [1.4, 0.3], [0, 2.4, 0.1], Math.PI, { bg: "#d8d0c0", fg: "#222" });

  b.lamp("wait", [-1.5, 2.6, 3], "#f4f6ff", 0.6, 8, true);
  b.lamp("wait", [1.5, 2.6, 7], "#f4f6ff", 0.6, 8, true);
  b.lamp("booth", [0, 2.6, 13], "#e8f4ff", 0.5, 8, true).light.setEnabled(false);

  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("w1", [-2.2, 0, 2.2], { ...fig, cloth: "#5a4a40" }, false);
  b.figure("w2", [-2.2, 0, 4.0], { ...fig, cloth: "#3c4a5a", longHair: true }, false);
  b.figure("w3", [-2.2, 0, 5.8], { ...fig, cloth: "#4a4a4a" }, false);
  const nurse = b.figure("nurse", [0, 0, 14.5], { ...fig, cloth: "#e8ecec", longHair: true }, false);
  nurse.rotation.y = Math.PI;
  return {};
};
