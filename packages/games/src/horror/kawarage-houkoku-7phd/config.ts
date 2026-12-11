import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「河川敷の水位観測所」の演出データ。
 * interact 連鎖、zone 発火、人影 nagareru / nagareru2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kawarage-houkoku-7phd",
  title: "河川敷の水位観測所",
  intro: [
    "台風の夜の水位観測所。",
    "外は、雨と、風の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "台風の夜。水位観測所で、水位を記録する。", duration: 5 },
        { type: "objective", text: "水位記録計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kiroku", label: "水位記録計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kiroku" }, volume: 0.6 },
        { type: "subtitle", text: "水位記録計の針が、警戒水位を、振り切る。それなのに、窓の外の川は、静か。", duration: 5 },
        { type: "objective", text: "観測窓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mado6", label: "観測窓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mado6" }, volume: 0.6 },
        { type: "subtitle", text: "観測窓の外に、流れていく人影が、また一人。手を、振っている。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musen11", label: "無線を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen11" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、水の中の声。「こっちは、あたたかい」。", duration: 5 },
        { type: "objective", text: "長靴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nagagutsu", label: "長靴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "nagagutsu" }, volume: 0.6 },
        { type: "subtitle", text: "長靴の中が、水で、満たされている。足を入れる前から。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "雨音が、一瞬、消える。川の音だけが、膨らんでいく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nagareru", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外を、人が、流れていく。仰向けのまま、目を開けて、こちらの窓を、じっと、見ながら。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nagareru", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nagareru", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nagareru2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "観測窓が割れる。濁流と共に、白い顔が、数え切れず、窓枠から、流れ込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nagareru2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nagareru2", visible: false },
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
        { type: "lights", group: "kw", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "床下から、水が、這い上がる。ひたひたと、足首まで。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kw", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nagareru2", visible: true },
        { type: "move", target: "nagareru2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nagareru2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nagareru2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nagareru2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "河川敷の水位観測所",
          text: "「水位、上昇中」\n翌朝、観測所の記録紙は、一晩中、一人の人間の、名前だけを、書き続けていた。あなたの、名前だった。",
        },
      ],
    })),
  ],
};
