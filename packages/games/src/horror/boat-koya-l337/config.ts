import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貸しボートの数」の演出データ。
 * 照明 group pier、ボート boat-1〜6、人影 rower1〜3 / swimmer。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "boat-koya-l337",
  title: "貸しボートの数",
  intro: [
    "閉園後の貸しボート乗り場。",
    "係留したボートの数を、数えてから帰るのが、閉園の決まりだ。",
  ],
  spawn: { position: [0, 1.6, 3.5], lookAt: [0, 1.5, 14] },
  fog: { color: [0.03, 0.04, 0.05], density: 0.016 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉園後の貸しボート乗り場。係留したボートの数を、数えて帰る。", duration: 5 },
        { type: "objective", text: "桟橋のボートを数える" },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "count", label: "札を確認する", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "係留三艘。……桟橋に出ると、四艘、見える。", duration: 4 },
        { type: "visible", target: "boat-4", visible: true },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "c2",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "boat-5", visible: true },
        { type: "sound", sound: "drip", at: { node: "boat-5" }, volume: 0.5 },
        { type: "subtitle", text: "ボートが、また、一艘、増えた。水の中から、浮かび上がるように。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "rower1",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "rower1", visible: true },
        { type: "sound", sound: "breath", at: { node: "boat-1" }, volume: 0.4 },
        { type: "subtitle", text: "手前のボートの漕ぎ手の席に、濡れた人が座っている。顔は伏せている。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "rower-gone",
      when: { type: "lookAway", target: "rower1", minAngleDeg: 65 },
      requires: ["rower1"],
      actions: [
        { type: "visible", target: "rower1", visible: false },
        { type: "visible", target: "boat-6", visible: true },
        { type: "sound", sound: "drip", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "目を離したすきに、六艘に。全部、数が合わない。", duration: 5 },
      ],
    },
    {
      id: "count2",
      when: { type: "interact", target: "count", label: "札を確認する", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "subtitle", text: "係留三艘。……札の数字が、六、五、四と、減らず、増えていく。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "rowers",
      when: { type: "time", at: 135 },
      actions: [
        { type: "visible", target: "rower1", visible: true },
        { type: "visible", target: "rower2", visible: true },
        { type: "visible", target: "rower3", visible: true },
        { type: "subtitle", text: "三艘の漕ぎ手の席に、濡れた人影。全員、桟橋の先の方向を、向いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 165 },
      actions: [
        { type: "lights", group: "pier", on: false },
        { type: "sound", sound: "rumble", at: "player", volume: 0.6 },
        { type: "drone", level: 0.3 },
        { type: "fog", density: 0.05, duration: 3 },
        { type: "subtitle", text: "桟橋の灯りが、消えた。水面を、掻く音が、近づいてくる。", duration: 5 },
        { type: "heartbeat", bpm: 115 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "pier", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "swimmer", visible: true },
        { type: "subtitle", text: "桟橋の先に、水面から上がってきた人が、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 128 },
        { type: "objective", text: "桟橋を戻る" },
      ],
    },
    {
      id: "back",
      when: { type: "interact", target: "end", label: "桟橋の先を見る", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "move", target: "swimmer", to: [0, 0, 18], duration: 1.0 },
        { type: "visible", target: "rower1", visible: true },
        { type: "visible", target: "rower2", visible: true },
        { type: "visible", target: "rower3", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 1.0 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "桟橋の先を覗いた目の前に、濡れた髪が、垂れ下がっている。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["back", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "swimmer", to: [0, 0, 18], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "swimmer", maxAngleDeg: 25, maxDistance: 16 },
      requiresAny: ["back", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "swimmer" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "swimmer" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貸しボートの数",
          text: "翌朝、桟橋の係留簿は、三艘のままだった。\nだが、ボートの底には、誰かが這い上がったような、濡れた足跡が、六艘分、残っていた。",
        },
      ],
    })),
  ],
};
