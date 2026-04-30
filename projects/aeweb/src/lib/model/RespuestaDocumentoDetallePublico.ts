/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { DocumentoDetallePublico } from "./DocumentoDetallePublico";

/**
 * Encapsula la información pública del perfil de usuario.
 */
export interface RespuestaDocumentoDetallePublico extends RespuestaBase
{
   /**
    * Arreglo con los permisos del usuario.
    */
   resultado:DocumentoDetallePublico[];
}