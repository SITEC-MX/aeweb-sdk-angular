/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { ReporteConduccion } from "./ReporteConduccion";

/**
 * Encapsula la información de la respuesta del reporte de conducción
 */
export interface RespuestaReporteConduccion extends RespuestaBase
{
   resultado:ReporteConduccion;
}