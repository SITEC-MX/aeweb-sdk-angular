/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaFacturaGlobalVerificacion } from "./nd_pResultadoRespuestaFacturaGlobalVerificacion";

/**
 * Encapsula la información de la respuesta de la llamada que verifica la generación de una factura global
 */
export interface RespuestaFacturaGlobalVerificacion extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaFacturaGlobalVerificacion;
}