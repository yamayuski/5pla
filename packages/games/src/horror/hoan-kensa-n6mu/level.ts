import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 空港の保安検査場（x=-5〜5, z=0〜16）。ゲートのレーン（x=-2〜2）、ベルトコンベア belt、X線モニター monitor。
 * トレー tray-1〜tray-3、ゲート gate、人影 passenger（ゲートの向こう）、officer（検査員）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8aaa8");
  const wall = b.mat("#d8dcdc");
  const ceil = b.mat("#e8eaea");
  const belt = b.mat("#2a2c30");
  const steel = b.mat("#8a9090");
  b.room("area", [0, 0, 8], 10, 16, 3.2, { floor, wall, ceiling: ceil }, []);
  b.box("belt-body", [1.0, 0.9, 6], [-2.5, 0.45, 8], belt);
  b.box("belt-tunnel", [1.4, 1.2, 1.6], [-2.5, 1.2, 10.5], steel);
  b.box("gate-l", [0.2, 2.2, 0.4], [1.0, 1.1, 12], steel);
  b.box("gate-r", [0.2, 2.2, 0.4], [3.0, 1.1, 12], steel);
  b.box("gate-top", [2.2, 0.2, 0.4], [2.0, 2.3, 12], steel, { collide: false });
  b.box("rail", [0.1, 1.0, 6], [0.5, 0.5, 8], steel);
  ["tray-1", "tray-2", "tray-3"].forEach((n, i) => {
    const t = b.box(n, [0.6, 0.08, 0.4], [-2.5, 0.94, 5.8 + i * 1.5], b.mat("#c8c8c0"), { collide: false });
    b.register(n, t);
  });

  b.sign("monitor", ["Ｘ線モニター", "異常なし"], [0.9, 0.55], [-3.6, 1.5, 9], Math.PI / 2, { bg: "#0a1a2a", fg: "#7fd8ff", glow: 0.7 });
  b.sign("rule", ["保安検査", "液体・刃物の持ち込み禁止"], [1.6, 0.5], [0, 2.4, 0.2], 0, { bg: "#2a4a7a", fg: "#fff" });
  b.sign("gate", ["ゲート　通過後は戻れません"], [1.2, 0.3], [2.0, 2.0, 11.8], Math.PI, { bg: "#e8e0c0", fg: "#822" });
  b.sign("board", ["本日の便　１便　出発　未定"], [1.8, 0.4], [0, 2.5, 15.9], Math.PI, { bg: "#101010", fg: "#ffd040", glow: 0.6 });

  b.lamp("area", [-2, 3.0, 4], "#f0f6ff", 0.6, 10, true);
  b.lamp("area", [2, 3.0, 10], "#f0f6ff", 0.6, 10, true);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a34", hair: "#080808", eyes: "#000000", height: 1.0 };
  const p = b.figure("passenger", [2.0, 0, 13.5], { ...fig }, false);
  p.rotation.y = Math.PI;
  const o = b.figure("officer", [-2.5, 0, 11.5], { ...fig, cloth: "#1a2a4a", longHair: true }, false);
  o.rotation.y = Math.PI;
  return {};
};
