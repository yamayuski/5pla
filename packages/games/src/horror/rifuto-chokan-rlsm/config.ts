import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「マンションの管理人室のカメラ」の演出データ。
 * モニター bouhan → nyukyo → erevator → kagidana の interact 連鎖、zone 発火のインターホン、人影 juumin3 / juumin4、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rifuto-chokan-rlsm",
  title: "マンションの管理人室のカメラ",
  intro: [
    "夜のマンションの管理人室。",
    "遠くで、エレベーターの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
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
        { type: "subtitle", text: "夜のマンションの管理人室。防犯カメラの映像を、確認する。", duration: 5 },
        { type: "objective", text: "防犯モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bouhan", label: "防犯モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "bouhan" }, volume: 0.6 },
        { type: "subtitle", text: "エレベーターの映像。十三階で、一人、降りる人影。このマンションは、十二階建て。", duration: 5 },
        { type: "objective", text: "入居者名簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nyukyo", label: "入居者名簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nyukyo" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の十三階。「一三〇一　空室」。住人の名前が、鉛筆で、うっすら、あなた。", duration: 5 },
        { type: "objective", text: "エレベーター表示を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "erevator", label: "エレベーター表示を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "erevator" }, volume: 0.6 },
        { type: "subtitle", text: "エレベーターの表示が「13」で、点滅する。ドアの開く音が、廊下で、響く。", duration: 5 },
        { type: "objective", text: "鍵棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kagidana", label: "鍵棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagidana" }, volume: 0.6 },
        { type: "subtitle", text: "鍵棚の一三〇一号室の鍵が、勝手に、揺れる。ドアの、のぞき穴の、映像が、点く。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "マンションの全てのインターホンが、一斉に、鳴る。応答ボタンが、全部、点灯する。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "juumin3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "受付の窓の外に、見覚えのない、住人。鍵を、見せるように、掲げている。管理人室に、入りたそう。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "juumin3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "juumin3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "juumin4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鍵棚の鍵が、全て、床に落ちる。暗がりから、誰にも一致しない、人影が、這い出る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "juumin4", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "juumin4", visible: false },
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
        { type: "lights", group: "rc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下から、鍵を回す音。管理人室の鍵穴だ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "juumin4", visible: true },
        { type: "move", target: "juumin4", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "juumin4", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "juumin4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "juumin4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "マンションの管理人室のカメラ",
          text: "「ただいま」\n翌朝、マンションの名簿の十三階の欄が、埋まっていた。一三〇一、入居者、あなた。入居日は、昨夜だった。",
        },
      ],
    })),
  ],
};
