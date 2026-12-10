# Navegació i arquitectura (RA4)

## Mapa de rutes

| Ruta | Component o secció | Tipus | Funcionalitat |
| --- | --- | --- | --- |
| `/` | Redirecció | Inicial | Redirigeix a `/tasques`. |
| `/tasques` | CatalogComponent | Pública | Catàleg i filtres per text i categoria. |
| `/tasques/:id` | TaskDetailComponent | Parametritzada | Detall i planificació d'una tasca. |
| `/login` | LoginComponent | Pública | Autenticació simulada. |
| `/gestio` | ManagementComponent | Protegida | Consulta de tasques amb sessió iniciada. |
| `/ajuda` | HelpComponent | Lazy | Secció d'ajuda de l'aplicació. |
| `**` | Redirecció | Comodí | Redirigeix a `/tasques`. |

## Mapa de carpetes

```text
src/app/
├── adapters/       # Adaptació entre l'API i el model intern
├── components/     # Components reutilitzables de filtre, llista, targeta i distintiu
├── config/         # Configuració de l'API
├── data/           # Dades mock de les entregues anteriors
├── guards/         # Guard funcional d'autenticació
├── models/         # Models de dades interns i de l'API
├── pages/
│   ├── catalog/    # Catàleg i filtres
│   ├── task-detail/# Detall parametritzat
│   ├── login/      # Formulari d'accés
│   ├── management/ # Zona protegida
│   └── help/       # Secció lazy i fitxer de rutes propi
├── services/       # Serveis HTTP i autenticació
├── app.component.* # Navegació principal, fil d'Ariadna i RouterOutlet
├── app.config.ts   # Configuració de proveïdors i preloading
└── app.routes.ts   # Mapa principal de rutes
server/db.json      # Dades de l'API local
docs/               # Documentació tècnica
```

## Lazy loading i preloading

La secció Ajuda es defineix amb `loadChildren` a `src/app/app.routes.ts`.
El fitxer `src/app/pages/help/help.routes.ts` conté les rutes de la secció i
carrega el component amb `loadComponent`. Les importacions dinàmiques permeten
generar chunks separats del paquet inicial.

A `src/app/app.config.ts` es configura
`provideRouter(routes, withPreloading(PreloadAllModules))`.
El router pot precarregar les seccions lazy després de la navegació inicial,
sense incorporar-les al paquet inicial, per reduir l'espera en accedir-hi.

## Estat a la URL i autenticació

El catàleg conserva la cerca i la categoria amb els queryParams `q` i
`categoria`. El detall recupera l'identificador de la ruta i la pestanya
amb `tab` (`detall` o `planificacio`).

El guard funcional `authGuard` protegeix `/gestio`. Si no hi ha sessió,
redirigeix a `/login` amb `returnUrl`. El servei AuthService manté l'estat
reactiu en memòria. Les credencials de demostració són `ioc` / `angular22`.
