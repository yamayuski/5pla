import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「水位観測所の水尺」の演出データ。
 * interact 連鎖、zone 発火、人影 zubunure / zubunure2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "suii-kansoku-57qo",
  title: "水位観測所の水尺",
  intro: [
    "豪雨の観測所。",
    "遠くで、川の轟き。",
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
        { type: "subtitle", text: "豪雨の夜。水位観測所で、数値を記録する。", duration: 5 },
        { type: "objective", text: "水位計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suii", label: "水位計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "suii" }, volume: 0.6 },
        { type: "subtitle", text: "水位計の数字が、ひとりでに、上がる。窓の外に、水位は、変わらない。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "musen", label: "無線機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen" }, volume: 0.6 },
        { type: "subtitle", text: "無線機から、雑音まじりの声。「水位、あなたの首まで、あと少し」。", duration: 5 },
        { type: "objective", text: "水位記録を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kiroku", label: "水位記録を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kiroku" }, volume: 0.6 },
        { type: "subtitle", text: "記録簿に、濡れた指の跡。今夜の最後の記録は、「死者一名」。", duration: 5 },
        { type: "objective", text: "雨具を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "amagu", label: "雨具を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "amagu" }, volume: 0.6 },
        { type: "subtitle", text: "雨具が、濡れていく。誰も触れていないのに、袖から、水が、滴る。", duration: 5 },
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
        { type: "subtitle", text: "雨音の隙間に、窓を、こつん、と叩く音。水滴ではない、硬い音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "zubunure", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外に、ずぶ濡れの人影。観測所の水尺に、手をかけて、水位を、読んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "zubunure", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "zubunure", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "zubunure2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓が割れ、濁流が流れ込む。水の中から、無数の手が、あなたの足を、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "zubunure2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "zubunure2", visible: false },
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
        { type: "lights", group: "sk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "観測所の扉の下から、水が、じわじわと、染み込む。外の水音が、扉の前で、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "zubunure2", visible: true },
        { type: "move", target: "zubunure2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "zubunure2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zubunure2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zubunure2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "水位観測所の水尺",
          text: "「水位、到達」\n翌朝、観測所は、無事だった。記録簿の最後に、あなたの字で、「溺」とだけ、書かれていた。",
        },
      ],
    })),
  ],
};
