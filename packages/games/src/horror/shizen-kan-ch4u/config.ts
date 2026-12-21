import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「自然観察小屋のバードウォッチ」の演出データ。
 * ノート note2 → sougan → zukan → nozoki の interact 連鎖、zone 発火の羽音、人影 kakashi4 / hitotori、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shizen-kan-ch4u",
  title: "自然観察小屋のバードウォッチ",
  intro: [
    "早朝の野鳥観察小屋。",
    "遠くで、鳥が、一斉に、飛び立つ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4] },
  fog: { color: [0.04, 0.05, 0.035], density: 0.03 },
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
        { type: "subtitle", text: "早朝の野鳥観察小屋。鳥の数を、記録する。", duration: 5 },
        { type: "objective", text: "観察ノートを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "note2", label: "観察ノートを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "note2" }, volume: 0.6 },
        { type: "subtitle", text: "ノートの記録。「ヒト、二十羽」。書いたのは、あなた。記憶は、ない。", duration: 5 },
        { type: "objective", text: "双眼鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sougan", label: "双眼鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "sougan" }, volume: 0.6 },
        { type: "subtitle", text: "双眼鏡の先、鳥の顔が、全員、あなたの知っている、人。囀りは、あなたを、呼んでいる。", duration: 5 },
        { type: "objective", text: "図鑑を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zukan", label: "図鑑を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "zukan" }, volume: 0.6 },
        { type: "subtitle", text: "図鑑の最後の頁。「ヒトの囀り」。あなたの声が、既に、載っている。", duration: 5 },
        { type: "objective", text: "覗き窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nozoki", label: "覗き窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nozoki" }, volume: 0.6 },
        { type: "subtitle", text: "覗き窓が、一羽の目で、塞がれる。小屋の外壁が、嘴で、叩かれる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鳥の羽ばたきが、小屋全体を、包む。窓の外が、一面、羽で、黒くなる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kakashi4", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "覗き窓の外の枝に、一羽。その首から上は、人の顔。口を、開いて、囀っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kakashi4", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kakashi4", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hitotori", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小屋の外壁を、這い上がる影。人の顔を持つ鳥の群れが、覗き窓から、雪崩れ込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hitotori", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hitotori", visible: false },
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
        { type: "lights", group: "sk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "覗き窓から、羽音と、人の声が、雪崩れ込む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hitotori", visible: true },
        { type: "move", target: "hitotori", to: [0.0, 0.0, 4.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hitotori", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hitotori" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hitotori" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "自然観察小屋のバードウォッチ",
          text: "「ヒト、確認」\n翌朝、観察ノートの最後の頁に、「ヒト、一羽」と、書き足されていた。観察小屋の屋根に、見覚えのある、顔の鳥が、止まっていた。",
        },
      ],
    })),
  ],
};
