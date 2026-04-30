/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { TipoDocumentoAsignado } from "./TipoDocumentoAsignado";

/**
 * Encapsula la información de la respuesta de los tipos de documentos asignados.
 */
export interface RespuestaTipoDocumentoAsignados extends RespuestaBase
{
   resultado:TipoDocumentoAsignado[];
}