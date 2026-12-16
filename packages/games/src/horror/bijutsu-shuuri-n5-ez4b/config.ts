import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「美容院のシャンプー台」の演出データ。
 * interact 連鎖、zone 発火、人影 bj-hito / bj-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bijutsu-shuuri-n5-ez4b",
  title: "美容院のシャンプー台",
  intro: [
    "閉店後の美容院。",
    "水の音、遠いドライヤーの余韻。",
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
        { type: "subtitle", text: "閉店後の戸締まり。店内を、見回る。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kagami", label: "鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "シャンプー台の水が、勝手に、流れる。赤い髪が、排水口に、渦を、巻く。", duration: 5 },
        { type: "objective", text: "シャンプー台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shampoo", label: "シャンプー台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shampoo" }, volume: 0.6 },
        { type: "subtitle", text: "ドライヤーが、全て、同時に、点く。熱風が、背中に。", duration: 5 },
        { type: "objective", text: "ドライヤーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "dryer", label: "ドライヤーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "dryer" }, volume: 0.6 },
        { type: "subtitle", text: "鏡の中の人影が、一歩、近づく。振り向くと、誰も、いない。", duration: 5 },
        { type: "objective", text: "レジを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "rejii", label: "レジを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rejii" }, volume: 0.6 },
        { type: "subtitle", text: "レジの引き出しが、開く。中は、切られた、髪。", duration: 5 },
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
        { type: "subtitle", text: "鏡の中。あなたの椅子の後ろに、白い布の人影。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bj-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "レジの奥、白い布を被った人影。長い髪が、床まで、垂れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bj-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bj-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bj-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鏡が、割れ、髪の塊の人影が、あなたの首に、巻きつく。「カット、しますね」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bj-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bj-hito2", visible: false },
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
        { type: "lights", group: "bj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口のドアが、鍵の音と共に、閉まる。照明が、鏡の前から、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bj-hito2", visible: true },
        { type: "move", target: "bj-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bj-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bj-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bj-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "美容院のシャンプー台",
          text: "「いかがですか」\n翌朝、美容院の鏡に、あなたが、座っている。後ろに、笑う、人影。あなたは、振り向けない。",
        },
      ],
    })),
  ],
};
