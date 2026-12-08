import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「監視台」の演出データ。
 * 監視台の灯り group tower、双眼鏡の看板 binos（interact）、波間の人影 h1〜h4、梯子から上る人影 climber。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kanshidai-q4wn",
  title: "監視台",
  intro: [
    "冬の海岸。遊泳禁止になった海水浴場の、ライフセーバー訓練。",
    "夜の監視台に、あなた一人。",
  ],
  spawn: { position: [0, 1.6, 1.8], lookAt: [0, 1.5, 30] },
  fog: { color: [0.02, 0.04, 0.06], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.4 },
        { type: "subtitle", text: "冬の海岸。ライフセーバーの訓練で、監視台に一晩、登ることになった。", duration: 5 },
        { type: "objective", text: "双眼鏡で沖を見て、異常がないか確認する" },
      ],
    },
    {
      id: "look1",
      when: { type: "interact", target: "binos", label: "双眼鏡を覗く", maxDistance: 3 },
      unless: ["look2"],
      actions: [
        { type: "visible", target: "h1", visible: true },
        { type: "subtitle", text: "暗い海。波間に、頭がひとつ。……浮き球だろう。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "look2",
      when: { type: "interact", target: "binos", label: "双眼鏡を覗く", maxDistance: 3 },
      requires: ["look1"],
      unless: ["look3"],
      actions: [
        { type: "visible", target: "h2", visible: true },
        { type: "visible", target: "h1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "頭が、二つ。さっきより、岸に近い。台の下から、梯子のきしむ音。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "look3",
      when: { type: "interact", target: "binos", label: "双眼鏡を覗く", maxDistance: 3 },
      requires: ["look2"],
      actions: [
        { type: "visible", target: "h3", visible: true },
        { type: "visible", target: "h4", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "四つ。梯子が、四段ぶん、きしんだ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 60 },
      unless: ["look1"],
      actions: [
        { type: "visible", target: "h1", visible: true },
        { type: "subtitle", text: "波間に、小さな丸い影が浮いている。双眼鏡がなくても、見える。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "tide",
      when: { type: "time", at: 125 },
      actions: [
        { type: "subtitle", text: "波の音が、いつの間にか、足元のすぐ下から聞こえる。", duration: 5 },
        { type: "sound", sound: "drip", at: "player", volume: 0.5 },
        { type: "heartbeat", bpm: 90 },
        { type: "fog", density: 0.06, duration: 6 },
      ],
    },
    {
      id: "climb",
      when: { type: "time", at: 170 },
      actions: [
        { type: "sound", sound: "creak", at: "behind", volume: 0.8 },
        { type: "sound", sound: "step", at: "behind", volume: 0.7 },
        { type: "shake", intensity: 0.03, duration: 2 },
        { type: "lights", group: "tower", on: false },
        { type: "subtitle", text: "梯子を、誰かが上ってくる。四人ぶんの重さ。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "梯子の口を見張る" },
      ],
    },
    {
      id: "top",
      when: { type: "after", trigger: "climb", delay: 14 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "climber", visible: true },
        { type: "face", target: "climber" },
        { type: "sound", sound: "breath", at: { node: "climber" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "梯子の口から、濡れた髪が、のぞいた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "climber", maxAngleDeg: 22, maxDistance: 10 },
      requiresAny: ["top"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "climber" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "climber" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "監視台",
          text: "翌朝、監視台の梯子には、海藻と、四人分の濡れた足跡が残っていた。\n足跡は、台の上で、途切れていた。",
        },
      ],
    })),
  ],
};
