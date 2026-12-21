import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「介護施設の足音」の演出データ。
 * interact 連鎖、zone 発火、人影 oubaa / oubaa2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tatami-kaigo-ashioto-7pbu",
  title: "介護施設の足音",
  intro: [
    "夜の介護施設。",
    "遠くで、ナースコール。",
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
        { type: "subtitle", text: "夜の介護施設。ナースコールに、応じて、巡回する。", duration: 5 },
        { type: "objective", text: "ナースコール盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "call", label: "ナースコール盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "call" }, volume: 0.6 },
        { type: "subtitle", text: "盤のランプが、点いた部屋は、空室。誰かが、押し続けている。", duration: 5 },
        { type: "objective", text: "車椅子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kuruma2", label: "車椅子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kuruma2" }, volume: 0.6 },
        { type: "subtitle", text: "車椅子が、動き出す。座面は、まだ、へこんで、温かい。", duration: 5 },
        { type: "objective", text: "空室の戸を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shitsu", label: "空室の戸を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "shitsu" }, volume: 0.6 },
        { type: "subtitle", text: "空室の戸を、開ける。ベッドに、人の形に、窪み。寝息が、聞こえる。", duration: 5 },
        { type: "objective", text: "配膳ワゴンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "wagon", label: "配膳ワゴンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "wagon" }, volume: 0.6 },
        { type: "subtitle", text: "配膳ワゴンの夕食が、全て、手つかず。名札は、あなたの名前。", duration: 5 },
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
        { type: "subtitle", text: "ナースコールが、ひとつ、鳴った。表示は、空室。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "oubaa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥に、寝間着の老人が、立っている。裸足。こちらに、手を、伸ばしたまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "oubaa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "oubaa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oubaa2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのナースコールが、一斉に、鳴り響く。老人が、天井を、這って、顔から、落ちてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oubaa2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oubaa2", visible: false },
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
        { type: "lights", group: "kg2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の防火扉が、順に、降りる。ナースコールの音が、あなたの足元で、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kg2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oubaa2", visible: true },
        { type: "move", target: "oubaa2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oubaa2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oubaa2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oubaa2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "介護施設の足音",
          text: "「お世話に、なります」\n翌朝、空室だったはずの部屋に、あなたの名札が、掛かっていた。",
        },
      ],
    })),
  ],
};
