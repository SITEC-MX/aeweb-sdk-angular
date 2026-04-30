/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { CFDIEstadoSAT } from "./CFDIEstadoSAT";

/**
 * Encapsula la respuesta del estado del CFDI en el SAT
 */
export interface RespuestaEstadoCFDISAT extends RespuestaBase
{
   resultado:CFDIEstadoSAT;
}