/**
 * Diccionario para traducir nombres de columnas de la base de datos
 * a términos legibles para el usuario final.
 */
export const DB_COLUMN_TRANSLATIONS: Record<string, Record<string, string>> = {
  // Entidad Usuario
  USER: {
    username: 'nombre de usuario',
  },
  PERSON: {
    // Entidad Persona
    document: 'documento de identidad',
    email: 'correo electrónico',
  },
};

/**
 * Función que busca el nombre amigable basándose en tabla y columna
 */
export const translateColumn = (table: string, column: string): string => {
  return DB_COLUMN_TRANSLATIONS[table]?.[column] || column;
};
