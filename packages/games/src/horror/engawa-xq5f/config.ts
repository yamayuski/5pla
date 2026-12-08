import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「縁側の風鈴」の演出データ。
 * 縁側の照明 group deck、送り火 group yard、風鈴 furin、人影 y1〜y3、仏間 shoji。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "engawa-xq5f",
  title: "縁側の風鈴",
  intro: [
    "お盆の夜、祖母の家の縁側。",
    "家には誰もいない。風鈴だけが、涼しげに鳴る。",
  ],
  spawn: { position: [0, 1.6, 2.0], lookAt: [0, 1.5, 10] },
  fog: { color: [0.03, 0.03, 0.05], density: 0.014 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "お盆の夜。祖母の家の縁側。スイカが四切れ、皿に載っている。", duration: 5 },
        { type: "objective", text: "縁側で涼む" },
      ],
    },
    {
      id: "plate",
      when: { type: "interact", target: "plate", label: "スイカを数える", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "四切れ。……さっきは、五切れだった。誰が食べた？", duration: 5 },
      ],
    },
    {
      id: "f1",
      when: { type: "time", at: 30 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "furin" }, volume: 0.6 },
        { type: "visible", target: "y1", visible: true },
        { type: "subtitle", text: "チリン。風はない。庭の暗がりに、人影が一つ。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "f1-gone",
      when: { type: "lookAway", target: "y1", minAngleDeg: 65 },
      requires: ["f1"],
      actions: [
        { type: "visible", target: "y1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "f2",
      when: { type: "time", at: 75 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "furin" }, volume: 0.7 },
        { type: "visible", target: "y1", visible: true },
        { type: "visible", target: "y2", visible: true },
        { type: "move", target: "y1", to: [-2, 0, 14], duration: 3 },
        { type: "subtitle", text: "チリン。人影が、二つ。……さっきよりも、近い。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "coil",
      when: { type: "interact", target: "coil", label: "蚊取り線香を見る", maxDistance: 3 },
      requires: ["f2"],
      actions: [
        { type: "subtitle", text: "線香は、真ん中で折れて、灰が、人の形に積もっている。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "f3",
      when: { type: "time", at: 125 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "furin" }, volume: 0.8 },
        { type: "visible", target: "y3", visible: true },
        { type: "move", target: "y2", to: [0, 0, 12], duration: 4 },
        { type: "move", target: "y3", to: [3, 0, 11], duration: 4 },
        { type: "lights", group: "yard", on: false },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "チリン。送り火が、消えた。三人とも、縁側へ向かって、歩いてくる。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "shoji",
      when: { type: "time", at: 165 },
      actions: [
        { type: "sound", sound: "knock", at: { node: "shoji" }, volume: 0.6 },
        { type: "subtitle", text: "後ろの仏間の障子が、内側から、叩かれた。", duration: 4 },
        { type: "heartbeat", bpm: 108 },
        { type: "drone", level: 0.3 },
      ],
    },
    {
      id: "f4",
      when: { type: "time", at: 200 },
      actions: [
        { type: "lights", group: "deck", on: false },
        { type: "sound", sound: "chime", at: { node: "furin" }, volume: 1.0 },
        { type: "move", target: "y1", to: [-2, 0, 6], duration: 3 },
        { type: "move", target: "y2", to: [0, 0, 7], duration: 3 },
        { type: "move", target: "y3", to: [2, 0, 6], duration: 3 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "風鈴が、一斉に、狂ったように鳴る。縁側の灯りが消えた。", duration: 5 },
        { type: "heartbeat", bpm: 122 },
        { type: "objective", text: "仏間へ逃げる" },
      ],
    },
    {
      id: "butsuma",
      when: { type: "interact", target: "shoji", label: "仏間の障子を開ける", maxDistance: 3 },
      requires: ["f4"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "slam", at: { node: "shoji" }, volume: 0.9 },
        { type: "visible", target: "y2", visible: true },
        { type: "move", target: "y2", to: [0, 0, 3], duration: 0.8 },
        { type: "lights", group: "deck", on: true },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "開けた障子の向こうから、見知らぬ顔が、白い着物で、にゅっと出てきた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "f4", delay: 34 },
      unless: ["butsuma", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "y2", visible: true },
        { type: "move", target: "y2", to: [0, 0, 3], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "y2", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["butsuma", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "y2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "y2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "縁側の風鈴",
          text: "翌朝、祖母は言った。「迎え火は、焚いてないよ。今年は誰も、帰ってこないでしょう」\n縁側の板には、庭から向かって、濡れた足跡が、びっしり並んでいた。",
        },
      ],
    })),
  ],
};
