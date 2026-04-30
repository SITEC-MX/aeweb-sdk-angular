/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { s_QueryCondicion } from "./s_QueryCondicion";

/**
 * Encapsula una condición o grupo de condiciones de filtrado en las llamadas a /query
 */
export interface QueryCondicion extends s_QueryCondicion
{
   /**
    * Arreglo de condiciones del grupo
    */
   grupo?:s_QueryCondicion[];
}