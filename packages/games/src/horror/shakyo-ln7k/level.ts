import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 寺の写経堂（畳の広間、x=-5〜5, z=0〜14）。机 desks（並ぶ座机）、中央の仏像 buddha、廊下側の障子 shoji。
 * 手本 model、あなたの写経 scroll、行 line-1〜line-4（看板）、人影 monk（仏像の脇）、kneeler（背後）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const tatami = b.mat("#a8a468");
  const wall = b.mat("#d8cfb0");
  const wood = b.mat("#5a3a20");
  b.room("hall", [0, 0, 7], 10, 14, 3, { floor: tatami, wall, ceiling: b.mat("#8a7048") }, []);
  b.door("shoji", [-0.45, 0, 0.1], 0.9, 2.0, 0, b.mat("#f0e8d0"), { locked: false, interactive: false });
  for (let i = 0; i < 4; i++) {
    b.box("desk-" + i, [1.4, 0.35, 0.6], [-3 + (i % 2) * 6, 0.18, 4 + Math.floor(i / 2) * 3], wood);
  }
  b.box("buddha-base", [1.6, 0.6, 1.2], [0, 0.3, 13], wood);
  b.cylinder("buddha", 1.6, 0.8, [0, 1.4, 13], b.mat("#c8a030"), { collide: false });

  const lines = ["観自在菩薩　行深般若", "色即是空　空即是色", "是故空中　無色", "無眼耳鼻舌身意"];
  lines.forEach((t, i) => {
    b.sign("line-" + (i + 1), [t], [0.9, 0.3], [-3, 0.8, 3.65 + i * 0.01], Math.PI, { bg: "#f4f0e0", fg: "#222" });
  });
  b.sign("model", ["手本　般若心経", "二百六十二字"], [1.0, 0.4], [-4.95, 1.5, 7], Math.PI / 2, { bg: "#f0e8d0", fg: "#222" });
  b.sign("scroll", ["あなたの写経", "三行　書き終え"], [0.9, 0.4], [3, 0.8, 3.65], Math.PI, { bg: "#f8f4e0", fg: "#222" });
  b.sign("rule", ["写経堂", "筆音以外　お控えください"], [1.4, 0.45], [0, 2.4, 13.9], Math.PI, { bg: "#e8e0c8", fg: "#222" });

  b.lamp("hall", [-2, 2.7, 4], "#ffd890", 0.35, 8, true);
  b.lamp("hall", [2, 2.7, 9], "#ffd890", 0.35, 8, true);
  b.lamp("buddha", [0, 2.2, 12], "#ffd890", 0.45, 6, true).light.setEnabled(false);

  const fig = { skin: "#b8b4ac", cloth: "#c8a030", hair: "#060606", eyes: "#000000", height: 1.0 };
  const m = b.figure("monk", [1.6, 0, 12], { ...fig, cloth: "#3a2a20" }, false);
  m.rotation.y = Math.PI;
  b.figure("kneeler", [0, 0, 1.2], { ...fig, cloth: "#202020", longHair: true }, false);
  return {};
};
