/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { s_AsignacionLugar } from "./s_AsignacionLugar";
import { AsignacionContacto } from "./AsignacionContacto";

/**
 * Encapsula la información del elemento RutaAsignacion.
 */
export interface AsignacionLugar extends s_AsignacionLugar
{
   /**
    * Arreglo con los contactos asociados a la asignación
    */
   contactos:AsignacionContacto[];
}