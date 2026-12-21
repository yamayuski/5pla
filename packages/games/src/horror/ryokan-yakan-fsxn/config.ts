import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旅館の夜間フロント」の演出データ。
 * interact 連鎖、zone 発火、人影 kyaku11 / kyaku12、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ryokan-yakan-fsxn",
  title: "旅館の夜間フロント",
  intro: [
    "山奥の旅館のフロント。",
    "遠くで、廊下の軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "山奥の旅館。夜間フロントに、立つ。", duration: 5 },
        { type: "objective", text: "鍵棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kagidana", label: "鍵棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagidana" }, volume: 0.6 },
        { type: "subtitle", text: "宿泊カード。満室、のはずが、全員、同じ名前。あなたの名前。", duration: 5 },
        { type: "objective", text: "宿泊カードを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "card10", label: "宿泊カードを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "card10" }, volume: 0.6 },
        { type: "subtitle", text: "呼び鈴を押さないと、鳴る。誰も、押していないのに、何度も。", duration: 5 },
        { type: "objective", text: "呼び鈴を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yobirin", label: "呼び鈴を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yobirin" }, volume: 0.6 },
        { type: "subtitle", text: "宿帳の最後の頁。「チェックアウトの記録なし。三十年」。", duration: 5 },
        { type: "objective", text: "宿帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yadochou", label: "宿帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yadochou" }, volume: 0.6 },
        { type: "subtitle", text: "鍵棚に、全ての鍵。しかし、一つ、足りない。あなたの、部屋の、鍵。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "館内の廊下から、一斉に、扉の閉まる音が、響く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku11", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ロビーの隅に、浴衣の客。ずっと、鍵を、探している。足元に、無数の鍵が、散らばる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku11", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku11", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku12", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "呼び鈴が、鳴り響く。鍵棚の全ての鍵が、同時に落ちる。館内の全ての部屋の扉が、一斉に、開いた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku12", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku12", visible: false },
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
        { type: "lights", group: "ry", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の奥から、鍵を回す音が、順に、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ry", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku12", visible: true },
        { type: "move", target: "kyaku12", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku12", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku12" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku12" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旅館の夜間フロント",
          text: "「お部屋の鍵を、どうぞ」\n翌朝、旅館のフロントには、鍵が一つ、足りなかった。宿帳の最後には、あなたの名前と、永遠の、宿泊の印。",
        },
      ],
    })),
  ],
};
