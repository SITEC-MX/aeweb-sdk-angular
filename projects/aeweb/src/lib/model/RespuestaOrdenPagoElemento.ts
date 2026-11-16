/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaOrdenPagoElemento } from "./nd_pResultadoRespuestaOrdenPagoElemento";

/**
 * Encapsula la información de la respuesta del elemento orden de pago
 */
export interface RespuestaOrdenPagoElemento extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaOrdenPagoElemento;
}