/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información pública del perfil de empresa.
 */
export interface PerfilPublicoEmpresa 
{
   /**
    * Directorio de la empresa dentro del repositorio. https://archivo.aeweb.app/{repositorio}
    */
   repositorio:string;

   /**
    * Nombre completo de la empresa
    */
   nombre:string;

   /**
    * Nombre corto de la empresa
    */
   nombre_corto:string;

   /**
    * Número de decimales utilizados por la empresa
    */
   numero_de_decimales:number;

   /**
    * URL del logotipo
    */
   logotipo_url?:string;

   /**
    * URL del pié de página para URL públicas
    */
   pie_de_pagina_url?:string;

   /**
    * Modulo Ruta habilitado
    */
   modulo_ruta:boolean;

   /**
    * Modulo BI habilitado
    */
   modulo_bi:boolean;

   /**
    * Modulo Contabilidad habilitado
    */
   modulo_contabilidad:boolean;

   /**
    * Modulo Tienda habilitado
    */
   modulo_tienda:boolean;
}