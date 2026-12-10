import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鍾乳洞の見学通路」の演出データ。
 * 配電盤 haiden → junro → kohan → sekijun の interact 連鎖、zone 発火の水滴停止、人影 kankyaku / dokutsu、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shounyudo-tanken-zdnl",
  title: "鍾乳洞の見学通路",
  intro: [
    "閉園後の鍾乳洞。",
    "滴る水の、遠い音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.03, 0.04, 0.05], density: 0.04 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉園後の鍾乳洞。照明のスイッチを、落として回る。", duration: 5 },
        { type: "objective", text: "配電盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "haiden", label: "配電盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "haiden" }, volume: 0.6 },
        { type: "subtitle", text: "スイッチを落とした区間の、少し先で、別の照明が、点灯する。", duration: 5 },
        { type: "objective", text: "看板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "junro", label: "看板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "junro" }, volume: 0.6 },
        { type: "subtitle", text: "順路の看板の矢印が、全て、洞窟の奥を、指している。出口は、逆のはず。", duration: 5 },
        { type: "objective", text: "地底湖を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kohan", label: "地底湖を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kohan" }, volume: 0.6 },
        { type: "subtitle", text: "地底湖に、足跡が、水面を、歩いた跡のように、続いている。こちらへ。", duration: 5 },
        { type: "objective", text: "石筍を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "sekijun", label: "石筍を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "sekijun" }, volume: 0.6 },
        { type: "subtitle", text: "石筍が、増えている。数えるたび、人の背丈、くらいの高さに、育つ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "洞窟の水滴が、一斉に、止まる。照明が、手前から、順に、消える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kankyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "地底湖の岸に、見学客の影。水面を見つめ、一歩ずつ、水へ、降りていく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kankyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kankyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "dokutsu", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "洞窟の奥から、濡れた人影。石筍のように、ぬめった肌で、這って、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "dokutsu", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "dokutsu", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "sh2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水音と、足音が、重なって、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sh2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dokutsu", visible: true },
        { type: "move", target: "dokutsu", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dokutsu", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dokutsu" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dokutsu" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鍾乳洞の見学通路",
          text: "「ご来場ありがとうございました」\n翌年、鍾乳洞に、新しい石筍が、一本、育っていた。人の背丈ほどで、先端は、あなたの顔に、似ていた。",
        },
      ],
    })),
  ],
};
