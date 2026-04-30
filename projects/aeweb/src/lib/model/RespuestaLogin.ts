/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaLogin } from "./nd_pResultadoRespuestaLogin";

/**
 * Respuesta de un login exitoso.
 */
export interface RespuestaLogin extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaLogin;
}