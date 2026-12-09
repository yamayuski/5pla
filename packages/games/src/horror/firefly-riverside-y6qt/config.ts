import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「蛍」の演出データ。
 * 蛍 fly-0〜13（漂う）と先導する光 lead-orb（zone-N を通るたびにフック lead1〜lead4 で次の地点へ移る）、
 * 橋口の bridge-gate、突き当たりの井戸 well と woman。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "firefly-riverside-y6qt",
  title: "蛍",
  intro: [
    "夏の終わりの夜、蛍を見に川沿いの土手道を歩く。街灯は、橋の手前で終わっている。",
    "立て札に「光を追いかけないでください」。……蛍の光を、追わない人がいるだろうか。",
  ],
  spawn: { position: [0, 1.6, 2.2], lookAt: [0, 1.3, 14] },
  fog: { color: [0.02, 0.03, 0.03], density: 0.025 },
  ambient: { intensity: 0.05, color: [0.7, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 42, range: 12, color: [1, 0.97, 0.9] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: [8, 0, 10], volume: 0.4 },
        { type: "subtitle", text: "川のせせらぎ。道の先を、ひときわ明るい光が、ゆっくりと漂っている。", duration: 5 },
        { type: "objective", text: "光に近づいてみる" },
      ],
    },
    {
      id: "zone-1",
      when: { type: "zone", center: [0, 1.6, 8], radius: 3 },
      actions: [
        { type: "custom", name: "lead1" },
        { type: "sound", sound: "chime", at: [0, 1.2, 14], volume: 0.5 },
        { type: "subtitle", text: "近づくと、光は十メートルほど先へ、すうっと逃げた。蛍は、こんな動き方をしない。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "zone-2",
      when: { type: "zone", center: [0, 1.6, 18], radius: 3 },
      requires: ["zone-1"],
      actions: [
        { type: "custom", name: "lead2" },
        { type: "sound", sound: "whisper", at: [0, 1.2, 26], volume: 0.5 },
        { type: "subtitle", text: "光の方から、小さな声。「こっち、こっち」。川の方の蛍が、一斉に消えた。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "time-hint",
      when: { type: "time", at: 120 },
      actions: [
        { type: "sound", sound: "giggle", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "背後で、くすくす、と女の笑う声。道の後ろにも、光が増えている。", duration: 5 },
        { type: "drone", level: 0.2 },
      ],
    },
    {
      id: "zone-3",
      when: { type: "zone", center: [0, 1.6, 28], radius: 3 },
      requires: ["zone-2"],
      actions: [
        { type: "custom", name: "lead3" },
        { type: "sound", sound: "whisper", at: [0, 1.2, 36], volume: 0.6 },
        { type: "subtitle", text: "「もうすこし」。光が、道の先の闇のなかへ、すこしずつ濃くなっていく。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "gate-shut",
      when: { type: "time", at: 215 },
      actions: [
        { type: "door", door: "bridge-gate", state: "slam" },
        { type: "door", door: "bridge-gate", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 1], volume: 0.9 },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 106 },
        { type: "subtitle", text: "遠く背後で、橋口の戸が閉まる音。蛍がすべて消え、光は、道の突き当たりの古井戸の上にだけ残った。", duration: 7 },
        { type: "custom", name: "lead4" },
        { type: "objective", text: "井戸の方へ進む" },
      ],
    },
    {
      id: "woman-show",
      when: { type: "zone", center: [0, 1.6, 38], radius: 4 },
      requires: ["gate-shut"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "woman", visible: true },
        { type: "sound", sound: "breath", at: { node: "woman" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "井戸の縁に、白い着物の人が腰かけている。光は、その人の手の中にあった。", duration: 6 },
      ],
    },
    {
      id: "woman-auto",
      when: { type: "after", trigger: "gate-shut", delay: 45 },
      unless: ["woman-show", ...SCARES],
      actions: [
        { type: "visible", target: "woman", visible: true },
        { type: "sound", sound: "giggle", at: { node: "woman" }, volume: 0.9 },
        { type: "move", target: "woman", to: [0, 0, 36], duration: 12 },
        { type: "heartbeat", bpm: 130 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "待ちきれないように、光を持った人が、井戸から立ち上がって、こちらへ歩いてくる。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "woman", maxAngleDeg: 20, maxDistance: 16 },
      requiresAny: ["woman-show", "woman-auto"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "woman" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [{ type: "visible", target: "woman", visible: true }, { type: "jumpscare", figure: "woman" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "蛍",
          text: "翌朝、土手道の突き当たりの古井戸の縁に、蛍の死骸が輪のように並べられていた。\n輪の中心には、昨夜まで誰も気づかなかった、小さな手形が一つ。",
        },
      ],
    })),
  ],
};
