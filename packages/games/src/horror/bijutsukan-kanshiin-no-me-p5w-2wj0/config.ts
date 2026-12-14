import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「美術館の監視員席」の演出データ。
 * interact 連鎖、zone 発火、人影 bj-hito / bj-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bijutsukan-kanshiin-no-me-p5w-2wj0",
  title: "美術館の監視員席",
  intro: [
    "閉館後の美術館。",
    "空調の低い音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "閉館後の美術館。監視の最終見回り。", duration: 5 },
        { type: "objective", text: "肖像画を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shouzou", label: "肖像画を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "shouzou" }, volume: 0.6 },
        { type: "subtitle", text: "肖像画の目線が、さっきと違う。今は、あなたの、まっすぐ前。", duration: 5 },
        { type: "objective", text: "額縁を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "gakubuchi", label: "額縁を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "gakubuchi" }, volume: 0.6 },
        { type: "subtitle", text: "額縁の中の風景が、少し、変わっている。手前に、人影が、増えた。", duration: 5 },
        { type: "objective", text: "監視員席を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kanshi", label: "監視員席を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kanshi" }, volume: 0.6 },
        { type: "subtitle", text: "順路の看板の矢印が、逆向き。出口の方へ行くと、絵が、並んでいる。", duration: 5 },
        { type: "objective", text: "順路の看板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "junro", label: "順路の看板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "junro" }, volume: 0.6 },
        { type: "subtitle", text: "監視員席に、あなたの名札。今夜から、展示される側。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "かたん。額縁が、少し、傾いた。さっきまで、まっすぐだったのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bj-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "展示室の奥、絵の前で、じっと動かない来館者。額縁の絵と、まったく同じ構図で、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bj-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bj-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bj-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "絵の中の人物が、額縁から、半身を乗り出す。絵の具の匂いと一緒に、目の前に、顔が現れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bj-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bj-hito2", visible: false },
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
        { type: "lights", group: "bj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口が、新しい展示パネルで、塞がれる。壁の絵が、すべて、あなたの顔を、見ている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bj-hito2", visible: true },
        { type: "move", target: "bj-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bj-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bj-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bj-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "美術館の監視員席",
          text: "「作品名：見ている人」\n翌朝、展示室に新作が一点。額縁の中に、制服姿の、監視員。目は、まばたきを、していなかった。",
        },
      ],
    })),
  ],
};
