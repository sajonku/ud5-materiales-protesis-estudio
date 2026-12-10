# UD5 · Materiales utilizados en prótesis — Plataforma de estudio

Aplicación web estática (HTML + CSS + JavaScript modular, **sin build ni dependencias**) para estudiar la
Unidad 5 del módulo *Diseño funcional de prótesis* (CFGS Prótesis Dental, 2.º trimestre).

## Estructura de la web
Pestañas principales: **Temario · Tests por Puntos · Exámenes (30 preg.) · Repaso Express** (resúmenes, flashcards, chuleta anti-trampas, glosario) **· Mis Fallos** (cuaderno y estadísticas). Contador «Dominadas» en la cabecera, tema oscuro/claro.

## Funcionalidades
- **Temario** por unidades y apartados, subapartados desplegables, marcado de «estudiado», barra de progreso y filtros.
- **Tests** por apartado, por unidad y de todo el temario (120 preguntas, 15 por apartado, 5 niveles), con corrección inmediata y explicación.
- **Exámenes** de 30 preguntas: 3 modelos distintos (sin preguntas en común) + modo aleatorio sin repeticiones; temporizador, navegación, nota sobre 10 y desglose por unidad/apartado.
- **Repaso express**, **flashcards** (giro 3D), **chuleta** de diferencias, **glosario** con buscador instantáneo.
- **Cuaderno de fallos** con repaso exclusivo, «marcar como superada» y estadísticas de errores.
- Modo claro/oscuro, responsive, accesible por teclado. Progreso en `localStorage` (independiente por navegador).

## Estructura
```
index.html            Página única
css/styles.css        Estilos (tema claro/oscuro)
js/app.js             Enrutador (hash routing)
js/logic.js           Ensamblado del banco, modelos de examen, utilidades
js/store.js           Persistencia (localStorage)
js/views-*.js         Vistas (estudio, tests, exámenes, estadísticas)
js/data/*.js          Datos independientes de la UI (temario, preguntas, glosario, tarjetas…)
scripts/              Servidor local y tests de integridad de datos
.github/workflows/    Despliegue automático a GitHub Pages
```

## Uso en local
```
npm start      # http://localhost:8765
npm test       # valida el banco de preguntas y los exámenes
```
(Hace falta servir por HTTP porque se usan módulos ES; no abras `index.html` con doble clic.)

## Ampliar el banco de preguntas
Edita `js/data/questions.js`: cada fila es `[enunciado, correcta, distractor1, distractor2, distractor3, explicación]`.
La posición de la respuesta correcta se baraja de forma determinista. Ejecuta `npm test` antes de publicar.

## Publicación en GitHub Pages
1. Sube el repositorio a GitHub (rama `main`).
2. En *Settings → Pages* elige **Source: GitHub Actions**.
3. Cada `git push` a `main` ejecuta `.github/workflows/deploy.yml`, que valida los datos y publica la web.

## Aviso sobre el contenido
El contenido procede de apuntes docentes cuyo uso está autorizado solo para el estudio personal del alumnado.
Antes de hacer público un repositorio con este contenido, confirma que tienes autorización de sus titulares.
