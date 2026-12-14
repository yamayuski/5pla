import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「避難所の点呼」の演出データ。
 * interact 連鎖、zone 発火、人影 hn-hito / hn-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hinan-jo-taiiku-yoru-n7-ie6n",
  title: "避難所の点呼",
  intro: [
    "台風の夜の公民館。",
    "叩きつける、雨の音。",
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
        { type: "subtitle", text: "台風の夜の避難所。点呼を、手伝っている。", duration: 5 },
        { type: "objective", text: "毛布を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "moufu", label: "毛布を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "moufu" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の最後の行。氏名欄に、あなたの名前。住所欄、「流された」。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "meibo", label: "名簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "ラジオが、ノイズの中で、読み上げる。「行方不明者の、お名前を、お伝えします」。あなたの名前。", duration: 5 },
        { type: "objective", text: "ラジオを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "radio", label: "ラジオを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "radio" }, volume: 0.6 },
        { type: "subtitle", text: "毛布が、じっとり、濡れている。誰かが、泥だらけで、くるまった跡。", duration: 5 },
        { type: "objective", text: "非常灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijo", label: "非常灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "hijo" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外、雨の中、避難してくる、行列。みんな、水の中を、歩いてくる。", duration: 5 },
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
        { type: "subtitle", text: "名簿の人数と、毛布の人数が、合わない。ひとり、多い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hn-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅、毛布をかぶった人影。名簿を、じっと、見ている。誰とも、話さない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hn-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hn-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hn-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "毛布が、はらり、と落ちる。中に、びしょ濡れの、無数の手。「点呼、まだ、でしたよね」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hn-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hn-hito2", visible: false },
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
        { type: "lights", group: "hn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出入口が、泥水で、塞がれていく。非常灯が、ひとつずつ、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hn-hito2", visible: true },
        { type: "move", target: "hn-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hn-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hn-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hn-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "避難所の点呼",
          text: "「全員、そろいましたね。点呼、完了です」\n翌朝、公民館の名簿には、ひとり多い名前。筆跡は、あなたの、ものだった。",
        },
      ],
    })),
  ],
};
