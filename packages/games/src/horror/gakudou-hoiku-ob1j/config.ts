import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「学童保育の迎え待ち」の演出データ。
 * 工作 kosaku → tokei2 → renraku → omocha の interact 連鎖、zone 発火の夕焼け、人影 kodomo3 / ohaha、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakudou-hoiku-ob1j",
  title: "学童保育の迎え待ち",
  intro: [
    "夕暮れの学童保育。",
    "遠くの、下校のチャイム。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.08, 0.06, 0.045], density: 0.01 },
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
        { type: "subtitle", text: "夕暮れの学童保育。最後の一人の迎えを、待つ。", duration: 5 },
        { type: "objective", text: "工作の棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kosaku", label: "工作の棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kosaku" }, volume: 0.6 },
        { type: "subtitle", text: "棚の工作が、あなたの似顔絵。目が、黒く塗りつぶされている。クレヨンが、まだ、湿っている。", duration: 5 },
        { type: "objective", text: "時計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tokei2", label: "時計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "tokei2" }, volume: 0.6 },
        { type: "subtitle", text: "時計の針が、逆に回る。夕方の五時を、何度も、繰り返している。", duration: 5 },
        { type: "objective", text: "連絡帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "renraku", label: "連絡帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "renraku" }, volume: 0.6 },
        { type: "subtitle", text: "連絡帳の「お迎え」欄。「ひとり」。保護者名が、あなたの名前。", duration: 5 },
        { type: "objective", text: "おもちゃ箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "omocha", label: "おもちゃ箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "omocha" }, volume: 0.6 },
        { type: "subtitle", text: "おもちゃ箱の中から、小さな手が、お手玉を、投げる。数えると、あなたの年の数。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "夕焼けの光が、一気に、赤く、濃くなる。窓の外の子供たちの声が、止まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kodomo3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "教室の隅に、小さな子供。膝を抱えて座り、あなたの方を、じっと、見ている。ずっと、迎えを、待っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kodomo3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kodomo3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ohaha", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "教室の戸口から、迎えに来た、母親の影。笑ったまま、歩き方だけ、ぎこちなく、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ohaha", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ohaha", visible: false },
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
        { type: "lights", group: "gh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下から、迎えの足音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ohaha", visible: true },
        { type: "move", target: "ohaha", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ohaha", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ohaha" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ohaha" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "学童保育の迎え待ち",
          text: "「お迎えです」\n翌朝、学童保育の連絡帳の「お迎え」欄に、あなたの名前が書かれていた。担任は、それを、不思議がらなかった。",
        },
      ],
    })),
  ],
};
