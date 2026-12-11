import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「灯油配達の団地」の演出データ。
 * interact 連鎖、zone 発火、人影 obaasan / obaasan2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "touyu-danchi-haitatsu-3l4z",
  title: "灯油配達の団地",
  intro: [
    "冬の夜の団地。",
    "遠くで、石油ストーブの、点火音。",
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
        { type: "subtitle", text: "冬の夜の団地。灯油を、届けに、階段を上る。", duration: 5 },
        { type: "objective", text: "灯油缶を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "touyu", label: "灯油缶を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "touyu" }, volume: 0.6 },
        { type: "subtitle", text: "伝票の届け先。「十三階　一三〇一」。この棟は、五階建てのはず。", duration: 5 },
        { type: "objective", text: "伝票を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "denpyo", label: "伝票を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "denpyo" }, volume: 0.6 },
        { type: "subtitle", text: "郵便受けが、満杯。全て、宛名は、あなたの名前。住所は、この棟。", duration: 5 },
        { type: "objective", text: "郵便受けを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "post3", label: "郵便受けを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "post3" }, volume: 0.6 },
        { type: "subtitle", text: "階数表示が、「十三」を示す。さっきまで、「三」だった。", duration: 5 },
        { type: "objective", text: "階数表示を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kaisu", label: "階数表示を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kaisu" }, volume: 0.6 },
        { type: "subtitle", text: "灯油缶が、軽い。残量が、ない。誰かが、中身を、飲んだ。", duration: 5 },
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
        { type: "subtitle", text: "階段の上で、ドアが、一枚、開く音がした。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "obaasan", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "踊り場に、割烹着の老婆。空の灯油缶を、両手で、差し出している。「入れて」と、口が、動く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "obaasan", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "obaasan", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "obaasan2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての玄関の扉が、一斉に開く。部屋の中から、空の灯油缶を持った手が、一斉に、突き出される。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "obaasan2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "obaasan2", visible: false },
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
        { type: "lights", group: "td", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "下の階から、灯油缶を、引きずる音が、一段ずつ、上ってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "td", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "obaasan2", visible: true },
        { type: "move", target: "obaasan2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "obaasan2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "obaasan2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "obaasan2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "灯油配達の団地",
          text: "「寒いのよ」\n翌朝、団地の十三階の一三〇一号室に、灯油缶が、一つ置かれていた。中身は、空。ラベルに、あなたの名前。",
        },
      ],
    })),
  ],
};
