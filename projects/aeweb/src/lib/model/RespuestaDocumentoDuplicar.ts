/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaDocumentoDuplicar } from "./nd_pResultadoRespuestaDocumentoDuplicar";

/**
 * Encapsula la respuesta de la llamada que duplica un documento.
 */
export interface RespuestaDocumentoDuplicar extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaDocumentoDuplicar;
}