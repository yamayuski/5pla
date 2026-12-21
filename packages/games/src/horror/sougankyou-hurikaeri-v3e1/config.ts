import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「双眼鏡の展望台」の演出データ。
 * interact 連鎖、zone 発火、人影 seki / seki2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sougankyou-hurikaeri-v3e1",
  title: "双眼鏡の展望台",
  intro: [
    "夜の展望台。",
    "風が、強く、吹く。",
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
        { type: "subtitle", text: "夜の展望台。有料双眼鏡で、街を、眺める。", duration: 5 },
        { type: "objective", text: "双眼鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "soganq", label: "双眼鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "soganq" }, volume: 0.6 },
        { type: "subtitle", text: "双眼鏡を覗く。街の窓が、一つ、近づく。窓の中に、同じ展望台。", duration: 5 },
        { type: "objective", text: "柵を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sakuT", label: "柵を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sakuT" }, volume: 0.6 },
        { type: "subtitle", text: "もう一度、百円。窓の中の展望台に、人が、一人。双眼鏡を、覗いている。", duration: 5 },
        { type: "objective", text: "案内パネルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "panelT", label: "案内パネルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "panelT" }, volume: 0.6 },
        { type: "subtitle", text: "案内パネルの夜景の写真。展望台に、二つの人影。片方は、あなた。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jihankiT", label: "自販機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "jihankiT" }, volume: 0.6 },
        { type: "subtitle", text: "もう一度、覗く。窓の中の人物の背中。着ている服が、自分と、同じ。", duration: 5 },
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
        { type: "subtitle", text: "双眼鏡の硬貨が、落ちる音。もう一度、時間が、動き出す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seki", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "展望台の柵の向こうに、人影。街灯りを、背に、立ち、双眼鏡を、こちらへ、向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seki", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seki", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seki2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "双眼鏡の全てが、一斉に、こちらを向く。レンズの中から、無数の目が、あなたを、覗き込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seki2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seki2", visible: false },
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
        { type: "lights", group: "sg2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "双眼鏡の向こうの人物が、ゆっくり、振り返る。こちらに、背後から。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sg2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seki2", visible: true },
        { type: "move", target: "seki2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seki2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seki2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seki2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "双眼鏡の展望台",
          text: "「見ーつけた」\n翌朝、展望台の双眼鏡に、レンズが、一つ、外れて、落ちていた。もう一方のレンズには、あなたの、顔が、貼りついていた。",
        },
      ],
    })),
  ],
};
