/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { SolicitudDescarga } from "./SolicitudDescarga";
import { ResultadoModulo } from "./ResultadoModulo";

export interface nd_pResultadoRespuestaSolicitudesDescargaModulo extends ResultadoModulo
{
   /**
    * Arreglo con los registros del módulo
    */
   registros:SolicitudDescarga[];
}