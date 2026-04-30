/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { DocumentoArchivo } from "./DocumentoArchivo";

/**
 * Encapsula la información pública del perfil de usuario.
 */
export interface RespuestaDocumentoArchivo extends RespuestaBase
{
   /**
    * Arreglo con los permisos del usuario.
    */
   resultado:DocumentoArchivo[];
}