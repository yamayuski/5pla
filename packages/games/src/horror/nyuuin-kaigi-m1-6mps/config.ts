import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「介護施設のナースコール」の演出データ。
 * interact 連鎖、zone 発火、人影 nk-hito / nk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nyuuin-kaigi-m1-6mps",
  title: "介護施設のナースコール",
  intro: [
    "夜勤の施設。",
    "遠いナースコールの音、空調。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.5] },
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
        { type: "subtitle", text: "夜勤の巡回。ナースコール盤を、確認する。", duration: 5 },
        { type: "objective", text: "ナースコール盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "koru", label: "ナースコール盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "koru" }, volume: 0.6 },
        { type: "subtitle", text: "車椅子が、誰も、乗っていないのに、ゆっくり、動く。", duration: 5 },
        { type: "objective", text: "車椅子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kuruma", label: "車椅子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kuruma" }, volume: 0.6 },
        { type: "subtitle", text: "洗濯カートのシーツの下で、何かが、動いた。", duration: 5 },
        { type: "objective", text: "洗濯カートを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "cart", label: "洗濯カートを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "cart" }, volume: 0.6 },
        { type: "subtitle", text: "四号室の扉が、わずかに、開いている。", duration: 5 },
        { type: "objective", text: "空室の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "empty", label: "空室の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "empty" }, volume: 0.6 },
        { type: "subtitle", text: "ナースコールが、再び、鳴る。五号室、六号室、全て。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "盤のランプ。空室、四号室が、点灯している。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の突き当たり、寝間着の老人の影。手すりを、掴んで、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "手すりが、軋み、老人が、猛烈な速さで、走る。「帰して」と、顔が、潰れている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nk-hito2", visible: false },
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
        { type: "lights", group: "nk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "非常口が、閉まる。全ての空室の扉が、一斉に、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nk-hito2", visible: true },
        { type: "move", target: "nk-hito2", to: [0.0, 0.0, 7.65], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "介護施設のナースコール",
          text: "「呼んだ、でしょう」\n翌朝、日勤の職員が、夜勤の記録を見る。空室の全てに、使用の跡。ナースコールの最後の記録は、あなたの、名前。",
        },
      ],
    })),
  ],
};
