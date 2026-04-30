/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { InformacionDocumentoPorImprimir } from "./InformacionDocumentoPorImprimir";

/**
 * Encapsula la información de la llamada de documentos por imprimir.
 */
export interface RespuestaExtensionDocumentoPorImprimir extends RespuestaBase
{
   resultado:InformacionDocumentoPorImprimir[];
}