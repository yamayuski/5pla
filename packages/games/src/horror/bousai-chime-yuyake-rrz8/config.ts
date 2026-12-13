import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防災チャイムの余韻」の演出データ。
 * interact 連鎖、zone 発火、人影 chime-hito / chime-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bousai-chime-yuyake-rrz8",
  title: "防災チャイムの余韻",
  intro: [
    "夕暮れの町役場。",
    "遠くで、チャイム。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夕暮れの町役場。チャイムを、試す。", duration: 5 },
        { type: "objective", text: "操作卓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sousa", label: "操作卓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "sousa" }, volume: 0.6 },
        { type: "subtitle", text: "試験放送のログに、未登録の放送。「十七時三十一分　音声　不明　あなたの声」。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mic", label: "マイクを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "mic" }, volume: 0.6 },
        { type: "subtitle", text: "マイクが、ひとりでに、入る。誰もいない部屋の、気配が、町中に、流れる。", duration: 5 },
        { type: "objective", text: "時計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tokei", label: "時計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "壁の時計が、十七時のまま、止まっている。窓の外は、深夜。", duration: 5 },
        { type: "objective", text: "防災地図を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chizu", label: "防災地図を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "chizu" }, volume: 0.6 },
        { type: "subtitle", text: "地図の赤い点。放送エリアの、すべての地点が、この部屋に、向いている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "町のスピーカーから、ノイズ。流れたのは、あなたの、息遣い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "chime-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "操作室の窓の外、屋上に、人影。拡声器の柱の下で、マイクを、こちらへ、向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "chime-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "chime-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "chime-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓ガラスが、音で、割れる。屋上の影が、すぐ後ろで、あなたの声で、「たすけて」と、言う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "chime-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "chime-hito2", visible: false },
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
        { type: "lights", group: "bc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口の鍵が、外から、かかる。スピーカーから、あなたの足音が、一歩、遅れて、流れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "chime-hito2", visible: true },
        { type: "move", target: "chime-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "chime-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chime-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chime-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防災チャイムの余韻",
          text: "「みんな、きいて、います」\n翌朝、町中の住民が、同じ夢を、見た。あなたの名前を、呼ぶ声が、夕暮れから、鳴り止まない夢を。",
        },
      ],
    })),
  ],
};
