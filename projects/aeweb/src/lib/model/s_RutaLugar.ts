/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un lugar de ruta (sin id, activo ni bloqueado).
 */
export interface s_RutaLugar 
{
   /**
    * Nombre del lugar de ruta
    */
   nombre?:string;

   /**
    * Código postal del lugar de ruta
    */
   cp?:string;

   /**
    * Código del SAT de la colonia asociada al lugar.
    */
   sat_colonia?:string;

   /**
    * Código del SAT de la localidad asociada al lugar.
    */
   sat_localidad?:string;

   /**
    * Código del SAT del municipio asociado al lugar.
    */
   sat_municipio?:string;

   /**
    * Código del SAT del estado asociado al lugar.
    */
   sat_estado?:string;

   /**
    * Código del SAT del país asociado al lugar.
    */
   sat_pais?:string;

   latitud?:number;

   longitud?:number;
}