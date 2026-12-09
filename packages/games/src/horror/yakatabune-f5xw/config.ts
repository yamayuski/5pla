import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「屋形船の人数」の演出データ。
 * 膳 zen-1/4 の interact、人影 guest-1/2 / captain、乗降口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yakatabune-f5xw",
  title: "屋形船の人数",
  intro: [
    "貸切の屋形船。川面を滑り出した。",
    "座敷の膳は、一人分のはずだ。",
  ],
  spawn: { position: [0, 1.4, 1.2], lookAt: [0, 1.3, 10] },
  fog: { color: [0.07, 0.05, 0.05], density: 0.02 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.07,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "貸切の屋形船。川面を滑り出した。船内は、あなた一人のはずだ。", duration: 5 },
        { type: "objective", text: "膳を確かめる" },
      ],
    },
    {
      id: "z1",
      when: { type: "interact", target: "zen-1", label: "膳を確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "zen-1" }, volume: 0.5 },
        { type: "subtitle", text: "箸が二膳、揃えて置かれている。……頼んだのは一人分だ。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 80 },
      actions: [
        { type: "visible", target: "guest-1", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座敷の隅に先客。盃を持ったまま、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "guest-1", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "guest-1", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "振り向くと、膳が一つ増えている。", duration: 5 },
      ],
    },
    {
      id: "g2",
      when: { type: "time", at: 125 },
      actions: [
        { type: "visible", target: "guest-2", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "反対の席にも、濡れた着物の人影。船の揺れに合わせて、揺れていない。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "g2-gone",
      when: { type: "lookAway", target: "guest-2", minAngleDeg: 70 },
      requires: ["g2"],
      actions: [
        { type: "visible", target: "guest-2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "z3",
      when: { type: "interact", target: "zen-4", label: "奥の膳を確かめる", maxDistance: 3 },
      requires: ["z1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "zen-4" }, volume: 0.5 },
        { type: "subtitle", text: "料理が、まだ湯気を立てている。……先ほどまで、誰かが食べていた。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "lights", group: "cabin", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "船のエンジンが止まった。川の真ん中で。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cabin", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "captain", visible: true },
        { type: "move", target: "captain", to: [0, 0, 8], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "captain", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "captain" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "captain" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "屋形船の人数",
          text: "「お客様、全員お揃いです」\n翌朝、屋形船は桟橋に戻っていた。\n乗船名簿の人数は、座敷の膳の数と同じ、四人になっていた。",
        },
      ],
    })),
  ],
};
