declare module "virtual:horror-list" {
  /** ビルド時に確定したホラー一覧（slug 昇順）。packages/games/horror-list-plugin.ts が生成する */
  export const horrorEntries: readonly { slug: string; title: string }[];
}
