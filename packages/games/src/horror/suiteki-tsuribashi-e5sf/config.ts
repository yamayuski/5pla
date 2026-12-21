import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「吊り橋の夜回り」の演出データ。
 * interact 連鎖、zone 発火、人影 fujin / fujin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "suiteki-tsuribashi-e5sf",
  title: "吊り橋の夜回り",
  intro: [
    "谷の吊り橋の見張り小屋。",
    "遠くで、川の轟き。",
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
        { type: "subtitle", text: "谷の吊り橋。夜回りの点検を、する。", duration: 5 },
        { type: "objective", text: "点検簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tenken4", label: "点検簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tenken4" }, volume: 0.6 },
        { type: "subtitle", text: "点検簿の転落者数。今年だけで、毎月一人。今月分の欄は、空白。", duration: 5 },
        { type: "objective", text: "渡り板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ita", label: "渡り板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ita" }, volume: 0.6 },
        { type: "subtitle", text: "渡り板の一枚に、爪の跡。谷側から、這い上がった跡。", duration: 5 },
        { type: "objective", text: "ロープを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "rope3", label: "ロープを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rope3" }, volume: 0.6 },
        { type: "subtitle", text: "ロープに、結ばれた布。何枚もの、ばらばらの、人の服。", duration: 5 },
        { type: "objective", text: "懐中時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei", label: "懐中時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "懐中時計の針が、逆回転する。橋の向こうから、足音が、戻ってくる。", duration: 5 },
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
        { type: "subtitle", text: "橋全体が、風もないのに、ゆっくり、揺れ始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "fujin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "橋の中ほどに、白い服の女。手すりの外側に、足を下ろして、座っている。顔は、谷の底を、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "fujin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "fujin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "fujin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "橋が、一気に揺れる。白い女が、手すりの外から、逆さまに、這い上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "fujin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "fujin2", visible: false },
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
        { type: "lights", group: "st3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "橋の板が、一枚ずつ、向こうから、軋んで、近づいてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "st3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "fujin2", visible: true },
        { type: "move", target: "fujin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "fujin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fujin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fujin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "吊り橋の夜回り",
          text: "「渡るときは、一人ずつ」\n翌朝、吊り橋の点検簿に、新しい署名が、一行増えていた。あなたの名前。転落者の、欄だった。",
        },
      ],
    })),
  ],
};
