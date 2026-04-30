/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de bloqueo de un Elemento STM.
 */
export interface InformacionBloqueo 
{
   /**
    * Indica si el Elemento se encuentra bloqueado por el usuario en sesión (true) o no (false)
    */
   bloqueado:boolean;

   /**
    * Nombre del usuario con el bloqueo
    */
   nombre?:string;

   /**
    * ID del token bloqueante
    */
   token_id?:number;
}