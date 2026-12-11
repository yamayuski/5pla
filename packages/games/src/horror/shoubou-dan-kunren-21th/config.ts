import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「消防団の詰所の夜警」の演出データ。
 * 拍子木 hyoshigi → hose9 → hanshou → yakei の interact 連鎖、zone 発火の半鐘、人影 dan / dan2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shoubou-dan-kunren-21th",
  title: "消防団の詰所の夜警",
  intro: [
    "年末の消防団詰所。",
    "夜道の向こうで、拍子木が、小さく、鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.08, 0.05, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "年末の夜警。拍子木を持つ。", duration: 5 },
        { type: "objective", text: "拍子木を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hyoshigi", label: "拍子木を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hyoshigi" }, volume: 0.6 },
        { type: "subtitle", text: "拍子木を打つ。遠くから、拍子木の返事。数は、一つ多い。", duration: 5 },
        { type: "objective", text: "ホース掛けを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hose9", label: "ホース掛けを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hose9" }, volume: 0.6 },
        { type: "subtitle", text: "ホースが、濡れている。巻きの端から、煤の匂いと、焦げた髪の匂いが、立つ。", duration: 5 },
        { type: "objective", text: "半鐘を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hanshou", label: "半鐘を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "hanshou" }, volume: 0.6 },
        { type: "subtitle", text: "半鐘が、一打ちだけ、鳴る。外の拍子木が、止む。静寂が、窓の外に、立つ。", duration: 5 },
        { type: "objective", text: "夜警名簿を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yakei", label: "夜警名簿を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yakei" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の最終行。「殉職　一名　当番　あなた」。日付は、今夜。", duration: 5 },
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
        { type: "subtitle", text: "遠くで、半鐘が、乱打される。焦げ臭い風が、窓の隙間から、吹き込む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "dan", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の夜道に、法被の団員が、一人。拍子木を打つ手が、ずっと、同じ間隔で、こちらへ、近づく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "dan", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "dan", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "dan2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "煤けた法被の影が、扉の向こうから、拍子木を打ちながら、焦げ臭い息で、入ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "dan2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "dan2", visible: false },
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
        { type: "lights", group: "sb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "拍子木の音が、扉の前で、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "dan2", visible: true },
        { type: "move", target: "dan2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dan2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dan2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dan2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "消防団の詰所の夜警",
          text: "「火の用心」\n翌朝、詰所の半鐘の下に、焦げた拍子木が一対、置かれていた。名簿の当番欄の、あなたの名前だけが、煤で、塗りつぶされていた。",
        },
      ],
    })),
  ],
};
