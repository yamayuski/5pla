import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古墳の石室見学」の演出データ。
 * 説明看板 guide / 壁画 mural-a, mural-b / 石棺 coffin の interact 連鎖、zone 発火の足音、人影 guide-man / ancient、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kofun-sekishitsu-2gs9",
  title: "古墳の石室見学",
  intro: [
    "夜間特別公開の古墳。",
    "石室へ続く、湿った、狭い通路。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 8] },
  fog: { color: [0.05, 0.045, 0.04], density: 0.02 },
  ambient: { intensity: 0.14, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜間特別公開の古墳。石室へ続く狭い通路を、一人で進む。", duration: 5 },
        { type: "objective", text: "説明看板を読む" },
      ],
    },
    {
      id: "g1",
      when: { type: "interact", target: "guide", label: "説明看板を読む", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "guide" }, volume: 0.4 },
        { type: "subtitle", text: "同時入室は、三名まで。入口の、人数カウンターは、四を、示している。", duration: 5 },
        { type: "objective", text: "壁画を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "mural-a", label: "壁画を見る", maxDistance: 3 },
      requires: ["g1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mural-a" }, volume: 0.5 },
        { type: "subtitle", text: "壁画の人物は、三体のはず。四体、いる。四体目の顔は、こちらを、向いている。", duration: 5 },
        { type: "objective", text: "奥へ進む" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 9], radius: 2.5 },
      requires: ["m1"],
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.5 },
        { type: "subtitle", text: "石室の空気が、冷たい。足音が、もう一人ぶん、増えて、聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
        { type: "fog", density: 0.05, duration: 5 },
      ],
    },
    {
      id: "m2",
      when: { type: "interact", target: "mural-b", label: "向かいの壁画を見る", maxDistance: 3 },
      requires: ["m1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "mural-b" }, volume: 0.6 },
        { type: "subtitle", text: "こちらの壁画も、人物が、増えている。服装が、あなたの、いまの服と、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "gm1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "guide-man", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "入口側に、ガイドの制服の影。口の形が、「三名まで」と、繰り返している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "gm1-gone",
      when: { type: "lookAway", target: "guide-man", minAngleDeg: 70 },
      requires: ["gm1"],
      actions: [
        { type: "visible", target: "guide-man", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "coffin", label: "石棺を見る", maxDistance: 3 },
      requires: ["m2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "coffin" }, volume: 0.8 },
        { type: "subtitle", text: "蓋が、ずれている。内側に、爪の跡。外から、ではなく、内側から。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ancient", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "石棺の奥に、背の高い、人影。壁画と、同じ、横顔。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ancient", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ancient", visible: false },
        { type: "sound", sound: "breath", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "sekishitsu", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "入口に、石の扉が、降りた。人数カウンターは、五。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sekishitsu", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ancient", visible: true },
        { type: "move", target: "ancient", to: [0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ancient", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ancient" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ancient" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古墳の石室見学",
          text: "「満員です」\n翌朝、石室の壁画には、新しい人物が一体、増えていた。見学者の入室記録は、いつも、一名、足りなかった。",
        },
      ],
    })),
  ],
};
