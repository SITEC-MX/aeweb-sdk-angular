/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { s_AsignacionContacto } from "./s_AsignacionContacto";
import { s_AsignacionDocumento } from "./s_AsignacionDocumento";

/**
 * Encapsula la información del elemento RutaContacto.
 */
export interface AsignacionContacto extends s_AsignacionContacto
{
   /**
    * Arreglo con los contactos asociados a la asignación
    */
   documentos:s_AsignacionDocumento[];
}