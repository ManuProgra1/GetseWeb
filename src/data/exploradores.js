// Contenido del ministerio de Exploradores del Rey.
// El emblema, el código, la promesa y la consigna se publican tal como
// aparecen en el material oficial del movimiento.

export const EXPLORADORES = {
  nombre: 'Exploradores del Rey',
  emblema: 'images/exploradores.jpg',
  emblemaAlt: 'Emblema de los Exploradores del Rey',
  introduccion:
    'Cada color y cada punta del emblema tiene un significado. En él se resume lo que un explorador cree, lo que practica y la manera en que trata a los demás.',
  colores: [
    {
      id: 'dorados',
      titulo: '4 Puntos Dorados',
      etiqueta: 'Desarrollo',
      tono: 'gold',
      resumen: 'Las cuatro áreas del desarrollo del joven.',
      items: ['Físico', 'Mental', 'Espiritual', 'Social'],
    },
    {
      id: 'rojos',
      titulo: '4 Puntos Rojos',
      etiqueta: 'Doctrina',
      tono: 'red',
      resumen: 'Las cuatro doctrinas principales de la iglesia.',
      items: [
        'Salvación',
        'Sanidad',
        'Bautismo del Espíritu Santo',
        'Segunda Venida de Cristo',
      ],
    },
    {
      id: 'azules',
      titulo: '8 Puntos Azules',
      etiqueta: 'Código',
      tono: 'blue',
      resumen: 'Los ocho puntos del Código de los Exploradores del Rey.',
      items: [
        'Alerta',
        'Limpio',
        'Honrado',
        'Valiente',
        'Leal',
        'Cortés',
        'Obediente',
        'Espiritual',
      ],
    },
  ],
  codigo: [
    { nombre: 'Alerta', detalle: 'El explorador está alerta a las tentaciones.' },
    { nombre: 'Limpio', detalle: 'El explorador es limpio de cuerpo y mente y en su hablar.' },
    { nombre: 'Honrado', detalle: 'El explorador es honrado y sincero.' },
    { nombre: 'Valiente', detalle: 'El explorador es valiente ante el peligro y la adversidad.' },
    { nombre: 'Leal', detalle: 'El explorador es leal a su iglesia, a su nación y a sus amigos.' },
    { nombre: 'Cortés', detalle: 'El explorador es cortés en el hogar, la escuela y la iglesia.' },
    { nombre: 'Obediente', detalle: 'El explorador es obediente a sus padres y a sus dirigentes.' },
    { nombre: 'Espiritual', detalle: 'El explorador es un testigo fiel de Jesucristo.' },
  ],
  promesa:
    'Con la ayuda de Dios, haré lo mejor que pueda para servir a Dios, a mi iglesia y a mis semejantes; para vivir según el Código de los Exploradores del Rey, para hacer de la Consigna mi regla diaria.',
  consigna: {
    texto:
      'Así que en todo traten ustedes a los demás tal y como quieren que ellos los traten a ustedes.',
    referencia: 'Mateo 7:12',
  },
  lema: {
    titulo: 'Preparado. ¡Preparado para todo!',
    texto:
      'Preparado para trabajar, jugar, servir, adorar, vivir y obedecer la Palabra de Dios.',
  },
  promesaBandera:
    'Bandera cristiana, insignia de amor, hoy tu cruz nos habla de un mundo mejor. A ti te prometo, en sombras y en luz, ser un mensajero del tierno Jesús.',
  lemaDelDia: 'Hoy seré mejor que ayer, y mañana, mejor que hoy.',
  jerarquia: [
    {
      nivel: 'Dirección',
      nota: 'Dirige el ministerio y lo representa ante la iglesia.',
      cargos: [
        {
          nombre: 'Presidente',
          detalle:
            'Dirige el ministerio, representa a los Exploradores ante la iglesia y vela por el cumplimiento del programa y del calendario.',
          tono: 'gold',
          principal: true,
        },
      ],
    },
    {
      nivel: 'Junta directiva',
      nota: 'Coordina la vida administrativa y espiritual del ministerio.',
      cargos: [
        {
          nombre: 'Vicepresidente',
          detalle:
            'Acompaña a la presidencia, coordina las comisiones y asume la dirección cuando el presidente no está.',
          tono: 'red',
        },
        {
          nombre: 'Secretario(a)',
          detalle:
            'Lleva las actas, el registro de inscripciones, la asistencia y la correspondencia del ministerio.',
          tono: 'blue',
        },
        {
          nombre: 'Tesorero(a)',
          detalle:
            'Administra las cuotas, ofrendas y el presupuesto, y presenta informes y rendición de cuentas.',
          tono: 'gold',
        },
      ],
    },
    {
      nivel: 'Vocales',
      nota: 'Representan a los grupos y apoyan cada comisión de trabajo.',
      cargos: [
        {
          nombre: 'Vocales',
          detalle:
            'Apoyan las comisiones, representan a los grupos de exploradores y colaboran en las actividades especiales.',
          tono: 'blue',
        },
        {
          nombre: 'Vocales de padres',
          detalle:
            'Sirven de enlace con las familias, organizan el apoyo de los padres y acompañan las salidas y campamentos.',
          tono: 'red',
        },
      ],
    },
    {
      nivel: 'Consejo de formación',
      nota: 'Acompaña el crecimiento espiritual y el avance de cada explorador.',
      cargos: [
        {
          nombre: 'Consejeros',
          detalle:
            'Guían espiritualmente a los exploradores, acompañan su formación y cuidan la disciplina con amor.',
          tono: 'gold',
        },
        {
          nombre: 'Maestros',
          detalle:
            'Imparten la enseñanza bíblica y acompañan a cada explorador en su programa de insignias.',
          tono: 'blue',
        },
        {
          nombre: 'Guías de grupo',
          detalle:
            'Caminan junto a un grupo pequeño de exploradores en las reuniones, campamentos y proyectos de servicio.',
          tono: 'red',
        },
      ],
    },
    {
      nivel: 'Servicio y apoyo',
      nota: 'Sostienen el ministerio con oración, cuidado y trabajo constante.',
      cargos: [
        {
          nombre: 'Capellán',
          detalle:
            'Guía la oración, la consejería y el cuidado pastoral de los exploradores y sus familias.',
          tono: 'blue',
        },
        {
          nombre: 'Coordinadores de área',
          detalle:
            'Organizan deportes, música, campamentos y actividades especiales junto a la junta directiva.',
          tono: 'gold',
        },
        {
          nombre: 'Padres de familia',
          detalle:
            'Acompañan a sus hijos, apoyan las actividades y sostienen el ministerio con su servicio.',
          tono: 'red',
        },
      ],
    },
  ],
  nota:
    'Los nombres de quienes ocupan cada cargo se publicarán cuando la iglesia los confirme. Mientras tanto, este espacio muestra la estructura y la responsabilidad de cada función.',
}
