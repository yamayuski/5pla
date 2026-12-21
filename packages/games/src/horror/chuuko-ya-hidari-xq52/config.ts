import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「路地裏の貸し部屋の階段」の演出データ。
 * interact 連鎖、zone 発火、人影 kyoshi / kyoshi2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chuuko-ya-hidari-xq52",
  title: "路地裏の貸し部屋の階段",
  intro: [
    "古い木造アパートの廊下。",
    "遠くで、電気メーターの回る音。",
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
        { type: "subtitle", text: "古い木造アパート。電気メーターを、読む。", duration: 5 },
        { type: "objective", text: "電気メーターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meter3", label: "電気メーターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "meter3" }, volume: 0.6 },
        { type: "subtitle", text: "メーターの針が、逆回転。通電していない部屋が、電気を、返している。", duration: 5 },
        { type: "objective", text: "郵便受けを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ukebako2", label: "郵便受けを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ukebako2" }, volume: 0.6 },
        { type: "subtitle", text: "郵便受けの手紙。全て、同じ宛名。あなたの名前。全て、昨日の消印。", duration: 5 },
        { type: "objective", text: "共用電話を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "denwa7", label: "共用電話を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "denwa7" }, volume: 0.6 },
        { type: "subtitle", text: "共用電話が、鳴る。取ると、あなたの、寝息。", duration: 5 },
        { type: "objective", text: "突き当たりの扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tobira", label: "突き当たりの扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "tobira" }, volume: 0.6 },
        { type: "subtitle", text: "突き当たりの扉の下から、冷たい風。誰かの、小さな、吐息。", duration: 5 },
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
        { type: "subtitle", text: "アパート中の電球が、ゆっくり、暗くなる。メーターの回転が、速まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyoshi", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥に、肌着の老人。突き当たりの扉に、耳を、押し当てたまま、「しーっ」と、あなたに、指を立てる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyoshi", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyoshi", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyoshi2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "突き当たりの扉が、内側から、蹴破られる。部屋の中の、無数の目が、一斉に、あなたを、見た。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyoshi2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyoshi2", visible: false },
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
        { type: "lights", group: "cy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の電球が、突き当たりから、一つずつ、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyoshi2", visible: true },
        { type: "move", target: "kyoshi2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyoshi2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyoshi2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyoshi2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "路地裏の貸し部屋の階段",
          text: "「おかえりなさい」\n翌朝、大家はそのアパートの突き当たりの部屋に、新しい入居者の名前を、記入した。名前は、あなただった。",
        },
      ],
    })),
  ],
};
