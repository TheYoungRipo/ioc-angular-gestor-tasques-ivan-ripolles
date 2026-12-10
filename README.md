# Gestor de tasques

## Autor/a

Ivan Ripolles Cervera

## Descripció

Aplicació web Angular per consultar i gestionar tasques diàries amb una API REST local
(`json-server`). Permet cercar per text, filtrar per categoria, crear tasques,
consultar-ne el detall i la planificació, i accedir a una zona protegida amb
autenticació simulada.

## Versions utilitzades

- Node.js: 24.21.0 LTS
- npm: 11.19.0
- Angular i Angular CLI: 22.2.2
- Angular CDK: 22.2.2
- TypeScript: 6.0.x
- Git: 2.x

## Branca de treball

`ra4-navegacio`, que incorpora l'estat final de `ra3-serveis`.

## Com instal·lar i executar el projecte

1. Descarregar el repositori i seleccionar la branca `ra4-navegacio`:

   ```bash
   git clone -b ra4-navegacio https://github.com/TheYoungRipo/ioc-angular-gestor-tasques-ivan-ripolles.git
   cd ioc-angular-gestor-tasques-ivan-ripolles
   npm install
   ```

2. Arrencar l'API local en un terminal:

   ```bash
   npm run api
   ```

   Endpoint: `http://localhost:3002/tasks`.

3. En un altre terminal, arrencar Angular:

   ```bash
   ng serve
   ```

   Aplicació: `http://localhost:4200/`. També es pot utilitzar `npm start`.

## Mapa de rutes

| Ruta | Component | Accés / funció |
| --- | --- | --- |
| `/` | Redirecció | Redirigeix a `/tasques`. |
| `/tasques` | CatalogComponent | Pública: llistat, cerca, filtres i alta. |
| `/tasques/:id` | TaskDetailComponent | Pública: detall parametritzat i pestanyes. |
| `/login` | LoginComponent | Pública: autenticació simulada. |
| `/gestio` | ManagementComponent | Protegida amb authGuard. |
| `/ajuda` | HelpComponent | Pública: secció lazy. |
| `**` | Redirecció | Ruta comodí cap a `/tasques`. |

El component arrel mostra la navegació principal amb RouterLink, RouterLinkActive,
RouterOutlet i un fil d'Ariadna. La cerca i la categoria es conserven a la URL
amb els queryParams `q` i `categoria`; el detall utilitza `tab=detall` o
`tab=planificacio`. Per exemple:

- `/tasques?q=Angular&categoria=Desenvolupament`
- `/tasques/1?tab=planificacio`

## Autenticació simulada

La ruta `/gestio` està protegida per un guard funcional CanActivateFn.
Si no hi ha sessió, redirigeix a `/login?returnUrl=%2Fgestio`. El servei
AuthService conserva l'estat en un signal durant la sessió en memòria.

Credencials de demostració: usuari `ioc`, contrasenya `angular22`.
Després de validar-les, es recupera la ruta original amb Router.navigateByUrl().

## Serveis i formularis

Es conserva l'API de RA3, amb TaskService, HttpClient, adaptadors de dades,
formularis reactius amb validació, debounce, historial de cerca a localStorage
i gestió de càrrega, errors i reintents.

## Arquitectura i rendiment

- **Lazy loading:** `/ajuda` utilitza loadChildren i un fitxer de rutes propi
  amb loadComponent. PreloadAllModules es configura a app.config.ts.
- **OnPush:** TaskListComponent i TaskCardComponent declaren explícitament
  ChangeDetectionStrategy.OnPush. Les dades s'actualitzen per referència
  mitjançant les emissions del servei i els inputs dels components.
- **Virtualització:** TaskListComponent utilitza Angular CDK ScrollingModule,
  cdk-virtual-scroll-viewport i cdkVirtualFor amb trackById. Cada targeta
  ocupa 192 píxels i el viewport mostra fins a tres targetes alhora, amb
  un marge de renderització. En una prova de 10 tasques es van renderitzar
  inicialment 5 targetes, i la resta apareixien en desplaçar-se.
- **@defer:** el catàleg ajorna la càrrega de TaskListComponent fins que
  el bloc de resultats entra a la zona visible (on viewport). El formulari
  és accessible abans de carregar la llista; es mostren estats placeholder,
  loading i error.

## Build de producció

```bash
npm run build
```

Resultat verificat del build de RA4:

| Paquet | Mida bruta | Transferència estimada |
| --- | ---: | ---: |
| Initial total | 387,97 kB | 100,08 kB |
| task-list-component (lazy) | 30,75 kB | 8,37 kB |
| help-component (lazy) | 832 bytes | 832 bytes |
| help-routes (lazy) | 130 bytes | 130 bytes |

La llista i la secció Ajuda generen chunks separats. Les mides corresponen
a la compilació de producció, no al servidor de desenvolupament.

## Documentació tècnica

- [Navegació i arquitectura](docs/navegacio.md)
- [Models i adaptadors](docs/models.md)
- [Serveis](docs/serveis.md)
- [Formularis](docs/formularis.md)

## Enllaç del repositori

https://github.com/TheYoungRipo/ioc-angular-gestor-tasques-ivan-ripolles
