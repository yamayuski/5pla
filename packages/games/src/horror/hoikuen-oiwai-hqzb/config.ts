import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「病室の窓際の折り鶴」の演出データ。
 * 千羽鶴 tsuru → menkai → bed8 → tenteki2 の interact 連鎖、zone 発火の落ちる鶴、人影 kanja / kanja2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoikuen-oiwai-hqzb",
  title: "病室の窓際の折り鶴",
  intro: [
    "入院病棟の夜の病室。",
    "遠くで、ナースコールが、小さく鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.075, 0.07], density: 0.025 },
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
        { type: "subtitle", text: "病室。見舞いのあと、窓辺を片付ける。", duration: 5 },
        { type: "objective", text: "千羽鶴を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsuru", label: "千羽鶴を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tsuru" }, volume: 0.6 },
        { type: "subtitle", text: "千羽鶴の羽の字。「早く、元気に、なって」。筆跡は、全て、あなたのもの。", duration: 5 },
        { type: "objective", text: "面会票を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "menkai", label: "面会票を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "menkai" }, volume: 0.6 },
        { type: "subtitle", text: "面会票の最後の行。面会者、あなた。患者名の欄は、真っ黒に、塗られている。", duration: 5 },
        { type: "objective", text: "ベッドを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bed8", label: "ベッドを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "bed8" }, volume: 0.6 },
        { type: "subtitle", text: "ベッドの名札が、あなたの名前に変わる。シーツの胸の上下が、あなたの呼吸に、同期する。", duration: 5 },
        { type: "objective", text: "点滴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tenteki2", label: "点滴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tenteki2" }, volume: 0.6 },
        { type: "subtitle", text: "点滴の管が、あなたの腕の方へ、伸びる。滴下の音が、鼓動と、重なる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "病室の窓の鶴が、一羽ずつ、落ちる。床で、人の指の形に、変わる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanja", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ベッドの上に、患者の、輪郭。シーツが、胸の位置だけ、規則正しく、上下している。患者の顔は、見えない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanja", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanja", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanja2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓辺の千羽鶴が、一斉に、羽ばたく。その背後に、ベッドから起き上がった、患者が、あなたの方に、歩く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanja2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanja2", visible: false },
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
        { type: "lights", group: "hn2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "シーツの下から、爪の音が、這う。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hn2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanja2", visible: true },
        { type: "move", target: "kanja2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanja2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "病室の窓際の折り鶴",
          text: "「早く、元気に、なってね」\n翌朝、病室の名札が、あなたの名前に変わっていた。窓辺には、あなたの字で書かれた、千羽鶴が、揺れていた。",
        },
      ],
    })),
  ],
};
