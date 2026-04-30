/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_RutaAsignacion } from "./s_RutaAsignacion";
import { AsignacionLugar } from "./AsignacionLugar";
import { AsignacionCartaPorte } from "./AsignacionCartaPorte";

/**
 * Encapsula la información del elemento RutaAsignacion.
 */
export interface RutaAsignacionElemento extends STM, s_RutaAsignacion
{
   /**
    * Arreglo con los lugares asociados a la asignación
    */
   lugares:AsignacionLugar[];

   /**
    * Arreglo con las cartas porte emitiras en la asignación
    */
   cartasporte?:AsignacionCartaPorte[];
}