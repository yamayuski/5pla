import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「取材カメラの暗視モード」の演出データ。
 * interact 連鎖、zone 発火、人影 tsuma / tsuma2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "camera-mokugeki-kisha-9tmb",
  title: "取材カメラの暗視モード",
  intro: [
    "廃病院の廊下。",
    "遠くで、水滴の音。",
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
        { type: "subtitle", text: "廃病院の取材。暗視カメラで、廊下を、撮る。", duration: 5 },
        { type: "objective", text: "三脚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tripod", label: "三脚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tripod" }, volume: 0.6 },
        { type: "subtitle", text: "ファインダーを覗く。廊下に、人が、並んで立っている。肉眼では、誰も、いない。", duration: 5 },
        { type: "objective", text: "ファインダーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "view", label: "ファインダーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "view" }, volume: 0.6 },
        { type: "subtitle", text: "担架が、画面の中でだけ、動いている。肉眼では、動かない。", duration: 5 },
        { type: "objective", text: "担架を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tanka", label: "担架を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tanka" }, volume: 0.6 },
        { type: "subtitle", text: "三脚の脚に、手形。肉眼では、見えない。画面では、白く、光る。", duration: 5 },
        { type: "objective", text: "非常口標識を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijou", label: "非常口標識を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hijou" }, volume: 0.6 },
        { type: "subtitle", text: "画面の端の、タイムスタンプ。三十分、先の、時刻を、示している。", duration: 5 },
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
        { type: "subtitle", text: "カメラの赤いランプが、点滅する。録画は、すでに、始まっていた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsuma", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "暗視画面の奥に、白い人影。肉眼で見ると、そこには、誰もいない。画面を見ると、一歩、近い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tsuma", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tsuma", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tsuma2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暗視画面が、白く飛ぶ。ノイズの中から、顔が、レンズに、貼りつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tsuma2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tsuma2", visible: false },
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
        { type: "lights", group: "cm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "画面の人影が、全員、レンズを、向く。出口の方向だけが、ノイズで、潰れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tsuma2", visible: true },
        { type: "move", target: "tsuma2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tsuma2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuma2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tsuma2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "取材カメラの暗視モード",
          text: "「映ってますよ」\n翌朝、廃病院から、取材カメラが回収された。最後の十分間の映像は、あなたの後ろ姿だけ。画面の右端に、笑う顔が、増え続けていた。",
        },
      ],
    })),
  ],
};
