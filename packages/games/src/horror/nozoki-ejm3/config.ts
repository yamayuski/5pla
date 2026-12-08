import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「覗き穴」の演出データ。
 * 廊下の照明 group corr、扉の看板 d501〜d505（interact）、非常口の扉 fire-door、人影 behind-1 / behind-2 / outside。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nozoki-ejm3",
  title: "覗き穴",
  intro: [
    "帰宅したが、鍵が回らない。部屋を間違えたようだ。",
    "五つ並ぶ扉の覗き穴から、自分の部屋を探すことにした。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.015 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "帰宅したら、鍵が合わなかった。部屋を間違えたらしい。", duration: 5 },
        { type: "objective", text: "501〜505号室の覗き穴から、自分の部屋を探す" },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "d501", label: "覗き穴をのぞく（501）", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.2 },
        { type: "subtitle", text: "覗き穴の向こう、魚眼のゆがんだ廊下。……こちら側に立つ自分の背中が、小さく見える。", duration: 5 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "d502", label: "覗き穴をのぞく（502）", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "subtitle", text: "同じ廊下。自分の背中の、すぐ後ろに、もう一人。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
        { type: "visible", target: "behind-1", visible: true },
      ],
    },
    {
      id: "p3",
      when: { type: "interact", target: "d503", label: "覗き穴をのぞく（503）", maxDistance: 3 },
      requires: ["p2"],
      actions: [
        { type: "subtitle", text: "振り返る。……誰もいない。のぞくと、さっきより近い。", duration: 5 },
        { type: "visible", target: "behind-1", visible: false },
        { type: "visible", target: "behind-2", visible: true },
        { type: "heartbeat", bpm: 92 },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "p4",
      when: { type: "interact", target: "d504", label: "覗き穴をのぞく（504）", maxDistance: 3 },
      requires: ["p3"],
      actions: [
        { type: "lights", group: "corr", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "覗き穴が、真っ黒だ。誰かが、向こう側から覗き返している。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.6 },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 120 },
      unless: ["p4"],
      actions: [
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の端で、蛍光灯が一本、順番に消えていく。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 165 },
      actions: [
        { type: "lights", group: "corr", on: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "来た側の扉が閉まる音。非常口の灯りだけが、緑に光っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 115 },
        { type: "objective", text: "非常口まで走る" },
      ],
    },
    {
      id: "fire-open",
      when: { type: "zone", center: [0, 1.5, 16], radius: 2.6 },
      requires: ["lock"],
      unless: SCARES,
      actions: [
        { type: "door", door: "fire-door", state: "unlock" },
        { type: "door", door: "fire-door", state: "open" },
        { type: "visible", target: "outside", visible: true },
        { type: "sound", sound: "creak", at: { node: "fire-door" }, volume: 0.8 },
        { type: "visible", target: "behind-2", visible: false },
        { type: "visible", target: "behind-1", visible: false },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "非常口が開いた。……外の暗闇に、覗き穴と同じ顔が、ある。", duration: 5 },
      ],
    },
    {
      id: "fire-open-auto",
      when: { type: "after", trigger: "lock", delay: 30 },
      unless: ["fire-open", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "fire-door", state: "unlock" },
        { type: "door", door: "fire-door", state: "open" },
        { type: "visible", target: "outside", visible: true },
        { type: "sound", sound: "creak", at: { node: "fire-door" }, volume: 0.8 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "非常口が、内側から開いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "outside", maxAngleDeg: 18, maxDistance: 16 },
      requiresAny: ["fire-open", "fire-open-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "outside" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 318 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "outside" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "覗き穴",
          text: "管理会社の記録では、そのマンションの廊下に、覗き穴のある扉はない。\n五階建てのはずの建物の、六階の廊下だけが、写真に残っていた。",
        },
      ],
    })),
  ],
};
