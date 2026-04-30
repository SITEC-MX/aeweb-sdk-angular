/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaAceptarTraspaso } from "./nd_pResultadoRespuestaAceptarTraspaso";

/**
 * Encapsula la información de la respuesta de la llamada de aceptación de traspasos entre almacenes.
 */
export interface RespuestaAceptarTraspaso extends RespuestaBase
{
   /**
    * Resultado de la llamada.
    */
   resultado:nd_pResultadoRespuestaAceptarTraspaso;
}