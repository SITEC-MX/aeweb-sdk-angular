/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { InventarioProcesoConteo } from "./InventarioProcesoConteo";
import { ResultadoModulo } from "./ResultadoModulo";

export interface nd_pResultadoRespuestaInventarioProcesoConteoConteosModulo extends ResultadoModulo
{
   /**
    * Arreglo con los registros del módulo
    */
   registros:InventarioProcesoConteo[];
}