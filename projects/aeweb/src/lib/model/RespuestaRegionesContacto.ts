/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { ContactoRegion } from "./ContactoRegion";

/**
 * Encapsula la información de la respuesta para obtener las regiones de un contacto
 */
export interface RespuestaRegionesContacto extends RespuestaBase
{
   resultado:ContactoRegion[];
}