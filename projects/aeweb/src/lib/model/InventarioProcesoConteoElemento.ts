/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { FDW } from "./FDW";
import { s_InventarioProcesoConteo } from "./s_InventarioProcesoConteo";
import { ConteoDetalleInventarioProceso } from "./ConteoDetalleInventarioProceso";

/**
 * Encapsula la información del elemento conteo de un proceso de inventario.
 */
export interface InventarioProcesoConteoElemento extends FDW, s_InventarioProcesoConteo
{
   conteos:ConteoDetalleInventarioProceso[];
}