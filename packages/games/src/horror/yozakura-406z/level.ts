import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜の公園の桜並木（x=-8〜8, z=0〜28）。中央に自分のシート sheet（青い床板）と四隅の石 rock-1〜rock-4。
 * 桜 tree-0〜（円柱＋球）、提灯 lantern（group）、人影 p1〜p3（他のシートの上）、blossom（頭上の花びら演出用）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const grass = b.mat("#2a3a2a");
  const sky = b.mat("#04060c");
  const trunk = b.mat("#3a2a20");
  const bloom = b.mat("#e8b8c8");
  b.room("park", [0, 0, 14], 16, 28, 7, { floor: grass, wall: b.mat("#0c1018"), ceiling: sky }, []);
  for (let i = 0; i < 6; i++) {
    const x = i % 2 === 0 ? -5 : 5;
    const z = 5 + i * 4;
    b.cylinder("trunk-" + i, 3, 0.7, [x, 1.5, z], trunk);
    b.cylinder("bloom-" + i, 2.4, 4.5, [x, 4.0, z], bloom, { collide: false });
  }
  b.box("sheet", [3, 0.03, 3], [0, 0.02, 14], b.mat("#2a5ab0"), { collide: false });
  [[-1.4, 12.6], [1.4, 12.6], [-1.4, 15.4], [1.4, 15.4]].forEach(([x, z], i) => {
    const r = b.box("rock-" + (i + 1), [0.3, 0.2, 0.3], [x ?? 0, 0.1, z ?? 0], b.mat("#6a6a62"));
    b.register("rock-" + (i + 1), r);
  });
  b.sign("note", ["営業部　花見", "場所取り　あなた"], [1.0, 0.4], [0, 1.0, 12.5], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.sign("start", ["桜並木　夜間　立入禁止"], [1.6, 0.35], [0, 2.0, 0.2], 0, { bg: "#e8c840", fg: "#111" });

  b.lamp("lantern", [-3, 2.8, 8], "#ff9a50", 0.7, 9, true);
  b.lamp("lantern", [3, 2.8, 14], "#ff9a50", 0.7, 9, true);
  b.lamp("lantern", [-3, 2.8, 20], "#ff9a50", 0.7, 9, true);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a34", hair: "#060606", eyes: "#000000", height: 1.0 };
  const mk = (n: string, x: number, z: number) => {
    const f = b.figure(n, [x, 0, z], { ...fig }, false);
    f.rotation.y = Math.PI / 2;
  };
  mk("p1", -4.2, 10);
  mk("p2", 4.2, 18);
  mk("p3", -4.2, 22);
  return {};
};
