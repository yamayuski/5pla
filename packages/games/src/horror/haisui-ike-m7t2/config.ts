import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「配水池の水位計」の演出データ。
 * 水位計 gauge / バルブ valve-a・b の interact 連鎖、人影 wader / watcher、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "haisui-ike-m7t2",
  title: "配水池の水位計",
  intro: [
    "市の配水池の地下点検通路。",
    "水の滴る音だけが、天井に響く。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 10] },
  fog: { color: [0.04, 0.06, 0.07], density: 0.015 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.4 },
        { type: "subtitle", text: "市の配水池の夜間点検。地下の点検通路を、水位計とバルブの順に確かめる。", duration: 5 },
        { type: "objective", text: "水位計を確かめる" },
      ],
    },
    {
      id: "g1",
      when: { type: "interact", target: "gauge", label: "水位計を読む", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "gauge" }, volume: 0.5 },
        { type: "subtitle", text: "針は「満水」。目を離して見直すと、「空」。……戻って、「満水」。", duration: 5 },
        { type: "objective", text: "バルブを確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "v1",
      when: { type: "interact", target: "valve-a", label: "バルブを確かめる", maxDistance: 3 },
      requires: ["g1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "valve-a" }, volume: 0.6 },
        { type: "subtitle", text: "閉まっているはずのバルブが、勝手に、半回転ぶん回った。水の流れる音。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "wader", visible: true },
        { type: "sound", sound: "drip", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "池の水面に、人影。膝まで水に浸かって、通路のほうへ、歩いてくる。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "wader", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "wader", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "v2",
      when: { type: "interact", target: "valve-b", label: "奥のバルブを確かめる", maxDistance: 3 },
      requires: ["v1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "valve-b" }, volume: 0.6 },
        { type: "subtitle", text: "手を掛けた途端、冷たい手に、上から重ねて握られた。……誰もいない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "wa1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "watcher", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "通路の奥に、点検員の作業着。背中を向けて、水位計を見ている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "wa1-gone",
      when: { type: "lookAway", target: "watcher", minAngleDeg: 70 },
      requires: ["wa1"],
      actions: [
        { type: "visible", target: "watcher", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "works", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "水位計の警報が、鳴り出した。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "works", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "watcher", visible: true },
        { type: "move", target: "watcher", to: [-1.5, 0, 6], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "watcher", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "watcher" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "watcher" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "配水池の水位計",
          text: "「点検、お疲れさまでした。水位は、満水です」\n翌朝の点検簿の署名欄には、あなたの名前の横に、濡れた指の跡が残っていた。",
        },
      ],
    })),
  ],
};
