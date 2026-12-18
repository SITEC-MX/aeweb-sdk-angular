/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { Detalle } from "./Detalle";

/**
 * Encapsula la información de la respuesta de las existencias de la presentación especificada
 */
export interface RespuestaPresentacionExistencias extends RespuestaBase
{
   resultado:Detalle[];
}