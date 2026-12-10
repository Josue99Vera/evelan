import { _en } from './en';
import { _es } from './es';

type TextoDeCatalogo<T> = { [K in keyof T]: T[K] extends string ? string : TextoDeCatalogo<T[K]> };
type Catalogo = TextoDeCatalogo<typeof _es>;

export type Idioma = 'es' | 'en';
export type AuthMessageKey = keyof Catalogo['auth']['messages'];

export const _idiomaBase: Idioma = 'es';
const _catalogos: Record<Idioma, Catalogo> = { es: _es, en: _en };

// Las variantes regionales comparten catálogo y los demás idiomas usan español.
export function resolverIdioma(etiqueta?: string | null): Idioma {
  const idioma = etiqueta?.trim().toLowerCase().split(/[-_]/, 1)[0];
  return idioma === 'en' ? 'en' : _idiomaBase;
}

export function obtenerTextos(idioma: Idioma): Catalogo {
  return _catalogos[idioma];
}
