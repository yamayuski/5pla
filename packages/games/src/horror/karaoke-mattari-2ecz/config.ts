import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「カラオケ店の最後の部屋」の演出データ。
 * interact 連鎖、zone 発火、人影 utau / utau2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "karaoke-mattari-2ecz",
  title: "カラオケ店の最後の部屋",
  intro: [
    "閉店後のカラオケ店。",
    "壁の向こうで、誰かが、歌っている。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "閉店後のカラオケ店。各部屋を、見回る。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "monitor", label: "モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "monitor" }, volume: 0.6 },
        { type: "subtitle", text: "モニターの予約曲。一曲目、「あなたの好きだった歌」。再生ボタンは、押されていない。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mike", label: "マイクを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "mike" }, volume: 0.6 },
        { type: "subtitle", text: "マイクが、床に落ちている。電源が、入っている。息づかいが、スピーカーから、聞こえる。", duration: 5 },
        { type: "objective", text: "送信機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "denmoku", label: "送信機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "denmoku" }, volume: 0.6 },
        { type: "subtitle", text: "送信機の履歴。「予約者　あなた　二十年前」。", duration: 5 },
        { type: "objective", text: "受付台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "uketsuke", label: "受付台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "uketsuke" }, volume: 0.6 },
        { type: "subtitle", text: "受付の伝票。今夜の最終入室、一名。退室、未記入。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかの部屋から、前奏が、流れ始める。聞き覚えのある、昔の歌。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "utau", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "扉のガラス越しに、マイクを握る人影。歌っているのに、声は、すぐ後ろから、聞こえる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "utau", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "utau", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "utau2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての部屋のモニターが、一斉に光る。ガラスに、無数の口が、貼りつく。大合唱が、轟く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "utau2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "utau2", visible: false },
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
        { type: "subtitle", text: "廊下の全てのドアが、閉まる。モニターの歌詞が、「出られない」に、変わる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "utau2", visible: true },
        { type: "move", target: "utau2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "utau2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "utau2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "utau2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "カラオケ店の最後の部屋",
          text: "「次は、あなたの番」\n翌朝、一室だけ、点灯したままだった。モニターには、あなたの名前の、予約曲が、残っていた。",
        },
      ],
    })),
  ],
};
