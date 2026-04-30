/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { TipoDocumento } from "./TipoDocumento";
import { ResultadoModulo } from "./ResultadoModulo";

export interface nd_pResultadoRespuestaTiposDocumentoModulo extends ResultadoModulo
{
   /**
    * Arreglo con los registros del módulo
    */
   registros:TipoDocumento[];
}