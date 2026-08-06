/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaEstadoDeCuenta } from "./nd_pResultadoRespuestaEstadoDeCuenta";

/**
 * Encapsula la información de la respuesta del estado de cuenta
 */
export interface RespuestaEstadoDeCuenta extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaEstadoDeCuenta;
}