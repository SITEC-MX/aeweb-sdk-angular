/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de un contacto de tienda (sin id, activo ni bloqueado).
 */
export interface s_TiendaContacto 
{
   fecha?:string|Fecha;

   nombre?:string;

   email?:string;

   telefono?:string;

   comentarios?:string;

   ip?:string;

   ip_host?:string;

   ip_org?:string;

   ip_city?:string;

   ip_region?:string;

   ip_country?:string;
}