/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de la carta porte (sin id, activo ni bloqueado).
 */
export interface s_CartaPorte 
{
   /**
    * Fecha de emisión
    */
   fecha_emision?:string|Fecha;

   /**
    * Fecha de inicio
    */
   fecha?:string|Fecha;

   /**
    * ID de la ruta asociada a la carta porte
    */
   ruta_id?:number;

   /**
    * ID del empleado asociado a la carta porte
    */
   empleado_id?:number;

   empleado_nombre?:string;

   /**
    * ID del vehículo asociado a la carta porte
    */
   vehiculo_id?:number;

   /**
    * ID del almacén asociado a la carta porte
    */
   almacen_id?:number;

   es_internacional?:boolean;

   autotransporte_tipopermisosct_id?:number;

   autotransporte_numpermsct?:string;

   autotransporte_configvehicular_id?:number;

   autotransporte_placavm?:string;

   autotransporte_modelovm?:string;

   autotransporte_aseguradora?:string;

   autotransporte_poliza?:string;

   autotransporte_pesobrutovehicular?:number;

   conductor_rfc?:string;

   conductor_licencia?:string;

   aleatorio?:string;

   cfdi_id?:number;

   /**
    * ID de la asignación relacionada con la carta porte.
    */
   asignacion_id?:number;
}