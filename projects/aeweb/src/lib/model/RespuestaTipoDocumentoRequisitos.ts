/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { s_TipoDocumentoRequisito } from "./s_TipoDocumentoRequisito";

/**
 * Encapsula la información de la respuesta de los requisitos de un tipo de documentos.
 */
export interface RespuestaTipoDocumentoRequisitos extends RespuestaBase
{
   resultado:s_TipoDocumentoRequisito[];
}