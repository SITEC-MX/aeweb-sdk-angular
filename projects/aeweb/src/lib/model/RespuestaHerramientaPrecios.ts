/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaHerramientaPrecios } from "./nd_pResultadoRespuestaHerramientaPrecios";

/**
 * Encapsula la información de la llamada herramienta precios.
 */
export interface RespuestaHerramientaPrecios extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaHerramientaPrecios;
}