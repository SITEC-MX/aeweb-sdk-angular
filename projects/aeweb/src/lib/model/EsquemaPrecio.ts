/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_EsquemaPrecio } from "./s_EsquemaPrecio";
import { s_EsquemaPrecioJoin } from "./s_EsquemaPrecioJoin";

/**
 * Encapsula la información completa de un esquema de precio.
 */
export interface EsquemaPrecio extends STM, s_EsquemaPrecio, s_EsquemaPrecioJoin
{
}