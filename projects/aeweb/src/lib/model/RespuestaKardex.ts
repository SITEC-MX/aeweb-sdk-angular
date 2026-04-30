/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaKardex } from "./nd_pResultadoRespuestaKardex";

/**
 * Encapsula la información del Kardex.
 */
export interface RespuestaKardex extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaKardex;
}