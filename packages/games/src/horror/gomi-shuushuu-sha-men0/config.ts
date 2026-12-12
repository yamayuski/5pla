import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ゴミ収集車の夜班」の演出データ。
 * interact 連鎖、zone 発火、人影 sagyouin / sagyouin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gomi-shuushuu-sha-men0",
  title: "ゴミ収集車の夜班",
  intro: [
    "夜のゴミ収集。",
    "遠くで、収集車の音。",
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
        { type: "subtitle", text: "夜のゴミ収集。袋を、積んで回る。", duration: 5 },
        { type: "objective", text: "ゴミ袋の山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gomi", label: "ゴミ袋の山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gomi" }, volume: 0.6 },
        { type: "subtitle", text: "袋が、一つ、増える。指で、押すと、柔らかい。温かい。", duration: 5 },
        { type: "objective", text: "収集車を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shuushuu", label: "収集車を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "shuushuu" }, volume: 0.6 },
        { type: "subtitle", text: "収集車の荷台が、ひとりでに、動く。圧縮の音に、悲鳴が、重なる。", duration: 5 },
        { type: "objective", text: "ネットを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "net2", label: "ネットを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "net2" }, volume: 0.6 },
        { type: "subtitle", text: "ネットの下から、手が、出ている。引っ張ると、袋の口が、開く。", duration: 5 },
        { type: "objective", text: "電柱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "denchu4", label: "電柱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "denchu4" }, volume: 0.6 },
        { type: "subtitle", text: "電柱の灯りが、消える。作業員の影だけが、袋を、積んでいる。", duration: 5 },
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
        { type: "subtitle", text: "袋の山が、もぞ、と、動いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyouin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "電柱の陰に、作業員の人影。袋を、ひとつずつ、数えて、あなたに、渡してくる。数が、毎回、違う。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyouin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyouin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagyouin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "収集車の圧縮機が、轟音を立てる。袋が、一斉に、破裂し、人影が、あなたを、押し込もうとする。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagyouin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagyouin2", visible: false },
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
        { type: "lights", group: "gs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "集積所の路地が、袋の山で、塞がる。積み残しの袋が、全て、あなたを、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagyouin2", visible: true },
        { type: "move", target: "sagyouin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagyouin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyouin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyouin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ゴミ収集車の夜班",
          text: "「積み忘れ、ありませんか」\n翌朝、収集車の記録に、一袋、重量「六十キロ」。収集場所は、あなたの家の前だった。",
        },
      ],
    })),
  ],
};
