/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RHAsistencia } from "./RHAsistencia";
import { ResultadoModulo } from "./ResultadoModulo";

export interface nd_pResultadoRespuestaRHAsistenciasModulo extends ResultadoModulo
{
   /**
    * Arreglo con los registros del módulo
    */
   registros:RHAsistencia[];
}