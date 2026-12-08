import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 書道教室（畳の稽古場、x=-4〜4, z=0〜12）。長机 table と座布団、壁一面の掛け軸 scrolls、お手本 model。
 * 半紙 paper-1〜paper-4（看板）、硯 inkstone、人影 sensei（上座）、student（隣の席）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const tatami = b.mat("#a8a468");
  const wall = b.mat("#e0d8b8");
  const wood = b.mat("#5a3a20");
  b.room("room", [0, 0, 6], 8, 12, 2.6, { floor: tatami, wall, ceiling: b.mat("#a89868") }, []);
  b.door("entrance", [-0.45, 0, 0.1], 0.9, 2.0, 0, b.mat("#e8e0c8"), { locked: false, interactive: false });
  b.box("table", [5, 0.4, 1.0], [0, 0.2, 7], wood);
  const ink = b.box("inkstone", [0.4, 0.06, 0.3], [-0.5, 0.45, 6.6], b.mat("#1a1a1a"), { collide: false });
  b.register("inkstone", ink);
  b.sign("model", ["お手本", "静　夜　帰"], [1.0, 0.7], [0, 1.6, 11.95], Math.PI, { bg: "#f8f4e0", fg: "#222" });
  b.sign("paper-1", ["静　夜　帰"], [0.5, 0.35], [-1.6, 0.45, 7], Math.PI, { bg: "#f8f4e0", fg: "#111" });
  b.sign("paper-2", ["静　夜　帰"], [0.5, 0.35], [-0.8, 0.45, 7.4], Math.PI, { bg: "#f8f4e0", fg: "#111" });
  b.sign("paper-3", ["静　夜　に帰"], [0.5, 0.35], [0.8, 0.45, 7.4], Math.PI, { bg: "#f0ecd8", fg: "#333" }).setEnabled(false);
  b.sign("paper-4", ["静　夜　帰らない"], [0.5, 0.35], [1.6, 0.45, 7], Math.PI, { bg: "#ece8d0", fg: "#822" }).setEnabled(false);
  b.sign("rule", ["夜練　九時まで", "紙は、書いたら　裏返す"], [1.4, 0.45], [0, 1.8, 0.12], 0, { bg: "#e8e0c8", fg: "#222" });
  b.sign("scrolls", ["夢　　和　　誠"], [3.0, 0.8], [-3.95, 1.6, 6], Math.PI / 2, { bg: "#f0e8d0", fg: "#222" });

  b.lamp("room", [-2, 2.4, 4], "#ffe8c0", 0.4, 8, true);
  b.lamp("room", [2, 2.4, 9], "#ffe8c0", 0.4, 8, true);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a34", hair: "#060606", eyes: "#000000", height: 1.0 };
  const s = b.figure("sensei", [0, 0, 10.8], { ...fig, cloth: "#3a2a4a" }, false);
  s.rotation.y = Math.PI;
  const st = b.figure("student", [1.0, 0, 5.8], { ...fig, cloth: "#c8c8d8", longHair: true }, false);
  st.rotation.y = Math.PI;
  return {};
};
