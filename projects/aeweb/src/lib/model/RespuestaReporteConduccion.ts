/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaReporteConduccion } from "./nd_pResultadoRespuestaReporteConduccion";

/**
 * Encapsula la información de la respuesta del reporte de conducción
 */
export interface RespuestaReporteConduccion extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaReporteConduccion;
}