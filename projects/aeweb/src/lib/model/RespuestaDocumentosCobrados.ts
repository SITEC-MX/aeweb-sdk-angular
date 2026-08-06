/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { Documento } from "./Documento";

/**
 * Encapsula la información de la respuesta del elemento factura global
 */
export interface RespuestaDocumentosCobrados extends RespuestaBase
{
   /**
    * Arreglo con los registros del módulo
    */
   resultado:Documento[];
}