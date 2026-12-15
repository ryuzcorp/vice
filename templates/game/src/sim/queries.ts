import { Game, Player, Position, Target } from "./schema"

export const PlayerQuery = Game.Query({
  selection: { position: Game.Query.write(Position) },
  with: [Player]
})

export const TargetQuery = Game.Query({
  selection: { position: Game.Query.write(Position) },
  with: [Target]
})

export const PlayerViewQuery = Game.Query({
  selection: { position: Game.Query.read(Position) },
  with: [Player]
})

export const TargetViewQuery = Game.Query({
  selection: { position: Game.Query.read(Position) },
  with: [Target]
})
