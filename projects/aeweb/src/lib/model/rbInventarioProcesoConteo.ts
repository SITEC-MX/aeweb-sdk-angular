/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { s_InventarioProcesoConteo } from "./s_InventarioProcesoConteo";
import { ConteoDetalleInventarioProceso } from "./ConteoDetalleInventarioProceso";

/**
 * Encapsula la información enviada de un conteo en un proceso de inventario.
 */
export interface rbInventarioProcesoConteo extends s_InventarioProcesoConteo
{
   conteos?:ConteoDetalleInventarioProceso[];
}