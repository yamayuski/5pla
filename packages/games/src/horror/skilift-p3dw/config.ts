import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「リフト最終便」の演出データ。
 * リフト小屋の灯り group hut、ゲレンデ灯 group slope、山頂灯 group top、操作盤の看板 panel（interact）、人影 sit1〜3 / top-fig。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "skilift-p3dw",
  title: "リフト最終便",
  intro: [
    "閉鎖後のスキー場。最終便が出たあと、リフト小屋から点検に出る。",
    "雪は、静かに降っている。",
  ],
  spawn: { position: [0, 1.6, -0.5], lookAt: [0, 1.4, 20] },
  fog: { color: [0.05, 0.06, 0.08], density: 0.014 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "閉鎖後のスキー場。最終便が出たあとの、リフトの点検当番。", duration: 5 },
        { type: "objective", text: "山頂側のリフトの様子を見に行く" },
      ],
    },
    {
      id: "panel",
      when: { type: "interact", target: "panel", label: "運転を確認する", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "subtitle", text: "操作盤。リフトは、停止中。……遠くで、ワイヤーの、軋む音。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 45 },
      unless: ["panel"],
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.5 },
        { type: "subtitle", text: "ワイヤーが、動く音。操作盤は、停止中のままだ。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "visible", target: "sit1", visible: true },
        { type: "subtitle", text: "最初のチェアに、人が座っている。まっすぐ前を向いて、動かない。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "sit1", minAngleDeg: 65 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "sit1", visible: false },
        { type: "visible", target: "sit2", visible: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "チェアの上の人影が、一つ、先のチェアに、移っている。", duration: 5 },
      ],
    },
    {
      id: "seat",
      when: { type: "look", target: "seat-3", maxAngleDeg: 30, maxDistance: 12 },
      actions: [
        { type: "subtitle", text: "座席の雪に、人の形の凹みが、できている。……降り積もる雪は、そこだけ、避けている。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "s3",
      when: { type: "time", at: 120 },
      actions: [
        { type: "visible", target: "sit3", visible: true },
        { type: "visible", target: "sit1", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "slope", on: false },
        { type: "lights", group: "hut", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.9 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "face", target: "sit1" },
        { type: "face", target: "sit2" },
        { type: "face", target: "sit3" },
        { type: "subtitle", text: "照明が消え、リフト小屋の扉が閉まった。座っていた三人が、全員、こちらを向く。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "山頂側を確かめる" },
      ],
    },
    {
      id: "top",
      when: { type: "time", at: 195 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "top", on: true },
        { type: "visible", target: "top-fig", visible: true },
        { type: "face", target: "top-fig" },
        { type: "sound", sound: "creak", at: "player", volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "山頂側に、赤い灯りが点いた。降り場に、リフトの係員が、立っている。「最終便です」", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "top-fig", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["top"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "top-fig" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "top-fig" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "リフト最終便",
          text: "翌朝のゲレンデには、新雪の上に、リフトの真下から山頂まで、一人分の足跡が、続いていた。\n足跡は、チェアの真下で、途切れていた。",
        },
      ],
    })),
  ],
};
