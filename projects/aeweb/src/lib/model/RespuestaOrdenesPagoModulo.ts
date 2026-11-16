/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaOrdenesPagoModulo } from "./nd_pResultadoRespuestaOrdenesPagoModulo";

/**
 * Encapsula la información de la respuesta del módulo ordenes de pago
 */
export interface RespuestaOrdenesPagoModulo extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaOrdenesPagoModulo;
}