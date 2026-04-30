/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un usuario de tienda (sin id, activo ni bloqueado).
 */
export interface s_TiendaUsuario 
{
   nombre?:string;

   usuario?:string;

   contrasena_fecha?:number;

   intentos_login?:number;

   suspendido?:boolean;

   fotografia_perfil_url?:string;

   fotografia_perfil_repositorio?:number;

   tfa_habilitado?:boolean;

   contacto_id?:number;
}