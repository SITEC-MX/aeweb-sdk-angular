/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaDocumentoAleatorio } from "./nd_pResultadoRespuestaDocumentoAleatorio";

/**
 * Encapsula la información del aleatorio de un documento.
 */
export interface RespuestaDocumentoAleatorio extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaDocumentoAleatorio;
}