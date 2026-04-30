/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaVerificarCredenciales } from "./nd_pResultadoRespuestaVerificarCredenciales";

/**
 * Respuesta de una verificación de credenciales exitosa.
 */
export interface RespuestaVerificarCredenciales extends RespuestaBase
{
   resultado:nd_pResultadoRespuestaVerificarCredenciales;
}