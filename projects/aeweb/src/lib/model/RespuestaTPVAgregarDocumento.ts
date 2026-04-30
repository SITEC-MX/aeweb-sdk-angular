/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaTPVAgregarDocumento } from "./nd_pResultadoRespuestaTPVAgregarDocumento";

/**
 * Respuesta de la llamada que agrega documentos desde TPV.
 */
export interface RespuestaTPVAgregarDocumento extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaTPVAgregarDocumento;
}