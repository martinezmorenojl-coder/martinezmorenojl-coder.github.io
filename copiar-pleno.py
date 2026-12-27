#!/usr/bin/env python3
"""Genera pleno-al-diez/, la copia independiente de Pleno al diez, a partir del repositorio diez-de-diez.

Uso: python3 copiar-pleno.py CARPETA_DE_DIEZ_DE_DIEZ
La copia no enlaza a la portada ni a los demás juegos, guarda sus partidas y ajustes aparte y pide a los
buscadores que no la muestren, para que no compita con el original. No se actualiza sola: hay que repetir el comando.
"""
import pathlib, re, shutil, sys

VIEJA = 'https://martinezmorenojl-coder.github.io/diez-de-diez/'
NUEVA = 'https://martinezmorenojl-coder.github.io/pleno-al-diez/'
AQUI = pathlib.Path(__file__).resolve().parent


def quita(patron, s, veces=1, por=''):
    s, n = re.subn(patron, lambda _: por, s, flags=re.M)
    if n != veces:
        raise SystemExit(f'Esperaba {veces} veces {patron!r} y hay {n}')
    return s


def aparte(s):
    """Claves propias en el navegador: las dos versiones comparten dominio."""
    return re.sub(r"(localStorage\.(?:get|set|remove)Item\(')", r'\1pleno-solo:', s)


def pagina(s, portada):
    s = aparte(s.replace(VIEJA, NUEVA))
    s = quita(r'<link rel="canonical"', s, por='<meta name="robots" content="noindex">\n<link rel="canonical"')
    if portada:
        s = quita(r'^<a class="ini" id="inicio".*\n', s)
        s = quita(r"^ \$\('inicio'\)\.href=.*\n", s)
        s = quita(r"(?<=\{)ini:'[^']*',", s, 9)
        s = quita(r'^\.ini\{.*\n', s)
        s = quita(r'^<meta name="google-site-verification".*\n', s)
    return s


def cuenta(portada, nuevas):
    """El número de cada tarjeta, sin las listas que el juego oculta por no estar contrastadas."""
    def cambia(m):
        x = re.search(r'/\*OCULTAS\*/.*?new Set\("([^"]*)"', nuevas[pathlib.Path(m[2]) / 'index.html'], re.S)
        return f",c:{int(m[1]) - len(set(x[1].split())) if x else m[1]},u:'./{m[2]}/'"
    return re.sub(r",c:(\d+),u:'\./([^/']+)/'", cambia, portada)


def main():
    docs, dest = pathlib.Path(sys.argv[1]) / 'docs', AQUI / 'pleno-al-diez'
    paginas = [docs / 'index.html', *sorted(docs.glob('*/index.html'))]
    nuevas = {p.relative_to(docs): pagina(p.read_bytes().decode(), p.parent == docs) for p in paginas}
    inicio = pathlib.Path('index.html')
    nuevas[inicio] = cuenta(nuevas[inicio], nuevas)
    nuevas[pathlib.Path('sonido.js')] = aparte((docs / 'sonido.js').read_bytes().decode())
    for ruta, s in nuevas.items():
        if 'diez-de-diez' in s or 'inicio' in s and ruta.name == 'index.html' and len(ruta.parts) == 1:
            raise SystemExit(f'Queda un enlace fuera de la copia en {ruta}')
    if dest.exists():
        shutil.rmtree(dest)
    shutil.copytree(docs / 'compartir', dest / 'compartir')
    shutil.copyfile(docs / 'icono.svg', dest / 'icono.svg')
    for ruta, s in nuevas.items():
        (dest / ruta).parent.mkdir(exist_ok=True)
        (dest / ruta).write_bytes(s.encode())
    print(f'{len(paginas)} páginas en {dest}')


if __name__ == '__main__':
    main()
