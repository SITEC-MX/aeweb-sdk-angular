/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaImportadorCFDI } from "./nd_pResultadoRespuestaImportadorCFDI";

/**
 * Encapsula la respuesta de la llamada de importación de una factura recibida a documento.
 */
export interface RespuestaImportadorCFDI extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaImportadorCFDI;
}