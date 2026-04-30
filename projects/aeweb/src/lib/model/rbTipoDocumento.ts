/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { s_TipoDocumento } from "./s_TipoDocumento";
import { s_TipoDocumentoJoin } from "./s_TipoDocumentoJoin";
import { rbTipoDocumentoRequisito } from "./rbTipoDocumentoRequisito";

/**
 * Encapsula la información enviada de un tipo de documento.
 */
export interface rbTipoDocumento extends s_TipoDocumento, s_TipoDocumentoJoin
{
   requisitos?:rbTipoDocumentoRequisito[];
}