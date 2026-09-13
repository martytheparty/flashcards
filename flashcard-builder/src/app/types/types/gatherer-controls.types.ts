export const GATHERER_COMMANDS = {
  APPEND: 'append',
  OVERWRITE: 'overwrite',
} as const;

export type GathererCommandType =
  typeof GATHERER_COMMANDS[keyof typeof GATHERER_COMMANDS];

