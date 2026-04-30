/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Almacen } from "./Almacen";
import { ResultadoModulo } from "./ResultadoModulo";

export interface nd_pResultadoRespuestaAlmacenesModulo extends ResultadoModulo
{
   /**
    * Arreglo con los registros del módulo
    */
   registros:Almacen[];
}