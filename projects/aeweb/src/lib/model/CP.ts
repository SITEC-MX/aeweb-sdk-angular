/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Información de un código postal
 */
export interface CP 
{
   /**
    * Código Postal asentamiento
    */
   cp:string;

   /**
    * Tipo de asentamiento (Catálogo SEPOMEX)
    */
   tipo?:string;

   /**
    * Nombre asentamiento
    */
   nombre:string;

   /**
    * Nombre Ciudad (Catálogo SEPOMEX)
    */
   ciudad?:string;

   /**
    * Nombre Municipio (INEGI, Marzo 2013)
    */
   municipio:string;

   /**
    * Nombre Entidad (INEGI, Marzo 2013)
    */
   estado:string;

   /**
    * Zona en la que se ubica el asentamiento (Urbano/Rural)
    */
   zona?:string;

   /**
    * Clave Municipio (INEGI, Marzo 2013)
    */
   municipio_inegi?:string;

   /**
    * Latitud aproximada de la ubicación
    */
   latitud?:number;

   /**
    * Longitud aproximada de la ubicación
    */
   longitud?:number;
}