/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

export interface s_PresentacionExterno 
{
   producto_nombre?:string;

   producto_componentes?:string;

   producto_palabrasclave?:string;

   producto_resumen?:string;

   producto_informacion?:string;

   producto_informacion_version?:number;

   producto_caducidad?:boolean;

   producto_tipo?:number;

   producto_categorias?:string;

   producto_campos_adicionales?:string;

   marca_id?:number;

   marca_nombre?:string;

   marca_url?:string;

   esquemaimpuesto_nombre?:string;

   /**
    * Existencia en el almacén principal del usuario
    */
   existencia?:number;
}