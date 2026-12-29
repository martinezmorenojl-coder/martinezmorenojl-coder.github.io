# Juegos del día

La web de https://martinezmorenojl-coder.github.io/: juegos de deporte en español e inglés.

- `index.html`: la portada. Enlaza los cinco juegos y les pasa el idioma elegido.
- `hoy-juegas-tu/`: Hoy juegas tú, doce retos diarios.
- `tiempo-muerto/`: Tiempo muerto, nueve pasatiempos diarios.
- `recreativos/`: Los recreativos, cinco juegos retro con su portada.
- `bola-extra/`: Bola extra, ocho mesas de pinball en 3D (fútbol, baloncesto, boxeo, motor, tenis, ciclismo, golf y fútbol americano).
- `compartir/`: la imagen que sale al compartir cada enlace.

Pleno al diez vive en su propio repositorio, [diez-de-diez](https://github.com/martinezmorenojl-coder/diez-de-diez), y se ve en https://martinezmorenojl-coder.github.io/diez-de-diez/.

`juegos-musicales/` es la app instalable «Juegos musicales» (música y musicales, funciona sin conexión): https://martinezmorenojl-coder.github.io/juegos-musicales/. No está enlazada desde la portada. No se edita a mano: se genera a partir de los juegos originales.

`pleno-al-diez/` es una copia independiente de Pleno al diez, sin enlaces a la portada ni a los demás juegos: https://martinezmorenojl-coder.github.io/pleno-al-diez/. No se edita a mano ni se actualiza sola: cuando cambie el original, `python3 copiar-pleno.py CARPETA_DE_DIEZ_DE_DIEZ` la vuelve a generar.

GitHub Pages publica la rama `main` tal cual: cada cambio que llega a `main` actualiza la web.
