/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaAppLogin } from "./nd_pResultadoRespuestaAppLogin";

/**
 * Respuesta de la llamada de login desde una App.
 */
export interface RespuestaAppLogin extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaAppLogin;
}