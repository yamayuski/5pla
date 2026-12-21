import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「増水避難所の点呼」の演出データ。
 * interact 連鎖、zone 発火、人影 hinan-hito / hinan-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouzui-hinan-taiikukan-qiz8",
  title: "増水避難所の点呼",
  intro: [
    "増水の夜の避難所。",
    "雨音と、寝息。",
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
        { type: "subtitle", text: "増水の夜。避難所で、点呼を取る。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meibo", label: "名簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の人数が、三十八。毛布の数は、三十七のまま。", duration: 5 },
        { type: "objective", text: "毛布の列を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "moufu", label: "毛布の列を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "moufu" }, volume: 0.6 },
        { type: "subtitle", text: "毛布の列から、寝息が、一つ、多い。どの毛布か、分からない。", duration: 5 },
        { type: "objective", text: "懐中ラジオを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "radio", label: "懐中ラジオを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "radio" }, volume: 0.6 },
        { type: "subtitle", text: "ラジオから、点呼の声。あなたの名前が、読み上げられている。", duration: 5 },
        { type: "objective", text: "水位表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "suii", label: "水位表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suii" }, volume: 0.6 },
        { type: "subtitle", text: "水位表の目盛りが、床から、上がってくる。膝の高さに、濡れた線。", duration: 5 },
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
        { type: "subtitle", text: "名簿の欄が、一人分、勝手に、埋まった。ペンの先は、濡れていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hinan-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "毛布の列の端、びしょ濡れの人が、座っている。足元から、水が、広がっていく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hinan-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hinan-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hinan-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "床一面に水が張る。毛布の列の全員が、同時に、起き上がり、あなたを、数え始める。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hinan-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hinan-hito2", visible: false },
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
        { type: "lights", group: "kh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "館内の灯りが、落ちる。避難所の扉が、外から、水圧で、押さえられる。足元に、水が、這う。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hinan-hito2", visible: true },
        { type: "move", target: "hinan-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hinan-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinan-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinan-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "増水避難所の点呼",
          text: "「ぜんいん、そろいました」\n翌朝、名簿の最後には、あなたの名前が、濡れた字で、書き足されていた。",
        },
      ],
    })),
  ],
};
