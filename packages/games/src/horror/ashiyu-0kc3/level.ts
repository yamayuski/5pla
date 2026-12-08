import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 温泉街の屋根付き足湯（x=-5〜5, z=0〜18）。中央に長い湯船 bath、周囲にベンチ、靴棚 shoes、湯気（フォグ）。
 * 時計 clock、案内 rule、靴 shoe-1〜shoe-4（ベンチの足元）、人影 p1〜p3（ベンチ）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const stone = b.mat("#7a7a70");
  const wood = b.mat("#6a4a30");
  const water = b.mat("#6a9aa0", { alpha: 0.5 });
  const roof = b.mat("#3a2a20");
  b.room("onsen", [0, 0, 9], 10, 18, 3.2, { floor: stone, wall: b.mat("#4a3a2c"), ceiling: roof }, []);
  const bath = b.box("bath", [3, 0.3, 12], [0, 0.1, 9], water, { collide: true });
  bath.isPickable = false;
  b.register("bath", bath);
  for (let i = 0; i < 4; i++) {
    b.box("bench-l-" + i, [0.6, 0.45, 2.4], [-2.4, 0.23, 4.5 + i * 3.0], wood, { collide: false });
    b.box("bench-r-" + i, [0.6, 0.45, 2.4], [2.4, 0.23, 4.5 + i * 3.0], wood, { collide: false });
  }
  const spots: Array<[number, number]> = [[-3.2, 5], [3.2, 8], [-3.2, 11], [3.2, 14]];
  spots.forEach(([x, z], i) => {
    const m = b.box("shoe-" + (i + 1), [0.25, 0.1, 0.4], [x ?? 0, 0.06, z ?? 0], b.mat("#2a2a30"), { collide: false });
    b.register("shoe-" + (i + 1), m);
    m.setEnabled(i < 1);
  });

  b.sign("rule", ["足湯　二十二時まで", "ご利用　お一人様　ずつ"], [1.4, 0.45], [0, 2.1, 0.2], 0, { bg: "#e8e0c8", fg: "#222" });
  b.sign("clock", ["午前　一時四十分"], [0.8, 0.3], [-4.95, 2.0, 9], Math.PI / 2, { bg: "#f4f0e0", fg: "#222" });
  b.sign("towel", ["タオル　貸出　終了"], [0.6, 0.25], [4.95, 1.4, 4], -Math.PI / 2, { bg: "#f0e8c0", fg: "#222" });
  b.sign("exit", ["出口"], [0.6, 0.25], [0, 2.4, 17.9], Math.PI, { bg: "#0c6a2c", fg: "#fff", glow: 0.6 });

  b.lamp("onsen", [0, 3.0, 4], "#ffd090", 0.5, 8, true);
  b.lamp("onsen", [0, 3.0, 12], "#ffd090", 0.5, 8, true);

  const fig = { skin: "#d0cbc0", cloth: "#4a5a6a", hair: "#060606", eyes: "#000000", height: 1.0, longHair: true };
  const mk = (n: string, x: number, z: number, ry: number) => {
    const f = b.figure(n, [x, 0.45, z], { ...fig, height: 0.8 }, false);
    f.rotation.y = ry;
  };
  mk("p1", -2.4, 8, Math.PI / 2);
  mk("p2", 2.4, 11, -Math.PI / 2);
  mk("p3", -2.4, 14, Math.PI / 2);
  return {};
};
