import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「かるたの読み札」の演出データ。
 * interact 連鎖、zone 発火、人影 yomite / yomite2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "karuta-yomifuda-uz6b",
  title: "かるたの読み札",
  intro: [
    "夜の和室。",
    "畳の軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "夜の公民館。和室の、かるたを片づける。", duration: 5 },
        { type: "objective", text: "かるた札を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fuda", label: "かるた札を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fuda" }, volume: 0.6 },
        { type: "subtitle", text: "並べた覚えのない札が、畳の上に、円を描いている。取られた札だけ、濡れている。", duration: 5 },
        { type: "objective", text: "読み札の箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hako3", label: "読み札の箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "hako3" }, volume: 0.6 },
        { type: "subtitle", text: "読み札の箱を開ける。札の裏に、全て同じ名前。あなたの、名前。", duration: 5 },
        { type: "objective", text: "座布団を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zabuton", label: "座布団を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "座布団が、一つ、凹んでいる。見えない誰かが、あなたと向かい合って、座っている。", duration: 5 },
        { type: "objective", text: "屏風を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "byobu", label: "屏風を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "byobu" }, volume: 0.6 },
        { type: "subtitle", text: "屏風の絵の人物が、一人、増えている。絵の中の顔が、あなたに、似ている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかで、低い声。「あきの、たの」。上の句だけで、止まった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yomite", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "屏風の前に、羽織の人影。読み札を持ち、あなたの背に向けて、次の札を、静かに、詠み上げる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yomite", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yomite", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yomite2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "散らばった札が、一斉に、あなたへ飛ぶ。畳の下から、無数の手が、札を取ろうと、伸びてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yomite2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yomite2", visible: false },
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
        { type: "lights", group: "kr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全ての襖が、すっと閉まる。「ちはやぶる」と、読む声が、部屋の四方から、重なる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yomite2", visible: true },
        { type: "move", target: "yomite2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yomite2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yomite2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yomite2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "かるたの読み札",
          text: "「下の句を、どうぞ」\n翌朝、畳の上に、取られた一枚の札が残っていた。裏には、あなたの顔写真が、貼られていた。",
        },
      ],
    })),
  ],
};
