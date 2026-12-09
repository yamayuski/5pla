import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「壁の向こう」の演出データ。
 * 部屋灯 group room、隣室灯 group next、壁の看板 knock1〜3（interact）、人影 neighbor / outside。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kabe-f8yd",
  title: "壁の向こう",
  intro: [
    "引っ越して、最初の夜。段ボールの山の中で荷ほどきをしている。",
    "アパートは、静かだ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 5] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.008 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "引っ越して、最初の夜。段ボールの間で、荷ほどきをしている。", duration: 5 },
        { type: "objective", text: "荷ほどきを続ける" },
      ],
    },
    {
      id: "memo",
      when: { type: "look", target: "memo", maxAngleDeg: 35, maxDistance: 6 },
      actions: [
        { type: "subtitle", text: "入居のしおり。隣室は、空室。三年前から。", duration: 5 },
      ],
    },
    {
      id: "k1",
      when: { type: "time", at: 30 },
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.7 },
        { type: "subtitle", text: "コン。コン。隣の部屋から、壁を叩く音。……隣は、空室のはず。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "knock1", label: "壁を叩き返す", maxDistance: 3 },
      requires: ["k1"],
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.6 },
        { type: "subtitle", text: "叩き返すと、向こうから、三回、返ってきた。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "k2",
      when: { type: "time", at: 80 },
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.8 },
        { type: "sound", sound: "knock", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "コン、コン、コン。今度は、壁の別の場所から。人の拳の高さ、あなたの、肩の位置。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "r2",
      when: { type: "interact", target: "knock2", label: "壁を叩き返す", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.6 },
        { type: "sound", sound: "knock", at: "player", volume: 0.5 },
        { type: "subtitle", text: "叩き返す。すぐ、壁の向こうで、床を、這う音。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "n1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "lights", group: "next", on: true },
        { type: "subtitle", text: "壁の継ぎ目の隙間から、細い光が漏れた。隣の部屋の灯りが、点いている。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "room", on: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "あなたの部屋の灯りが、消えた。壁の隙間の光だけが、あなたの足元を、照らしている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "壁を、確かめる" },
      ],
    },
    {
      id: "r3",
      when: { type: "interact", target: "knock3", label: "壁を確かめる", maxDistance: 3 },
      requires: ["dark"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "outside", visible: true },
        { type: "face", target: "outside" },
        { type: "sound", sound: "knock", at: "behind", volume: 0.9 },
        { type: "sound", sound: "breath", at: { node: "outside" }, volume: 0.7 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "壁の向こうから、息が、触れた。……窓の外に、ベランダの暗がりに、誰かが立っている。", duration: 5 },
      ],
    },
    {
      id: "r3-auto",
      when: { type: "time", at: 200 },
      unless: ["r3", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "outside", visible: true },
        { type: "face", target: "outside" },
        { type: "sound", sound: "knock", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ベランダの窓の外に、誰かが、立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "outside", maxAngleDeg: 22, maxDistance: 10 },
      requiresAny: ["r3", "r3-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "outside" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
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
          title: "壁の向こう",
          text: "翌朝、不動産屋は言った。そのアパートに、隣室は、存在しない、と。\n壁の向こうは、外壁。叩く跡だけが、内側から、無数に、ついていた。",
        },
      ],
    })),
  ],
};
