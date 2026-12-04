import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.2.0:3',
  releaseNotes: {
    en_US:
      'Security: updates the bundled Janus media server to 1.4.5, which fixes several security issues, including stricter validation of incoming media packets and a stack-size fix that hardens Janus against crashes. Full notes: https://github.com/meetecho/janus-gateway/blob/v1.4.5/CHANGELOG.md',
    es_ES:
      'Seguridad: actualiza el servidor multimedia Janus incluido a 1.4.5, que corrige varios problemas de seguridad, entre ellos una validación más estricta de los paquetes multimedia entrantes y un ajuste del tamaño de pila que protege a Janus frente a fallos. Notas completas: https://github.com/meetecho/janus-gateway/blob/v1.4.5/CHANGELOG.md',
    de_DE:
      'Sicherheit: Aktualisiert den mitgelieferten Janus-Medienserver auf 1.4.5, der mehrere Sicherheitsprobleme behebt, darunter eine strengere Prüfung eingehender Medienpakete und eine Korrektur der Stackgröße, die Janus gegen Abstürze absichert. Vollständige Versionshinweise: https://github.com/meetecho/janus-gateway/blob/v1.4.5/CHANGELOG.md',
    pl_PL:
      'Bezpieczeństwo: aktualizuje dołączony serwer multimediów Janus do wersji 1.4.5, która usuwa kilka problemów bezpieczeństwa, w tym wprowadza ściślejszą weryfikację przychodzących pakietów multimedialnych i poprawkę rozmiaru stosu chroniącą Janusa przed awariami. Pełne informacje o wydaniu: https://github.com/meetecho/janus-gateway/blob/v1.4.5/CHANGELOG.md',
    fr_FR:
      'Sécurité : met à jour le serveur multimédia Janus intégré vers la version 1.4.5, qui corrige plusieurs problèmes de sécurité, dont une validation plus stricte des paquets multimédias entrants et une correction de la taille de pile qui protège Janus contre les plantages. Notes de version complètes : https://github.com/meetecho/janus-gateway/blob/v1.4.5/CHANGELOG.md',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
