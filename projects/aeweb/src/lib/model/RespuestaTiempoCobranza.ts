/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { NodoTiempoCobranza } from "./NodoTiempoCobranza";

/**
 * Encapsula la información del reporte de tiempos de cobranza.
 */
export interface RespuestaTiempoCobranza extends RespuestaBase
{
   resultado:NodoTiempoCobranza[];
}