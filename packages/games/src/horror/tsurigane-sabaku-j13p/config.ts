import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「結婚式場の誰もいない、チャペル」の演出データ。
 * 席札 sekifuda → bench → organ → jyuuji の interact 連鎖、zone 発火の鐘、人影 shinro / shinro2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsurigane-sabaku-j13p",
  title: "結婚式場の誰もいない、チャペル",
  intro: [
    "閉館後のチャペル。",
    "遠くで、風が、窓を鳴らす。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.06, 0.055], density: 0.025 },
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
        { type: "subtitle", text: "閉館後のチャペル。席札を、並べる。", duration: 5 },
        { type: "objective", text: "席札を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sekifuda", label: "席札を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sekifuda" }, volume: 0.6 },
        { type: "subtitle", text: "全ての席札が、あなたの苗字。新郎側にも、新婦側にも、同じ名前。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bench", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bench" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの席に、座った跡。全て、あなたのほうを、向いて、座っている。", duration: 5 },
        { type: "objective", text: "オルガンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "organ", label: "オルガンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "organ" }, volume: 0.6 },
        { type: "subtitle", text: "オルガンの鍵盤が、ひとりでに、動く。結婚行進曲の、最初の和音が、半音、狂う。", duration: 5 },
        { type: "objective", text: "十字架を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jyuuji", label: "十字架を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "jyuuji" }, volume: 0.6 },
        { type: "subtitle", text: "十字架が、逆さまに、なっている。祭壇の前の人影が、一歩、動く。", duration: 5 },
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
        { type: "subtitle", text: "チャペルの鐘が、鳴る。聖歌隊のような、声が、天井から、降る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shinro", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "祭壇の前に、黒いタキシードの、新郎。背を向けたまま、じっと、ベールの花嫁を、待っている。花嫁の席は、空席。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shinro", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shinro", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shinro2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "新郎が、ゆっくり、振り返る。顔は、あなた。口が、「誓います」と動いている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shinro2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shinro2", visible: false },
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
        { type: "lights", group: "tc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "祭壇の前の影が、通路の、ヴァージンロードを、歩き出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shinro2", visible: true },
        { type: "move", target: "shinro2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shinro2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinro2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinro2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "結婚式場の誰もいない、チャペル",
          text: "「誓います」\n翌朝、チャペルの記録に、新しい挙式が、一件、残されていた。新郎、あなた。新婦の欄は、空白だった。",
        },
      ],
    })),
  ],
};
