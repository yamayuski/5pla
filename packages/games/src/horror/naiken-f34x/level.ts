import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 築古マンションの空き部屋。廊下（x=-1.2〜1.2, z=0〜14）。玄関は z=0 側。
 * 東側 z=3.5 に洋室A、z=10.5 に「間取り図にない」納戸C、西側 z=10.5 に洋室B。突き当たりに LDK の扉。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a62");
  const wall = b.mat("#d9d4c6");
  const dark = b.mat("#6a5a48");
  const doorM = b.mat("#a89878");
  const plain = { floor, wall, ceiling: b.mat("#e8e4d8") };

  b.room("hall", [0, 0, 7], 2.4, 14, 2.5, plain, ["e", "w", "n"]);
  b.wallWithGap("end", "x", [0, 0, 14], 2.4, 2.5, [0, 0.9, 2.1], wall);
  b.door("ldk-door", [-0.45, 0, 14], 0.9, 2.1, 0, doorM, { locked: true, interactive: false });
  b.wallWithGap("e1", "z", [1.2, 0, 3.5], 7, 2.5, [0, 0.9, 2.1], wall);
  b.wallWithGap("e2", "z", [1.2, 0, 10.5], 7, 2.5, [0, 0.9, 2.1], wall);
  b.box("w1", [0.1, 2.5, 7], [-1.2, 1.25, 3.5], wall);
  b.wallWithGap("w2", "z", [-1.2, 0, 10.5], 7, 2.5, [0, 0.9, 2.1], wall);
  b.door("room-a", [1.2, 0, 3.05], 0.9, 2.1, -Math.PI / 2, doorM, { locked: true, interactive: false });
  b.door("room-b", [-1.2, 0, 10.05], 0.9, 2.1, -Math.PI / 2, doorM, { locked: true, interactive: false });
  b.door("room-c", [1.2, 0, 10.05], 0.9, 2.1, -Math.PI / 2, doorM, { locked: true, interactive: false });
  b.sign("sign-a", ["洋室A"], [0.5, 0.18], [1.17, 1.85, 3.5], Math.PI / 2, { bg: "#e8e4d8", fg: "#222" });
  b.sign("sign-b", ["洋室B"], [0.5, 0.18], [-1.17, 1.85, 10.5], -Math.PI / 2, { bg: "#e8e4d8", fg: "#222" });
  b.sign("sign-c", ["　"], [0.5, 0.18], [1.17, 1.85, 10.5], Math.PI / 2, { bg: "#d8d0c0", fg: "#222" });
  b.sign("plan", ["間取り図　2LDK", "洋室A　洋室B　LDK", "※ 納戸なし"], [0.9, 0.5], [0, 1.6, 0.1], Math.PI, { bg: "#f4f0e4", fg: "#222" });
  b.sign("ldk-sign", ["LDK"], [0.5, 0.18], [0, 2.25, 13.95], 0, { bg: "#e8e4d8", fg: "#222" });

  // 各室（廊下と同じ高さ、小さな箱）
  b.room("ra", [3.2, 0, 3.5], 4, 4, 2.5, { floor, wall, ceiling: plain.ceiling }, ["w"]);
  b.room("rb", [-3.2, 0, 10.5], 4, 4, 2.5, { floor, wall, ceiling: plain.ceiling }, ["e"]);
  b.room("rc", [3.0, 0, 10.5], 3.6, 3, 2.5, { floor: dark, wall: b.mat("#8a8272"), ceiling: plain.ceiling }, ["w"]);
  b.box("closet-a", [0.5, 2.0, 1.6], [4.9, 1.0, 3.5], dark);
  b.box("bed-mark", [1.4, 0.04, 2.0], [-3.8, 0.02, 10.5], b.mat("#7a6a58"), { collide: false });
  b.lamp("hall", [0, 2.3, 3], "#fff0cc", 0.6, 7, true);
  b.lamp("hall", [0, 2.3, 10], "#fff0cc", 0.5, 7, true);
  b.lamp("rc", [3.0, 2.3, 10.5], "#ffd890", 0.4, 5, true).light.setEnabled(false);

  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("agent", [0, 0, 12.8], { ...fig, cloth: "#20283a" }, false);
  const tenant = b.figure("tenant", [3.9, 0, 10.5], { ...fig, longHair: true, cloth: "#d8d4c8" }, false);
  tenant.rotation.y = -Math.PI / 2;
  const lamp = b.lamp("hall", [0, 2.3, 7], "#fff0cc", 0.5, 7, true);
  void lamp;
  return {};
};
