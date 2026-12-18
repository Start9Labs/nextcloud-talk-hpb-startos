import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.2.1:0',
  releaseNotes: {
    en_US:
      'Updated the signaling server to 2.2.1. Messages and call controls only reach participants in the same conversation, and stalled connections no longer hold up calls for everyone else. Full notes: https://github.com/strukturag/nextcloud-spreed-signaling/releases/tag/v2.2.1',
    es_ES:
      'Servidor de señalización actualizado a 2.2.1. Los mensajes y controles de llamada solo llegan a los participantes de la misma conversación, y las conexiones bloqueadas ya no retrasan las llamadas de los demás. Notas completas: https://github.com/strukturag/nextcloud-spreed-signaling/releases/tag/v2.2.1',
    de_DE:
      'Signaling-Server auf 2.2.1 aktualisiert. Nachrichten und Anrufsteuerungen erreichen nur noch Teilnehmende derselben Unterhaltung, und hängende Verbindungen bremsen Anrufe für alle anderen nicht mehr aus. Vollständige Hinweise: https://github.com/strukturag/nextcloud-spreed-signaling/releases/tag/v2.2.1',
    pl_PL:
      'Zaktualizowano serwer sygnalizacyjny do 2.2.1. Wiadomości i sterowanie połączeniem trafiają tylko do uczestników tej samej rozmowy, a zawieszone połączenia nie spowalniają już rozmów pozostałych osób. Pełne informacje: https://github.com/strukturag/nextcloud-spreed-signaling/releases/tag/v2.2.1',
    fr_FR:
      "Serveur de signalisation mis à jour vers 2.2.1. Les messages et les commandes d'appel n'atteignent que les participants de la même conversation, et les connexions bloquées ne ralentissent plus les appels des autres. Notes complètes : https://github.com/strukturag/nextcloud-spreed-signaling/releases/tag/v2.2.1",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
