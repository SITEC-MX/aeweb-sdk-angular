/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { RutaContacto } from "./RutaContacto";
export interface RutaLugarContacto 
{
   lugar_id:number;

   lugar_nombre:string;

   distancia?:number;

   dia?:number;

   contactos?:RutaContacto[];
}