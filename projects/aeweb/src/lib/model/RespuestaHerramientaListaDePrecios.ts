/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { RespuestaHerramientaNodoListaDePrecios } from "./RespuestaHerramientaNodoListaDePrecios";

/**
 * Encapsula la información de la llamada de lista de precios.
 */
export interface RespuestaHerramientaListaDePrecios extends RespuestaBase
{
   resultado:RespuestaHerramientaNodoListaDePrecios[];
}