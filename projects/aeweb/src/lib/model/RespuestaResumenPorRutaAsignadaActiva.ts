/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { NodoResumenRutaAsignadaActiva } from "./NodoResumenRutaAsignadaActiva";

/**
 * Encapsula la información del resumen por ruta asignada activa.
 */
export interface RespuestaResumenPorRutaAsignadaActiva extends RespuestaBase
{
   resultado:NodoResumenRutaAsignadaActiva[];
}