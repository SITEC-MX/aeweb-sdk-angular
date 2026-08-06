/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { s_Direccion } from "./s_Direccion";

/**
 * Encapsula la información de un cliente en un estado de cuenta.
 */
export interface EstadoDeCuentaCliente 
{
   /**
    * Nombre del cliente
    */
   nombre:string;

   /**
    * RFC del cliente
    */
   rfc?:string;

   /**
    * RFC del cliente
    */
   saldo:number;

   region_id?:number;

   direccion:s_Direccion;
}