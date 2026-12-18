/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { FDW } from "./FDW";
import { s_InventarioProcesoConteo } from "./s_InventarioProcesoConteo";
import { InventarioProcesoConteoJoin } from "./InventarioProcesoConteoJoin";

/**
 * Encapsula la información completa de un conteo en un proceso de inventario.
 */
export interface InventarioProcesoConteo extends FDW, s_InventarioProcesoConteo, InventarioProcesoConteoJoin
{
}