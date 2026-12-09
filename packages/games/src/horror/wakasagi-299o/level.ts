import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 凍結湖の上（x=-8〜8, z=0〜26）。中央に釣りテント tent（箱）、穴 hole-1〜hole-3（氷の穴）、岸の灯り。
 * 竿 rod（看板）、人影 f1〜f3（氷上遠方）、under（穴の中）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const ice = b.mat("#a8c8d8");
  const sky = b.mat("#04060c");
  const tent = b.mat("#c8a030");
  b.room("lake", [0, 0, 13], 16, 26, 6, { floor: ice, wall: b.mat("#0c1018"), ceiling: sky }, []);
  b.box("tent-l", [0.1, 1.8, 2.4], [-1.4, 0.9, 5], tent);
  b.box("tent-r", [0.1, 1.8, 2.4], [1.4, 0.9, 5], tent);
  b.box("tent-b", [2.8, 1.8, 0.1], [0, 0.9, 6.2], tent);
  b.box("tent-roof", [2.9, 0.1, 2.5], [0, 1.85, 5], tent, { collide: false });
  ["hole-1", "hole-2", "hole-3"].forEach((n, i) => {
    const h = b.cylinder(n, 0.03, 0.35, [-0.6 + i * 0.6, 0.02, 5.0], b.mat("#04080c"), { collide: false });
    b.register(n, h);
  });
  b.box("stool", [0.4, 0.35, 0.4], [0, 0.18, 4.2], b.mat("#6a4a30"), { collide: false });

  b.sign("rod", ["竿　三本", "アタリ　なし"], [0.6, 0.3], [0, 1.2, 6.15], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.sign("rule", ["氷厚　十五センチ", "夜明けまで　ここで待つ"], [1.4, 0.45], [0, 1.8, 0.2], 0, { bg: "#e8e0c8", fg: "#222" });
  b.sign("shore", ["岸　←　四百メートル"], [1.4, 0.3], [0, 2.2, 25.9], Math.PI, { bg: "#d8d4c0", fg: "#222" });

  b.lamp("tent", [0, 1.7, 5], "#ffd890", 0.7, 7, true);
  b.lamp("shore", [0, 3, 25], "#ffe0a0", 0.6, 12, true);

  const fig = { skin: "#b0b8bc", cloth: "#e8e8e8", hair: "#060606", eyes: "#000000", height: 1.0 };
  const mk = (n: string, x: number, z: number) => {
    const f = b.figure(n, [x, 0, z], { ...fig }, false);
    f.rotation.y = Math.PI;
  };
  mk("f1", -5, 16);
  mk("f2", 4, 20);
  mk("f3", 0, 23);
  const u = b.figure("under", [0, 0, 5.0], { ...fig, longHair: true, height: 0.5 }, false);
  void u;
  return {};
};
