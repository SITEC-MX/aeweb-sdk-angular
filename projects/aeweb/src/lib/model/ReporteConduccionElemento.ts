/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { FDW } from "./FDW";
import { s_ReporteConduccion } from "./s_ReporteConduccion";
import { NodoConduccionDetalleElemento } from "./NodoConduccionDetalleElemento";

/**
 * Encapsula la información del elemento reporte de conducción.
 */
export interface ReporteConduccionElemento extends FDW, s_ReporteConduccion
{
   detalles?:NodoConduccionDetalleElemento[];
}