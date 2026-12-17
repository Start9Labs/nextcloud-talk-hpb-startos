import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.2.0:5',
  releaseNotes: {
    en_US:
      'Talk messages posted by other services on this server reach open conversations straight away.',
    es_ES:
      'Los mensajes de Talk publicados por otros servicios de este servidor llegan al instante a las conversaciones abiertas.',
    de_DE:
      'Talk-Nachrichten, die andere Dienste auf diesem Server senden, erscheinen sofort in offenen Unterhaltungen.',
    pl_PL:
      'Wiadomości Talk wysyłane przez inne usługi na tym serwerze od razu trafiają do otwartych rozmów.',
    fr_FR:
      "Les messages Talk publiés par d'autres services de ce serveur arrivent immédiatement dans les conversations ouvertes.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
