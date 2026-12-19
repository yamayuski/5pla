import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜の動物園の足音」の演出データ。
 * interact 連鎖、zone 発火、人影 dz-hito / dz-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dobutsu-e-rcpv",
  title: "夜の動物園の足音",
  intro: [
    "閉園後の夜の動物園。",
    "動物の鳴き声、足音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "閉園後。忘れ物を、探して、園内に戻る。", duration: 5 },
        { type: "objective", text: "ふれあい広場の柵を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "saku", label: "ふれあい広場の柵を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "saku" }, volume: 0.6 },
        { type: "subtitle", text: "サル山で、一斉に、叫び声が上がる。", duration: 5 },
        { type: "objective", text: "園内案内図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "map", label: "園内案内図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "map" }, volume: 0.6 },
        { type: "subtitle", text: "売店のシャッターが、がしゃんと鳴る。", duration: 5 },
        { type: "objective", text: "売店を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "baiten", label: "売店を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "baiten" }, volume: 0.6 },
        { type: "subtitle", text: "遠くで、象の鳴き声が、途切れる。", duration: 5 },
        { type: "objective", text: "サル山を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "saruyama", label: "サル山を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "saruyama" }, volume: 0.6 },
        { type: "subtitle", text: "柵の向こうで、何かが、近づく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "案内図の動物の数が、毎回、減る。代わりに、「ヒト」の欄が、増えていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "dz-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "園路の突き当たり。着ぐるみの人影が、足を引きずりながら、風船を、握っている。口の中が、真っ暗。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "dz-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "dz-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "dz-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "着ぐるみが、頭を取り、中から、無数の目が覗く。風船が、全部、割れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "dz-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "dz-hito2", visible: false },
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
        { type: "lights", group: "dz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通用門に、鍵が、掛かる。園内放送が、「展示を、開始します」と、告げる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "dz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dz-hito2", visible: true },
        { type: "move", target: "dz-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dz-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dz-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dz-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜の動物園の足音",
          text: "「ご来場、ありがとうございます」\n翌朝、動物園の新展示。柵の中に、あなたの靴と、「ヒト」の札。",
        },
      ],
    })),
  ],
};
