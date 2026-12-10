import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山頂小屋の無線」の演出データ。
 * 無線機 musen5 → tozan → stove → mado6 の interact 連鎖、zone 発火の吹雪、人影 sonansha / yukionna、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sanchou-goya-13k6",
  title: "山頂小屋の無線",
  intro: [
    "吹雪の山頂避難小屋。",
    "遠くで、風が、唸っている。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.07, 0.08], density: 0.04 },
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
        { type: "subtitle", text: "吹雪の山頂避難小屋。遭難者の無線を、待つ。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "musen5", label: "無線機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen5" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、遭難者の声。「小屋が、見えた」。距離は、五百メートル。", duration: 5 },
        { type: "objective", text: "登山届を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tozan", label: "登山届を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tozan" }, volume: 0.6 },
        { type: "subtitle", text: "登山届。遭難者の名前は、あなた。入山日は、三年前。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "stove", label: "ストーブを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "stove" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの火が、消える。小屋の温度が、一気に、下がる。", duration: 5 },
        { type: "objective", text: "小窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado6", label: "小窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mado6" }, volume: 0.6 },
        { type: "subtitle", text: "小窓を、外から、手が、叩く。「開けて」。声は、無線と、同じ。距離は、ゼロ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "吹雪の音が、小屋全体を揺らす。無線が、全周波数で、「開けて」を、繰り返す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sonansha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小窓の外の吹雪の中に、遭難者。雪まみれで、窓ガラスに、手を当てている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sonansha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sonansha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yukionna", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小屋の扉を叩く音。開けていないのに、雪まみれの登山者が、すでに、中にいる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yukionna", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yukionna", visible: false },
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
        { type: "lights", group: "sg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "叩く音が、止む。小屋の中から、足音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yukionna", visible: true },
        { type: "move", target: "yukionna", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yukionna", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yukionna" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yukionna" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山頂小屋の無線",
          text: "「救助、感謝します」\n翌朝、山頂の小屋で、凍死した遭難者が見つかった。登山届の名前は、あなた。三年前の日付で、署名されていた。",
        },
      ],
    })),
  ],
};
