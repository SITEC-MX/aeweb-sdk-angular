/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RespuestaBase } from "./RespuestaBase";
import { ContactoDireccionElemento } from "./ContactoDireccionElemento";

/**
 * Encapsula la información de la respuesta para obtener los teléfonos de un contacto
 */
export interface RespuestaDireccionesContacto extends RespuestaBase
{
   resultado:ContactoDireccionElemento[];
}