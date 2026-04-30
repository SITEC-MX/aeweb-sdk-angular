/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_TipoDocumento } from "./s_TipoDocumento";
import { s_TipoDocumentoJoin } from "./s_TipoDocumentoJoin";
import { TipoDocumentoRequisito } from "./TipoDocumentoRequisito";

/**
 * Encapsula la información del elemento tipo de documento.
 */
export interface TipoDocumentoElemento extends STM, s_TipoDocumento, s_TipoDocumentoJoin
{
   requisitos:TipoDocumentoRequisito[];
}