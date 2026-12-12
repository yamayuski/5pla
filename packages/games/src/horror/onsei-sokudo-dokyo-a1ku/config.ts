import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「読経のテープ」の演出データ。
 * interact 連鎖、zone 発火、人影 sou / sou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "onsei-sokudo-dokyo-a1ku",
  title: "読経のテープ",
  intro: [
    "夜の宿坊。",
    "遠くで、木魚。",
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
        { type: "subtitle", text: "夜の宿坊。読経のテープを、整理する。", duration: 5 },
        { type: "objective", text: "テープレコーダーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "teepu", label: "テープレコーダーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "teepu" }, volume: 0.6 },
        { type: "subtitle", text: "再生すると、読経に、混じる声。あなたの名前を、戒名のように、唱えている。", duration: 5 },
        { type: "objective", text: "仏壇を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "butsudan", label: "仏壇を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "butsudan" }, volume: 0.6 },
        { type: "subtitle", text: "仏壇の線香の煙が、逆流する。灰に、足跡が、浮かぶ。", duration: 5 },
        { type: "objective", text: "経本の棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kyouhon", label: "経本の棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kyouhon" }, volume: 0.6 },
        { type: "subtitle", text: "経本の一冊に、あなたの筆跡。写経の最後の行が、今夜の日付。", duration: 5 },
        { type: "objective", text: "障子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shouji2", label: "障子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "shouji2" }, volume: 0.6 },
        { type: "subtitle", text: "障子に、人影。立って、正座して、また、立っている。", duration: 5 },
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
        { type: "subtitle", text: "テープの読経が、半拍、速くなった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "障子の前に、墨染の僧。こちらに、背を向け、テープの声に、合わせて、唱和している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "障子が、全て内側から、破れる。僧の顔が、経文の文字で、真っ黒に、埋まって、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sou2", visible: false },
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
        { type: "lights", group: "do", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "宿坊の襖が、全て閉まる。テープの読経が、部屋の外から、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "do", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sou2", visible: true },
        { type: "move", target: "sou2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "読経のテープ",
          text: "「戒名を、授けます」\n翌朝、仏壇に、新しい位牌。あなたの名前が、墨で、書かれていた。",
        },
      ],
    })),
  ],
};
