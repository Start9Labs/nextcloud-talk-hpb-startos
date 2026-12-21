import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.2.1:1',
  releaseNotes: {
    en_US:
      'Talk notifications that Nextcloud sends from background jobs or the command line now reach the call backend.',
    es_ES:
      'Las notificaciones de Talk que Nextcloud envía desde tareas en segundo plano o la línea de comandos ahora llegan al backend de llamadas.',
    de_DE:
      'Talk-Benachrichtigungen, die Nextcloud aus Hintergrundaufgaben oder über die Befehlszeile sendet, erreichen jetzt das Anruf-Backend.',
    pl_PL:
      'Powiadomienia Talk wysyłane przez Nextcloud z zadań w tle lub wiersza poleceń docierają teraz do backendu połączeń.',
    fr_FR:
      'Les notifications Talk que Nextcloud envoie depuis les tâches en arrière-plan ou la ligne de commande parviennent désormais au backend d’appels.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
