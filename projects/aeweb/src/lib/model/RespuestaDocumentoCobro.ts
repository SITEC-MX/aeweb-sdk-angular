/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaDocumentoCobro } from "./nd_pResultadoRespuestaDocumentoCobro";

/**
 * Encapsula la respuesta de la llamada que obtiene la URL de cobro del documento.
 */
export interface RespuestaDocumentoCobro extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaDocumentoCobro;
}