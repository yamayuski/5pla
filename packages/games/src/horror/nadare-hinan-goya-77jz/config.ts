import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「雪崩の避難小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 yuki-h / yuki-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nadare-hinan-goya-77jz",
  title: "雪崩の避難小屋",
  intro: [
    "吹雪の避難小屋。",
    "風の、唸る音。",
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
        { type: "subtitle", text: "吹雪の夜。避難小屋で、朝を待つ。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "stove2", label: "ストーブを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "stove2" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの火が、弱くなる。薪は、あるのに、炎だけが、小屋の外へ、引かれていく。", duration: 5 },
        { type: "objective", text: "寝台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "daiza", label: "寝台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "daiza" }, volume: 0.6 },
        { type: "subtitle", text: "寝台に、先客の凹み。毛布が、ほんのり、湿っている。凍えた誰かが、寝ていた跡。", duration: 5 },
        { type: "objective", text: "山小屋ノートを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "note3", label: "山小屋ノートを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "note3" }, volume: 0.6 },
        { type: "subtitle", text: "山小屋ノートの最後の頁。「戸を開けるな。あれは、人ではない」。筆跡が、乱れ、途切れている。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado5", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "mado5" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の雪に、足跡が、一つずつ、増えていく。小屋を、ぐるぐる、回っている。", duration: 5 },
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
        { type: "subtitle", text: "どん、どん、と、戸を叩く音。外は、吹雪。人がいるはずが、ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yuki-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の吹雪の中に、雪まみれの人影。窓ガラスに、手をつき、ノックを、続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yuki-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yuki-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yuki-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓が、雪の圧で、砕ける。吹き込む雪の中から、凍った顔の人影が、一斉に、あなたに、のしかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yuki-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yuki-h2", visible: false },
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
        { type: "lights", group: "nd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "屋根が、雪の重みで、ぎしぎし、鳴る。戸の前に、雪が、積もり、開かなくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yuki-h2", visible: true },
        { type: "move", target: "yuki-h2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yuki-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuki-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuki-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "雪崩の避難小屋",
          text: "「あけて、ください」\n翌朝、救助隊が、小屋を、見つけた。山小屋ノートの最後に、あなたの字で、「あけて、しまった」。",
        },
      ],
    })),
  ],
};
