import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「カラオケ店の延長電話」の演出データ。
 * interact 連鎖、zone 発火、人影 karaoke-hito / karaoke-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "karaoke-box-enchou-room-e0e8",
  title: "カラオケ店の延長電話",
  intro: [
    "深夜のカラオケ店。",
    "遠くの、歌声。",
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
        { type: "subtitle", text: "深夜のカラオケ店。店番に、つく。", duration: 5 },
        { type: "objective", text: "内線電話を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "naisen", label: "内線電話を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "naisen" }, volume: 0.6 },
        { type: "subtitle", text: "内線を取る。受話器の向こうは、あなたの声で、「延長、お願いします」。", duration: 5 },
        { type: "objective", text: "採点モニターを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "monitor", label: "採点モニターを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "monitor" }, volume: 0.6 },
        { type: "subtitle", text: "採点モニターが、百点を、出している。曲名は、あなたの、鼻歌。録音した覚えは、ない。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mic", label: "マイクを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "mic" }, volume: 0.6 },
        { type: "subtitle", text: "マイクが、まだ、温かい。声の残響が、廊下に、ずっと、漂う。", duration: 5 },
        { type: "objective", text: "伝票を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "denpyo", label: "伝票を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "denpyo" }, volume: 0.6 },
        { type: "subtitle", text: "伝票の部屋番号、全部、最奥の部屋。人数の欄に、あなたの、名前。", duration: 5 },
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
        { type: "subtitle", text: "最奥の部屋から、内線が、鳴った。その部屋は、ずっと、空室のはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "karaoke-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥の部屋、ドアの小窓に、人影。マイクを、握ったまま、歌っている。音は、聞こえない。口だけが、動く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "karaoke-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "karaoke-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "karaoke-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全部の部屋の、モニターが、一斉に点灯。ドアの小窓が、すべて、人影で、埋まる。奥の部屋の扉が、開く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "karaoke-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "karaoke-hito2", visible: false },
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
        { type: "lights", group: "kr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "店の電気が、一斉に、落ちる。入口のドアが、ロック。廊下のすべてのドアの小窓に、顔が、並ぶ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "karaoke-hito2", visible: true },
        { type: "move", target: "karaoke-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "karaoke-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "karaoke-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "karaoke-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "カラオケ店の延長電話",
          text: "「えんちょう、ですね」\n翌朝、最奥の部屋のマイクは、まだ、温かった。モニターの履歴の最後は、あなたの、悲鳴の採点。九十九点。",
        },
      ],
    })),
  ],
};
