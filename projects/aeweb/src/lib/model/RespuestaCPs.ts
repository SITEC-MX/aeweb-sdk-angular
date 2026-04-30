/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { CP } from "./CP";

/**
 * Encapsula la información del CP especificado.
 */
export interface RespuestaCPs extends RespuestaBase
{
   /**
    * Arreglo con los códigos postales disponibles.
    */
   resultado:CP[];
}