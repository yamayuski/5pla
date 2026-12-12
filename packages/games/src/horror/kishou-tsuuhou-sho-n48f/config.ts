import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「測候所の観測日誌」の演出データ。
 * interact 連鎖、zone 発火、人影 kansokusha / kansokusha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kishou-tsuuhou-sho-n48f",
  title: "測候所の観測日誌",
  intro: [
    "吹雪の測候所。",
    "風の、窓を鳴らす音。",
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
        { type: "subtitle", text: "吹雪の夜の山頂。測候所で、観測を続ける。", duration: 5 },
        { type: "objective", text: "百葉箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hyakuyou", label: "百葉箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hyakuyou" }, volume: 0.6 },
        { type: "subtitle", text: "百葉箱の中の温度計が、全て、同じ値。「マイナス二十七度。人体の、凍る温度」。", duration: 5 },
        { type: "objective", text: "気圧計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kiatsu", label: "気圧計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "kiatsu" }, volume: 0.6 },
        { type: "subtitle", text: "気圧計の針が、振り切れる。窓の外に、巨大な、何かが、通り過ぎる。", duration: 5 },
        { type: "objective", text: "観測日誌を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kansoku", label: "観測日誌を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kansoku" }, volume: 0.6 },
        { type: "subtitle", text: "観測日誌の筆跡が、あなたの字に、変わっている。「午前三時　窓の外に　人」。まだ、書いていない。", duration: 5 },
        { type: "objective", text: "雨量計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "uryou", label: "雨量計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "uryou" }, volume: 0.6 },
        { type: "subtitle", text: "雨量計に、赤い雪。溶けて、水になる。鉄の、匂い。", duration: 5 },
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
        { type: "subtitle", text: "気温計が、かちり、と、一度、下がる。窓の外で、白い息が、見えた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kansokusha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の吹雪の中に、観測服の人影。百葉箱の前に立ち、日誌に、何かを、書き込んでいる。顔が、霜で、覆われている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kansokusha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kansokusha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kansokusha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓が、凍って、割れる。吹雪と共に、霜まみれの観測員の人影が、一斉に、室内へ、雪崩れ込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kansokusha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kansokusha2", visible: false },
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
        { type: "lights", group: "ky2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "吹雪が、強まる。窓の外の人影が、窓枠を、叩く。扉に、霜が、這い、凍りつく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kansokusha2", visible: true },
        { type: "move", target: "kansokusha2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kansokusha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kansokusha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kansokusha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "測候所の観測日誌",
          text: "「観測、継続」\n翌朝、測候所の観測日誌の最後に、あなたの字で、「異常なし」と、あった。窓の外に、霜の、足跡が、一人分。",
        },
      ],
    })),
  ],
};
