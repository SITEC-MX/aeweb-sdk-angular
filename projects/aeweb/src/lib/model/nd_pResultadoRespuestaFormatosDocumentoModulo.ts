/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { FormatoDocumento } from "./FormatoDocumento";
import { ResultadoModulo } from "./ResultadoModulo";

export interface nd_pResultadoRespuestaFormatosDocumentoModulo extends ResultadoModulo
{
   /**
    * Arreglo con los registros del módulo
    */
   registros:FormatoDocumento[];
}