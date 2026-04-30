/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaImportadorCFDIValidacion } from "./nd_pResultadoRespuestaImportadorCFDIValidacion";

/**
 * Encapsula la respuesta de la llamada de validación que verifica si una factura recibida es importable.
 */
export interface RespuestaImportadorCFDIValidacion extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaImportadorCFDIValidacion;
}