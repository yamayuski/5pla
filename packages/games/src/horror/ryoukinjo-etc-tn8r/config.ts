import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「料金所の最終ゲート」の演出データ。
 * interact 連鎖、zone 発火、人影 ryoukin-hito / ryoukin-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ryoukinjo-etc-tn8r",
  title: "料金所の最終ゲート",
  intro: [
    "深夜の料金所。",
    "遠くで、クラクションが、一度。",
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
        { type: "subtitle", text: "深夜の料金所。夜勤の、巡回をする。", duration: 5 },
        { type: "objective", text: "料金表示板を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hyouji", label: "料金表示板を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hyouji" }, volume: 0.6 },
        { type: "subtitle", text: "通過記録に、通過車両の、ナンバーが、並ぶ。全て、同じ。事故の、車両。", duration: 5 },
        { type: "objective", text: "ゲート操作盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "gatepanel", label: "ゲート操作盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "gatepanel" }, volume: 0.6 },
        { type: "subtitle", text: "料金表示板の金額が、「命」という文字に、変わる。", duration: 5 },
        { type: "objective", text: "通過記録を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kiroku", label: "通過記録を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kiroku" }, volume: 0.6 },
        { type: "subtitle", text: "防犯モニターに、無人のゲートを、通過する、赤い、尾灯。", duration: 5 },
        { type: "objective", text: "防犯モニターを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "monitor3", label: "防犯モニターを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "monitor3" }, volume: 0.6 },
        { type: "subtitle", text: "ブースの窓を、こつこつ、と、叩く。窓口に、硬貨が、一枚、置かれる。冷たい。", duration: 5 },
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
        { type: "subtitle", text: "ゲートのバーが、ひとりでに、上がる。通過音が、ない。通過した、はずなのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ryoukin-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ブースの窓の外、バーの前に、立ち尽くす人影。料金を、払おうとして、手を、差し出している。手には、何も、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ryoukin-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ryoukin-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ryoukin-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのゲートのバーが、一斉に、上がる。暗闇から、ヘッドライトの無い、無数の車の、影が、猛然と、突っ込んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ryoukin-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ryoukin-hito2", visible: false },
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
        { type: "lights", group: "rj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "事務所の扉に、遮断バーが、降りる。モニターの全ゲートの車が、こちらを、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ryoukin-hito2", visible: true },
        { type: "move", target: "ryoukin-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ryoukin-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryoukin-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryoukin-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "料金所の最終ゲート",
          text: "「つうこう　おねがいします」\n翌朝、料金所の通過記録に、あなたの車のナンバーが、記録されていた。時刻は、十年前の、今夜だった。",
        },
      ],
    })),
  ],
};
