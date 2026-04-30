/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { NodoUnidadesDesplazadas } from "./NodoUnidadesDesplazadas";

/**
 * Encapsula la información del reporte de unidades desplazadas.
 */
export interface RespuestaUnidadesDesplazadas extends RespuestaBase
{
   resultado:NodoUnidadesDesplazadas[];
}