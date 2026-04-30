/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { NodoReportePorSurtir } from "./NodoReportePorSurtir";

/**
 * Encapsula la información del reporte por surtir.
 */
export interface RespuestaReportePorSurtir extends RespuestaBase
{
   /**
    * Arreglo con los nodos del reporte por surtir.
    */
   resultado:NodoReportePorSurtir[];
}