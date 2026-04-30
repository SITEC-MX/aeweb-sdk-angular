/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_Producto } from "./s_Producto";
import { s_ProductosJoin } from "./s_ProductosJoin";

/**
 * Encapsula la información completa de un producto.
 */
export interface Producto extends STM, s_Producto, s_ProductosJoin
{
}