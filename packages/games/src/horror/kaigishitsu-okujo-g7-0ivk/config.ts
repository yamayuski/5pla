import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「雑居ビルの屋上塔屋」の演出データ。
 * interact 連鎖、zone 発火、人影 gr-hito / gr-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaigishitsu-okujo-g7-0ivk",
  title: "雑居ビルの屋上塔屋",
  intro: [
    "高層の夜風。",
    "風切り音、遠い車の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.0] },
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
        { type: "subtitle", text: "給水塔の月次点検で、屋上の塔屋へ上がる。", duration: 5 },
        { type: "objective", text: "給水タンクを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tank", label: "給水タンクを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tank" }, volume: 0.6 },
        { type: "subtitle", text: "配管バルブが、全開。閉めた覚えは、ないのに。", duration: 5 },
        { type: "objective", text: "配管バルブを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "valve", label: "配管バルブを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "valve" }, volume: 0.6 },
        { type: "subtitle", text: "鍵箱の鍵が、一本、足りない。その鍵の名札は、「塔屋」。", duration: 5 },
        { type: "objective", text: "鍵箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagi", label: "鍵箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kagi" }, volume: 0.6 },
        { type: "subtitle", text: "フェンスの窓。下の路地に、あなたの車と、人だかり。", duration: 5 },
        { type: "objective", text: "フェンスの窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado", label: "フェンスの窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "mado" }, volume: 0.6 },
        { type: "subtitle", text: "給水タンクを叩くと、内側から、叩き返される。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "タンクの水音に、誰かの、小さな咳が混じる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gr-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、フェンスの向こう側。縁に立つ人影が、こちらに、背を向けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gr-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gr-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gr-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓ガラスが割れ、縁に立っていた人影が、重力に逆らって、部屋の中へ、落ちてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gr-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gr-hito2", visible: false },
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
        { type: "lights", group: "gr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "階段室の扉が、風で閉まり、鍵の音が、外側で、回る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gr-hito2", visible: true },
        { type: "move", target: "gr-hito2", to: [0.0, 0.0, 3.6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gr-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gr-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gr-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "雑居ビルの屋上塔屋",
          text: "「点検、完了です」\n翌朝、ビルの管理人が屋上で、あなたの点検表だけを見つける。給水タンクの蓋が、開いている。",
        },
      ],
    })),
  ],
};
