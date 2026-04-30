/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { nd_pResultadoRespuestaResumenComisiones } from "./nd_pResultadoRespuestaResumenComisiones";

/**
 * Encapsula la información de la respuesta del resumen de comisiones de un usuario
 */
export interface RespuestaResumenComisiones extends RespuestaBase
{
   /**
    * Resultado de la llamada.
    */
   resultado:nd_pResultadoRespuestaResumenComisiones;
}