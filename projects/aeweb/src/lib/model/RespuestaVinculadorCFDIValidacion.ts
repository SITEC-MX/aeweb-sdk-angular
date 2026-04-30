/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaVinculadorCFDIValidacion } from "./nd_pResultadoRespuestaVinculadorCFDIValidacion";

/**
 * Encapsula la respuesta de la llamada de validación que verifica si una factura recibida es vinculable.
 */
export interface RespuestaVinculadorCFDIValidacion extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaVinculadorCFDIValidacion;
}