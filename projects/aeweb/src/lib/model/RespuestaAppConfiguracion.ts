/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { Configuracion } from "./Configuracion";

/**
 * Respuesta de la llamada que obtiene las configuraciones de una app.
 */
export interface RespuestaAppConfiguracion extends RespuestaBase
{
   resultado:Configuracion[];
}