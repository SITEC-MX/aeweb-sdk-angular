/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { FDW } from "./FDW";
import { s_ReporteConduccion } from "./s_ReporteConduccion";
import { s_ReporteConduccionJoin } from "./s_ReporteConduccionJoin";

/**
 * Encapsula la información completa de un reporte de conducción.
 */
export interface ReporteConduccion extends FDW, s_ReporteConduccion, s_ReporteConduccionJoin
{
}