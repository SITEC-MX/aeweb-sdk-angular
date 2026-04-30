/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un almacén (sin id, activo ni bloqueado).
 */
export interface s_Almacen 
{
   /**
    * Nombre del almacén
    */
   nombre?:string;

   /**
    * Código postal
    */
   cp?:string;

   /**
    * Linea 1 de la dirección
    */
   direccion_1?:string;

   /**
    * Linea 2 de la dirección
    */
   direccion_2?:string;

   /**
    * Linea 3 de la dirección
    */
   direccion_3?:string;

   /**
    * Linea 4 de la dirección
    */
   direccion_4?:string;

   /**
    * Linea 5 de la dirección
    */
   direccion_5?:string;

   /**
    * Latitud
    */
   latitud?:number;

   /**
    * Longitud
    */
   longitud?:number;

   /**
    * Código del SAT de la colonia donde se localiza el almacén
    */
   sat_colonia?:string;

   /**
    * Código del SAT de la localidad donde se localiza el almacén
    */
   sat_localidad?:string;

   /**
    * Código del SAT del municipio donde se localiza el almacén
    */
   sat_municipio?:string;

   /**
    * Código del SAT del estado donde se localiza el almacén
    */
   sat_estado?:string;

   /**
    * Código del SAT del país donde se localiza el almacén
    */
   sat_pais?:string;

   forzar_inventario_manual?:boolean;
}