/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de un nodo de la estadística cobranza por marca.
 */
export interface RespuestaHerramientaNodoListaDePrecios 
{
   presentacion_id:number;

   codigo:string;

   producto_nombre:string;

   presentacion_nombre:string;

   marca_nombre?:string;

   precio?:number;

   producto_componentes?:string;

   producto_categorias?:string;
}