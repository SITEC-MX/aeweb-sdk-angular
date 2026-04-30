/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { s_PresentacionPrecio } from "./s_PresentacionPrecio";
import { s_PresentacionGrupo } from "./s_PresentacionGrupo";
import { s_PresentacionPaquete } from "./s_PresentacionPaquete";
export interface s_PresentacionJoin 
{
   producto_nombre?:string;

   producto_tipo?:number;

   producto_caducidad?:boolean;

   precios?:s_PresentacionPrecio[];

   grupos?:s_PresentacionGrupo[];

   paquete?:s_PresentacionPaquete[];
}