import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「学童クラブの工作室」の演出データ。
 * interact 連鎖、zone 発火、人影 kodomo / kodomo2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakudo-hoiku-shvq",
  title: "学童クラブの工作室",
  intro: [
    "閉所後の工作室。",
    "遠くで、時計の音。",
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
        { type: "subtitle", text: "閉所後の学童クラブ。工作の作品を、片づける。", duration: 5 },
        { type: "objective", text: "作品棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sakuhin", label: "作品棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sakuhin" }, volume: 0.6 },
        { type: "subtitle", text: "絵の壁。黒い影の人物の中に、一枚だけ、顔のある絵。あなたに、そっくり。", duration: 5 },
        { type: "objective", text: "絵の壁を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kabe-e", label: "絵の壁を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kabe-e" }, volume: 0.6 },
        { type: "subtitle", text: "作品棚の工作。全て、同じ題。「せんせい」。紙粘土の顔は、あなたの顔。", duration: 5 },
        { type: "objective", text: "粘土を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nendo", label: "粘土を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nendo" }, volume: 0.6 },
        { type: "subtitle", text: "粘土が、こね上げられ、手の形を、している。まだ、温かい。", duration: 5 },
        { type: "objective", text: "小さな椅子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "isu2", label: "小さな椅子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "isu2" }, volume: 0.6 },
        { type: "subtitle", text: "小さな椅子が、ひとりでに、一脚、引かれる。「いっしょに　あそぼ」。", duration: 5 },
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
        { type: "subtitle", text: "粘土の、ぺた、という音。誰かが、こねている。小さな手の、リズムで。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kodomo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅に、小さな子どもの影。クレヨンを握り、壁に、あなたの絵を、描いている。顔が、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kodomo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kodomo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kodomo2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての絵の中の影が、紙から這い出す。無数の小さな手が、あなたの足に、しがみつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kodomo2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kodomo2", visible: false },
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
        { type: "subtitle", text: "壁の絵が、一枚ずつ、剥がれ落ちる。出口の扉に、クレヨンで、大きな×印が、描かれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kodomo2", visible: true },
        { type: "move", target: "kodomo2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kodomo2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "学童クラブの工作室",
          text: "「せんせい、みーつけた」\n翌朝、絵の壁に、新しい一枚が、増えていた。顔のない、先生の絵だった。",
        },
      ],
    })),
  ],
};
