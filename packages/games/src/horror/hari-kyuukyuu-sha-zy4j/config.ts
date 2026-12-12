import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「救急車の後部座席」の演出データ。
 * interact 連鎖、zone 発火、人影 kyuukyuu-h / kyuukyuu-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hari-kyuukyuu-sha-zy4j",
  title: "救急車の後部座席",
  intro: [
    "夜の消防署の車庫。",
    "遠くで、サイレンの試験音。",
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
        { type: "subtitle", text: "夜の消防署。救急車の装備を、点検する。", duration: 5 },
        { type: "objective", text: "救急車を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kyuukyuu", label: "救急車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kyuukyuu" }, volume: 0.6 },
        { type: "subtitle", text: "車内のストレッチャーが、凹んでいる。誰かの背中の形に。まだ、温かい。", duration: 5 },
        { type: "objective", text: "心電図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shinden", label: "心電図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shinden" }, volume: 0.6 },
        { type: "subtitle", text: "心電図が、波打つ。止まったはずの、車内モニターが、一定の、心拍を、刻む。", duration: 5 },
        { type: "objective", text: "酸素ボンベを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sanso", label: "酸素ボンベを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "sanso" }, volume: 0.6 },
        { type: "subtitle", text: "酸素ボンベの針が、減っている。誰かが、車内で、呼吸している。", duration: 5 },
        { type: "objective", text: "出動表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shutsudou", label: "出動表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shutsudou" }, volume: 0.6 },
        { type: "subtitle", text: "出動表に、今夜の出動。「搬送者　あなた」。時刻は、これから。", duration: 5 },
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
        { type: "subtitle", text: "救急車の中で、がたん、と、ストレッチャーが、動く音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyuukyuu-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "救急車の後部ドアの前に、救急服の人影。ストレッチャーを、押している。患者の顔の布が、ずれている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyuukyuu-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyuukyuu-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyuukyuu-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "サイレンが、一斉に、鳴り響く。後部ドアが、跳ね開き、ストレッチャーから、起き上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyuukyuu-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyuukyuu-h2", visible: false },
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
        { type: "lights", group: "kq", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "サイレンが、車庫に、轟く。シャッターが、降り、救急車の後部ドアが、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kq", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyuukyuu-h2", visible: true },
        { type: "move", target: "kyuukyuu-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyuukyuu-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyuukyuu-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyuukyuu-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "救急車の後部座席",
          text: "「搬送します」\n翌朝、救急車のストレッチャーに、あなたの靴が、揃えて、置かれていた。心電図は、まだ、波打っていた。",
        },
      ],
    })),
  ],
};
