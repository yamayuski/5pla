import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「混浴露天の脱衣籠」の演出データ。
 * interact 連鎖、zone 発火、人影 on-hito / on-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "onsen-roten-k9-4ze7",
  title: "混浴露天の脱衣籠",
  intro: [
    "夜の露天風呂。",
    "湯の音、虫の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "旅先の宿で、深夜の貸切風呂に入る。", duration: 5 },
        { type: "objective", text: "脱衣籠を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kago", label: "脱衣籠を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kago" }, volume: 0.6 },
        { type: "subtitle", text: "湯船に、足跡のない、波紋が広がる。", duration: 5 },
        { type: "objective", text: "岩を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "iwa", label: "岩を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "iwa" }, volume: 0.6 },
        { type: "subtitle", text: "手ぬぐいが、岩の方に、流れていく。", duration: 5 },
        { type: "objective", text: "湯船を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yubune", label: "湯船を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "yubune" }, volume: 0.6 },
        { type: "subtitle", text: "湯気が、人の形に、集まる。", duration: 5 },
        { type: "objective", text: "手ぬぐいを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tenugui", label: "手ぬぐいを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tenugui" }, volume: 0.6 },
        { type: "subtitle", text: "岩の陰で、湯をすくう音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "脱衣籠が、もう一つ。中に、濡れた浴衣。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "on-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "湯気の奥の岩陰、長い髪を垂らして、湯に浸かる人影。顔を、少しだけ、こちらに向ける。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "on-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "on-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "on-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "湯面が盛り上がり、岩陰の人影が、湯の中から、あなたの足首を掴んで立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "on-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "on-hito2", visible: false },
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
        { type: "lights", group: "on", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "脱衣所の戸が、湯気で曇り、開かない。湯の温度が、下がっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "on", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "on-hito2", visible: true },
        { type: "move", target: "on-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "on-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "on-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "on-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "混浴露天の脱衣籠",
          text: "「いいお湯、でしたね」\n翌朝、宿の女将は、貸切風呂の湯面に浮かぶ、あなたの浴衣と、もう一組の濡れた足跡を見つける。",
        },
      ],
    })),
  ],
};
