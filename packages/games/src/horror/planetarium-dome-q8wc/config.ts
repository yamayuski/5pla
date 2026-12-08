import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夏の大三角と見えない星」の演出データ（タイトルは「見えない星」）。
 * 投影機 projector（調べて投影を始める）、天井の星 star-a/b/c（フック starsA / starsB / starsC で表示、starsBlink で顔の星が点滅）、
 * 客席の人影 aud1〜4、投影機の前の operator、出口の戸 dome-door、灯り group dome。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "planetarium-dome-q8wc",
  title: "見えない星",
  intro: [
    "閉館後のプラネタリウムで、忘れ物を探していた。ドームの扉が、背後でゆっくり閉まっていく。",
    "投影機の前の掲示。「星座に、名前をつけないでください」。",
  ],
  spawn: { position: [0, 1.6, -4.4], lookAt: [0, 1.0, 0] },
  fog: { color: [0.01, 0.01, 0.03], density: 0.012 },
  ambient: { intensity: 0.05, color: [0.7, 0.75, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 45, range: 10, color: [1, 0.97, 0.9] },
  walkSpeed: 0.08,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.25 },
        { type: "subtitle", text: "円形の客席が、中央の投影機を静かに囲んでいる。ドームには、まだ星が無い。", duration: 5 },
        { type: "objective", text: "投影機を調べて、星空を映す（E）" },
      ],
    },
    {
      id: "start",
      when: { type: "interact", target: "projector", label: "投影を始める", maxDistance: 3 },
      actions: [
        { type: "lights", group: "dome", on: false },
        { type: "custom", name: "starsA" },
        { type: "sound", sound: "chime", at: { node: "projector" }, volume: 0.6 },
        { type: "subtitle", text: "解説「本日の星空です。ご覧ください、頭上に、二千の星が……」ドームに、星が一斉に灯った。", duration: 6 },
        { type: "heartbeat", bpm: 70 },
        { type: "objective", text: "星空を見上げる" },
      ],
    },
    {
      id: "start-auto",
      when: { type: "time", at: 25 },
      unless: ["start"],
      actions: [
        { type: "lights", group: "dome", on: false },
        { type: "custom", name: "starsA" },
        { type: "subtitle", text: "投影機が勝手に動き出した。ドームに、星が灯る。", duration: 5 },
      ],
    },
    // ---- 小さな異変 ----
    {
      id: "stars-b",
      when: { type: "time", at: 70 },
      actions: [
        { type: "custom", name: "starsB" },
        { type: "sound", sound: "whisper", at: "player", volume: 0.5 },
        { type: "subtitle", text: "解説「こちらは、ひしゃくの形の星座。……いえ、これは、誰かが指さしている、手の形です」", duration: 7 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "aud-show",
      when: { type: "time", at: 115 },
      actions: [
        { type: "visible", target: "aud1", visible: true },
        { type: "visible", target: "aud3", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "客席に、二人、座っている。星空を、じっと見上げて。入ってきた気配は、無かった。", duration: 6 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "aud-seen",
      when: { type: "look", target: "aud1", maxAngleDeg: 20, maxDistance: 8 },
      requires: ["aud-show"],
      actions: [{ type: "sound", sound: "breath", at: { node: "aud1" }, volume: 0.4 }],
    },
    {
      id: "aud-more",
      when: { type: "lookAway", target: "aud1", minAngleDeg: 70 },
      requires: ["aud-seen"],
      actions: [
        { type: "visible", target: "aud2", visible: true },
        { type: "visible", target: "aud4", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "目を離した間に、席が四つ埋まっていた。", duration: 4 },
      ],
    },
    {
      id: "stars-c",
      when: { type: "time", at: 160 },
      actions: [
        { type: "custom", name: "starsC" },
        { type: "sound", sound: "bell", at: { node: "projector" }, volume: 0.7 },
        { type: "subtitle", text: "解説「最後の星座です。名前は、あなた。……ほら、真上に、顔が見えるでしょう」赤い星が、目と口を形づくっている。", duration: 7 },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "seal",
      when: { type: "time", at: 210 },
      actions: [
        { type: "door", door: "dome-door", state: "slam" },
        { type: "door", door: "dome-door", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, -6], volume: 1 },
        { type: "custom", name: "starsBlink" },
        { type: "face", target: "aud1" },
        { type: "face", target: "aud2" },
        { type: "face", target: "aud3" },
        { type: "face", target: "aud4" },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.05, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "出口の戸が閉まり、鍵の音。客席の全員が、星ではなく、こちらを向いた。顔の星が、瞬きをする。", duration: 7 },
      ],
    },
    {
      id: "operator-show",
      when: { type: "after", trigger: "seal", delay: 8 },
      actions: [
        { type: "visible", target: "operator", visible: true },
        { type: "sound", sound: "breath", at: { node: "operator" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "投影機の前に、白い服の人が立っている。その顔は、天井の、赤い星の並びと、同じだった。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "operator", maxAngleDeg: 22, maxDistance: 10 },
      requires: ["operator-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "operator" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [{ type: "visible", target: "operator", visible: true }, { type: "jumpscare", figure: "operator" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "見えない星",
          text: "翌朝、プラネタリウムの学芸員は、投影機のスライドに、一枚だけ見覚えのない星座が増えているのを見つけた。\n名前の欄には、昨夜の来館者の名前が、手書きで書かれていた。",
        },
      ],
    })),
  ],
};
