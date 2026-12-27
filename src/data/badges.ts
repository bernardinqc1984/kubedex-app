export interface BadgeMeta {
  id: string
  name: string
  emoji: string
  description: string
  rarity: 'Commun' | 'Rare' | 'Épique' | 'Légendaire'
  color: string
}

export const badges: BadgeMeta[] = [
  { id: 'first_container', name: 'Premier Conteneur', emoji: '🐳', description: 'Termine la leçon 1.1 : ton premier conteneur tourne.', rarity: 'Commun', color: '#c8502c' },
  { id: 'image_hunter', name: "Chasseur d’Images", emoji: '📦', description: 'Termine la leçon 1.2 : tu sais distinguer image et conteneur.', rarity: 'Commun', color: '#c8502c' },
  { id: 'dockerfile_master', name: 'Architecte Dockerfile', emoji: '📄', description: 'Termine la leçon 1.3 : ton premier Dockerfile est valide.', rarity: 'Rare', color: '#1f5e56' },
  { id: 'compose_wizard', name: 'Sorcier Compose', emoji: '🧙', description: 'Termine la leçon 1.6 : web nginx + db postgres, orchestrés.', rarity: 'Rare', color: '#1f5e56' },
  { id: 'world1_complete', name: 'Forgeron de Conteneurs', emoji: '🏆', description: 'Finit le Monde 1, boss inclus.', rarity: 'Épique', color: '#8e3a20' },
  { id: 'speed_runner', name: 'Speed Runner', emoji: '⚡', description: 'Termine une leçon en moins de 2 minutes.', rarity: 'Rare', color: '#a8802a' },
  { id: 'streak_7', name: 'Flamme de 7 jours', emoji: '🔥', description: '7 jours d’affilée sur KubeDex.', rarity: 'Rare', color: '#a8802a' },
  { id: 'streak_30', name: 'Flamme Infernale', emoji: '🌋', description: '30 jours d’affilée. Sérieusement, bravo.', rarity: 'Légendaire', color: '#8e3a20' },
]

export const badgeById = Object.fromEntries(badges.map((b) => [b.id, b]))
