/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de un usuario (sin id, activo ni bloqueado).
 */
export interface s_Usuario 
{
   /**
    * Nombre del usuario
    */
   nombre?:string;

   fotografia_perfil_url?:string;

   fotografia_perfil_repositorio?:string;

   contrasena_fecha?:string|Fecha;

   intentos_login?:number;

   suspendido?:boolean;

   tfa_habilitado?:boolean;

   almacen_id?:number;

   empleado_id?:number;
}