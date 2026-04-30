/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaAlmacenElemento } from "./nd_pResultadoRespuestaAlmacenElemento";

/**
 * Encapsula la información de la respuesta del elemento almacén
 */
export interface RespuestaAlmacenElemento extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaAlmacenElemento;
}