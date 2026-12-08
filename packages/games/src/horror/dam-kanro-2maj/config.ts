import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ダムの監査廊」の演出データ。
 * 通路灯 group gal、赤灯 group end、点検ポイント point1〜4（interact）、漏水表示 leak、人影 worker / follower。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dam-kanro-2maj",
  title: "ダムの監査廊",
  intro: [
    "ダム堤体内の監査廊。",
    "一人で奥まで点検する。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 16] },
  fog: { color: [0.04, 0.05, 0.05], density: 0.018 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.4 },
        { type: "subtitle", text: "ダム堤体内の監査廊。水位計の点検で、一人で奥まで歩く。", duration: 5 },
        { type: "objective", text: "点検ポイントを順に確認する" },
      ],
    },
    {
      id: "lk",
      when: { type: "look", target: "leak", maxAngleDeg: 35, maxDistance: 6 },
      actions: [
        { type: "subtitle", text: "漏水、異常なし。水音、正常。……壁の向こうの水音は、ずっと、ゆっくり、歩いている。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "point1", label: "水位計を確認する", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.5 },
        { type: "subtitle", text: "水位は正常。……壁の中から、水音が、足音に合わせて、ついてくる。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "point2", label: "水位計を確認する", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "止まると、水音も、止まる。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "depth",
      when: { type: "look", target: "depth", maxAngleDeg: 35, maxDistance: 8 },
      requires: ["p1"],
      actions: [
        { type: "subtitle", text: "堤体内、水深、あなたの足もと。……壁の向こうに、水位は、ないはずだ。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "w1",
      when: { type: "zone", center: [0, 1.6, 22], radius: 4 },
      actions: [
        { type: "visible", target: "worker", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "通路の先に、作業員の人影が、背を向けて立っている。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "w-gone",
      when: { type: "lookAway", target: "worker", minAngleDeg: 75 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "worker", visible: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "目を離すと、いない。通路が、少し、短くなった気がする。", duration: 5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 80 },
      unless: ["p1"],
      actions: [
        { type: "sound", sound: "drip", at: "behind", volume: 0.6 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "背後で、水を、踏む音。", duration: 5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "gal", on: false },
        { type: "lights", group: "end", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "follower", visible: true },
        { type: "face", target: "follower" },
        { type: "subtitle", text: "通路の灯りが奥から順に消え、突き当たりだけが赤く点いた。濡れた作業着の人影が、近づいてくる。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "引き返す" },
      ],
    },
    {
      id: "flood",
      when: { type: "time", at: 205 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "follower" },
        { type: "sound", sound: "rumble", at: "player", volume: 1.0 },
        { type: "shake", intensity: 0.07, duration: 2 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "壁の中から、水が、轟音を立てて、迫ってくる。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "follower", maxAngleDeg: 22, maxDistance: 22 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "follower" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "follower" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ダムの監査廊",
          text: "翌朝、ダム管理所は言った。「監査廊は、昨日から、立ち入り禁止です」。\n点検簿には、あなたの名前で、通路の水位が、胸の高さと記録されていた。",
        },
      ],
    })),
  ],
};
