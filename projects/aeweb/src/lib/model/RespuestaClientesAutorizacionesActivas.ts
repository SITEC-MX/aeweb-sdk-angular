/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { s_AutorizacionLimiteCreditoTPV } from "./s_AutorizacionLimiteCreditoTPV";

/**
 * Respuesta del resumen de pedidos activos.
 */
export interface RespuestaClientesAutorizacionesActivas extends RespuestaBase
{
   /**
    * Arreglo con las listas de precios disponibles
    */
   resultado:s_AutorizacionLimiteCreditoTPV[];
}