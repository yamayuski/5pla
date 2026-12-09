import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「潜水調査艇の気密点検」の演出データ。
 * 耐圧計 gauge → valve → porthole → logbook の interact 連鎖、zone 発火のノック、人影 diver / hull、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sensuitei-tenken-whe5",
  title: "潜水調査艇の気密点検",
  intro: [
    "潜水調査艇の気密試験。",
    "耐圧殻の、軋む音だけ。",
  ],
  spawn: { position: [0, 1.6, 0.8], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.04, 0.04], density: 0.02 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "潜水調査艇の気密試験。乗員は、あなた一人のはず。外壁から、時々、金属音。", duration: 5 },
        { type: "objective", text: "耐圧計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gauge", label: "耐圧計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "gauge" }, volume: 0.6 },
        { type: "subtitle", text: "耐圧計は、３４００ｍ。この艇は、まだ、岸壁の、ドックの、中。表示が、一つずつ、深くなる。", duration: 5 },
        { type: "objective", text: "バルブを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "valve", label: "バルブを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "valve" }, volume: 0.6 },
        { type: "subtitle", text: "バルブの、ハンドルが、勝手に、回る。外から、コン、コン、と、叩く音が、内側へ、近づく。", duration: 5 },
        { type: "objective", text: "のぞき窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "porthole", label: "のぞき窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "porthole" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外は、水。そこに、顔が、張りついて、こちらを、見ている。唇が、動く。「あけて」", duration: 5 },
        { type: "objective", text: "点検簿を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "logbook", label: "点検簿を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "logbook" }, volume: 0.6 },
        { type: "subtitle", text: "点検簿の、最後の行。乗員、二名。一名、帰還せず。日付は、今夜。", duration: 5 },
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
        { type: "subtitle", text: "ハッチの、内側から、ノックの音。三回。船内が、きしむ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "diver", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "耐圧殻の隅に、潜水服の影。ヘルメットの窓が、内側から、曇っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "diver", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "diver", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hull", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "丸い壁の、継ぎ目から、水が、にじむ。人の背丈の、影が、ゆっくり、立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hull", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hull", visible: false },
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
        { type: "lights", group: "sub", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "気圧が、急に、上がる。耳の奥が、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sub", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hull", visible: true },
        { type: "move", target: "hull", to: [0.0, 0.0, 4.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hull", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hull" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 326 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hull" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "潜水調査艇の気密点検",
          text: "「ハッチ、開きます」\n翌朝、潜水調査艇のドックは水浸しだった。ハッチの内側に、濡れた手形が、点検簿の署名と、同じ数だけ、並んでいた。",
        },
      ],
    })),
  ],
};
