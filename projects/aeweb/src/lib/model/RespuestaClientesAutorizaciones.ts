/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaClientesAutorizaciones } from "./nd_pResultadoRespuestaClientesAutorizaciones";

/**
 * Encapsula la información de la respuesta del módulo Motivo cancelación de CFDI
 */
export interface RespuestaClientesAutorizaciones extends RespuestaBase
{
   /**
    * Resultado de la llamada.
    */
   resultado:nd_pResultadoRespuestaClientesAutorizaciones;
}