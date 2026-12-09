import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「駐在所の落とし物」の演出データ。
 * 電話 phone の interact、札 tag-1/3 の look 連動の字幕、人影 officer / lost。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chuzaisho-17on",
  title: "駐在所の落とし物",
  intro: [
    "山道で道に迷い、灯りのついた駐在所に着いた。",
    "誰かに道を尋ねたい。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 8] },
  fog: { color: [0.06, 0.06, 0.07], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "山道で道に迷い、灯りのついた駐在所に入った。「パトロール中」の札。", duration: 5 },
        { type: "objective", text: "電話を借りる" },
      ],
    },
    {
      id: "phone",
      when: { type: "interact", target: "phone", label: "電話を借りる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "phone" }, volume: 0.6 },
        { type: "subtitle", text: "受話器の向こうは、無言。……ただ、駐在所の中で、別の電話が鳴っている。", duration: 5 },
        { type: "objective", text: "落とし物棚を見る" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "tag1",
      when: { type: "look", target: "tag-1", maxAngleDeg: 25, maxDistance: 9 },
      requires: ["phone"],
      actions: [
        { type: "subtitle", text: "札の拾得者が「山田」から、あなたの名前に書き換わっている。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "officer",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "officer", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥の戸口に制服。帽子の下は、暗くて見えない。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "officer-gone",
      when: { type: "lookAway", target: "officer", minAngleDeg: 70 },
      requires: ["officer"],
      actions: [
        { type: "visible", target: "officer", visible: false },
        { type: "sound", sound: "creak", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "tag2",
      when: { type: "look", target: "tag-3", maxAngleDeg: 25, maxDistance: 9 },
      requires: ["tag1"],
      actions: [
        { type: "subtitle", text: "三枚とも、あなたの名前。品名が「傘」「靴」「腕時計」から、「あなた」に。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "box", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "「落とし物は、お預かりします」", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "box", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "lost", visible: true },
        { type: "move", target: "lost", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "lost", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "lost" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "lost" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "駐在所の落とし物",
          text: "朝、駐在所の台帳に、新しい拾得物が一件記入されていた。\n品名：男性（身元不明）。拾得場所：この部屋。",
        },
      ],
    })),
  ],
};
