import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「月見の団子とすすき」の演出データ。
 * interact 連鎖、zone 発火、人影 sz-hito / sz-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "suzu-tsukimiyama-k2-88kq",
  title: "月見の団子とすすき",
  intro: [
    "十五夜の縁側。",
    "虫の声が、ぴたりと、止む。",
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
        { type: "subtitle", text: "十五夜。縁側に、月見団子を、供える。", duration: 5 },
        { type: "objective", text: "団子の盆を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dango", label: "団子の盆を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dango" }, volume: 0.6 },
        { type: "subtitle", text: "すすきが、風もないのに、揺れる。穂の間から、小さな目が、のぞく。", duration: 5 },
        { type: "objective", text: "すすきを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "susuki", label: "すすきを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "susuki" }, volume: 0.6 },
        { type: "subtitle", text: "縁側の座布団に、へこみ。誰かが、隣に、座っている。", duration: 5 },
        { type: "objective", text: "座布団を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zabuton", label: "座布団を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "盆の団子が、また、ひとつ、消える。かじり跡が、人の、歯形。", duration: 5 },
        { type: "objective", text: "石灯籠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tourou", label: "石灯籠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tourou" }, volume: 0.6 },
        { type: "subtitle", text: "石灯籠の火が、揺れる。庭の暗闇で、餅つきの、音。", duration: 5 },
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
        { type: "subtitle", text: "団子が、十五個。もう一度、数えると、十四個。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sz-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "庭の石灯籠の影、白装束の人影。団子を、ひとつ、つまんでは、口に運んでいる。顔が、うさぎ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sz-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sz-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sz-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "月が、雲から出る。白装束の人影の、顔が、月と、同じ形の、大きな、円に。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sz-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sz-hito2", visible: false },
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
        { type: "lights", group: "sz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関への廊下が、薄暗くなる。縁側の板が、軋み、影が、あなたの、背中に、のびる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sz-hito2", visible: true },
        { type: "move", target: "sz-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sz-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sz-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sz-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "月見の団子とすすき",
          text: "「お供えは、これで、ぜんぶ。最後の団子は、あなた」\n翌朝、縁側の盆の上。団子は、ひとつもなく、かわりに、あなたの、丸い、眼鏡が、ひとつ。",
        },
      ],
    })),
  ],
};
