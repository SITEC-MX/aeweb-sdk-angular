/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { NodoConduccionDetalle } from "./NodoConduccionDetalle";
import { s_ReporteConduccion } from "./s_ReporteConduccion";

export interface nd_pResultadoRespuestaReporteConduccion extends s_ReporteConduccion
{
   detalles?:NodoConduccionDetalle[];
}