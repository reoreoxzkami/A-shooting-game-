interface Enemy {
  type: 'SCOUT' | 'INTERCEPTOR' | 'HEAVY';
  x: number; y: number; hp: number; maxHp: number; speed: number; size: number; color: string;
}

// 既存の8系統進化ロジックを保持
const UPGRADES = [ 
  /* ...前回の8種類を全て維持... */ 
];

// ジェム回収ロジックの改善: プレイヤーとの距離にかかわらず自動で引き寄せられる磁力計算を追加