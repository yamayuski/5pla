import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「場外馬券場の最終レース」の演出データ。
 * interact 連鎖、zone 発火、人影 jb-hito / jb-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jouigai-baken-r2-q1zc",
  title: "場外馬券場の最終レース",
  intro: [
    "閉場後のフロア。",
    "遠くの、実況の、残響。",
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
        { type: "subtitle", text: "忘れ物の財布を探して、閉場後のフロアへ。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "monita", label: "モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monita" }, volume: 0.6 },
        { type: "subtitle", text: "実況が、馬名を読み上げる。全員、知っている人の、名前。", duration: 5 },
        { type: "objective", text: "発売窓口を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "madoguchi", label: "発売窓口を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "madoguchi" }, volume: 0.6 },
        { type: "subtitle", text: "窓口から、払い戻しの札束。数えると、一枚、あなたの、顔写真。", duration: 5 },
        { type: "objective", text: "予想紙の棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yosou", label: "予想紙の棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "yosou" }, volume: 0.6 },
        { type: "subtitle", text: "予想紙に、赤鉛筆で、あなたの名前に、二重丸。", duration: 5 },
        { type: "objective", text: "マークカード台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "card", label: "マークカード台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "card" }, volume: 0.6 },
        { type: "subtitle", text: "マークカード台の鉛筆が、ひとりでに、塗りつぶしている。", duration: 5 },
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
        { type: "subtitle", text: "モニターの実況。「最終レース、まもなく発走」", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jb-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "最奥の座席、新聞を広げた人影。耳に赤鉛筆。実況に合わせて、頭が、揺れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jb-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jb-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jb-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "新聞が落ちる。顔の、位置に、馬の、長い、顔。蹄が、床を、打つ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jb-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jb-hito2", visible: false },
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
        { type: "lights", group: "jb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "シャッターが降りる。蹄の音が、フロア全体を、走り抜ける。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jb-hito2", visible: true },
        { type: "move", target: "jb-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jb-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jb-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jb-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "場外馬券場の最終レース",
          text: "「ゴール。一着は」\n翌朝、窓口の端末に、未払い戻しの的中。配当は、一名分。",
        },
      ],
    })),
  ],
};
