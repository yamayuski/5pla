import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「標本室の貸出簿」の演出データ。
 * 貸出簿 ledger / 標本棚 shelf-a・b の interact 連鎖、人影 walker / curator、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hyohon-shitsu-lp6d",
  title: "標本室の貸出簿",
  intro: [
    "大学の動物標本室。",
    "瓶の中の目が、一斉に、光を拾っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.06, 0.07, 0.06], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "大学の動物標本室。閉館後の確認作業を頼まれた。まず貸出簿に署名する。", duration: 5 },
        { type: "objective", text: "貸出簿に署名する" },
      ],
    },
    {
      id: "l1",
      when: { type: "interact", target: "ledger", label: "署名する", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "ledger" }, volume: 0.5 },
        { type: "subtitle", text: "署名欄の一つ上に、同じ筆跡の名前が、すでにある。日付は、明日。", duration: 5 },
        { type: "objective", text: "標本棚を見る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shelf-a", label: "標本棚を見る", maxDistance: 3 },
      requires: ["l1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shelf-a" }, volume: 0.5 },
        { type: "subtitle", text: "瓶の中の小さな目が、こちらを向いている。……さっきは、横を向いていた。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "walker", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路を、人影が、ゆっくり横切っていく。瓶を一つずつ、覗き込みながら。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "walker", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "walker", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shelf-b", label: "隣の棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shelf-b" }, volume: 0.6 },
        { type: "subtitle", text: "全部の瓶が、同じ角度でこちらを向いた。ラベルの採集者欄に、あなたの名前。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "curator", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の作業台に、白衣の人影。瓶を拭いている。……あなたの名前のラベルを。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "curator", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "curator", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "hyohon", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "入口が、施錠された。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hyohon", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "curator", visible: true },
        { type: "move", target: "curator", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "curator", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "curator" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "curator" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "標本室の貸出簿",
          text: "「返却期限は、今夜です」\n翌朝、標本棚の最後の空き瓶に、新しいラベルが貼られていた。採集者の欄は、空欄だった。",
        },
      ],
    })),
  ],
};
