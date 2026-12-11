import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.2.0:4',
  releaseNotes: {
    en_US:
      'Nextcloud Talk HPB stops without waiting for a running health check to finish.',
    es_ES:
      'Nextcloud Talk HPB se detiene sin esperar a que termine una comprobación de estado en curso.',
    de_DE:
      'Nextcloud Talk HPB wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.',
    pl_PL:
      'Nextcloud Talk HPB zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.',
    fr_FR:
      'Nextcloud Talk HPB s’arrête sans attendre la fin d’une vérification d’état en cours.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
