/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la configuración de imágenes solicitadas en las llamadas que lo requieran.
 */
export interface rbConfiguracionImagen 
{
   /**
    * Tipo de imagen soliciada (original, horizontal, vertica o cuadrada)
    */
   tipo?:number;

   /**
    * Tamaño de la imagen solicitada (chica o grande)
    */
   tamano?:number;
}