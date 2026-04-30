/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información pública del perfil de usuario.
 */
export interface PerfilPublicoUsuarioGenerico 
{
   /**
    * ID del usuario
    */
   id:number;

   /**
    * Nombre de usuario
    */
   usuario:string;

   /**
    * Nombre completo del usuario
    */
   nombre:string;

   /**
    * URL de la fotografía de perfil
    */
   fotografia_perfil_url:string;

   /**
    * ¿TFA está habilitado en el usuario?
    */
   tfa_habilitado?:boolean;
}