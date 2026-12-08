import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「道案内」の演出データ。
 * 街灯 group lane、窓の灯り group window、ナビ画面 navi0〜3（切り替え）、電柱 pole1〜4 と表札 last-door（interact）、人影 s1〜s3 / door-fig。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "navi-j2cq",
  title: "道案内",
  intro: [
    "終電を逃して、徒歩で帰る夜道。",
    "スマホの徒歩ナビが、ルートを案内している。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.4, 20] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "終電を逃した。スマホの徒歩ナビで、家まで、歩いて帰る。", duration: 5 },
        { type: "objective", text: "ナビの指示どおりに進む" },
      ],
    },
    {
      id: "n1",
      when: { type: "time", at: 35 },
      actions: [
        { type: "visible", target: "navi0", visible: false },
        { type: "visible", target: "navi1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "ナビ「50メートル先、右です」。……右に道は、ない。そのまま、進んだ。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "pole1", label: "電柱を見る", maxDistance: 3 },
      requires: ["n1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "電柱の看板：三丁目。……さっき通った、電柱と、同じ柱の傷。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 75 },
      actions: [
        { type: "visible", target: "s1", visible: true },
        { type: "subtitle", text: "角の電柱の脇に、人が立っている。同じ方向を向いて。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "s1", minAngleDeg: 65 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "s1", visible: false },
        { type: "visible", target: "s2", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "ナビ「目的地まで、あと7分です」。……電柱の脇に立つ人影の位置が、変わっている。", duration: 5 },
      ],
    },
    {
      id: "n2",
      when: { type: "time", at: 115 },
      actions: [
        { type: "visible", target: "navi1", visible: false },
        { type: "visible", target: "navi2", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.6 },
        { type: "subtitle", text: "ナビ「ここを、左です」。……左は、行き止まりの塀。", duration: 5 },
      ],
    },
    {
      id: "p3",
      when: { type: "interact", target: "pole3", label: "電柱を見る", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "電柱の看板：三丁目。……もう、三度目。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "lane", on: false },
        { type: "visible", target: "navi2", visible: false },
        { type: "visible", target: "navi3", visible: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "街灯が消えた。ナビ「目的地 周辺です」。……画面に出ているのは、見覚えのある、あなたの家の、住所。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "表札を確かめる" },
      ],
    },
    {
      id: "door",
      when: { type: "interact", target: "last-door", label: "表札を見る", maxDistance: 3 },
      requires: ["dark"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "window", on: true },
        { type: "visible", target: "door-fig", visible: true },
        { type: "face", target: "door-fig" },
        { type: "sound", sound: "creak", at: { node: "last-door" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "表札は、あなたの名前。……窓の灯りが点き、玄関の前に、誰かが、立っている。", duration: 5 },
      ],
    },
    {
      id: "door-auto",
      when: { type: "time", at: 210 },
      unless: ["door", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "window", on: true },
        { type: "visible", target: "door-fig", visible: true },
        { type: "face", target: "door-fig" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "目的地の家の窓に、灯りが点いた。玄関に、人が立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "door-fig", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["door", "door-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "door-fig" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "door-fig" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "道案内",
          text: "翌朝、ナビのログには、あなたの現在地が、三時間、同じ交差点で、記録されていた。\n自宅の玄関には、もう一足、あなたと同じ靴が、揃えて、置かれていた。",
        },
      ],
    })),
  ],
};
