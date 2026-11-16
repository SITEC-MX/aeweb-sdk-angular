/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { NodoBIVentaPresentacion } from "./NodoBIVentaPresentacion";

/**
 * Encapsula la respuesta de la llamada BI PresentacionVenta.
 */
export interface RespuestaBIVentaPresentacion extends RespuestaBase
{
   resultado:NodoBIVentaPresentacion[];
}